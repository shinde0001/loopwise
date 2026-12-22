"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Files and data" of Python Intermediate. The rules are exported, so they can be tested. */

const plus = (won: Set<string>, ids: (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);
/** A text as Python shows it with repr. Enough for the texts of these labs. */
export const pyText = (s: string) => { const q = s.includes("'") && !s.includes('"') ? '"' : "'"; return q + s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\t/g, "\\t").replaceAll(q, q === "'" ? "\\'" : q) + q; };

/* ---------- Reading: the bookmark in an open file ---------- */
export const SHELF = "Harbour\nPark\nMuseum\n";
export type ReadOp = "line" | "rest" | "loop" | "open";
export const READ_LINES: Record<ReadOp, string> = {
  line: "print(repr(f.readline()))", rest: "print(repr(f.read()))", loop: "for line in f: print(line.strip())", open: 'f = open("stations.txt", encoding="utf-8")',
};
/** One order for the open file. `shows` holds the lines that appear on the screen. */
export function readStep(pos: number, op: ReadOp): { pos: number; shows: string[] } {
  if (op === "open") return { pos: 0, shows: [] };
  const left = SHELF.slice(pos);
  if (op === "line") { const line = left.slice(0, left.indexOf("\n") + 1); return { pos: pos + line.length, shows: [pyText(line)] }; }
  return { pos: SHELF.length, shows: op === "rest" ? [pyText(left)] : left.split("\n").slice(0, -1) };
}
const READ_GOALS = [["rest", "Read one line alone, and then the rest in one piece."], ["empty", "Get an empty text, '', from a file that is not empty."], ["last", "Let the loop print only Museum."], ["twice", "Get the whole file with read, and then the whole file once more."]] as const;
export function ReadLabPy() {
  const [s, setS] = useState({ pos: 0, shows: [] as string[], full: 0, say: "The file is open, and the bookmark stands at the very beginning." });
  const [won, setWon] = useState(new Set<string>());
  const run = (op: ReadOp) => {
    const r = readStep(s.pos, op), whole = op === "rest" && s.pos === 0, full = s.full + (whole ? 1 : 0), atEnd = s.pos === SHELF.length;
    const say = op === "open" ? "The file is opened again. A new file object begins at the start."
      : atEnd ? (op === "loop" ? "The loop has no rounds. Nothing is left behind the bookmark." : "An empty text. That is how Python says: nothing is left. It is not an error.")
      : op === "line" ? "One line, with its \\n. The bookmark moves behind it." : op === "rest" ? "Everything from the bookmark to the end, as one text. Now the bookmark stands at the end." : "One round for each line that was left. Now the bookmark stands at the end.";
    setS({ pos: r.pos, shows: r.shows, full, say });
    setWon((w) => plus(w, [op === "rest" && s.pos === SHELF.indexOf("\n") + 1 && "rest", op !== "loop" && r.shows[0] === "''" && "empty", op === "loop" && r.shows.join() === "Museum" && "last", whole && full > 1 && "twice"]));
  };
  const signs = (t: string) => t.replace(/\n/g, "↵\n");
  return (
    <section className="box turn lab" aria-label="The bookmark">
      <div className="head"><span>The bookmark</span>{count(won, READ_GOALS)}</div>
      <div className="pad">
        <p>This is <span className="mono">stations.txt</span>. The sign ↵ shows where <span className="mono">\n</span> stands. What has been read is pale, and the bar is the bookmark.</p>
        <pre className="codeview pyf-file" aria-label={`${s.pos} of ${SHELF.length} signs have been read`}><code><span className="pyf-read">{signs(SHELF.slice(0, s.pos))}</span><span className="pyf-mark" aria-hidden />{signs(SHELF.slice(s.pos))}</code></pre>
        <div className="pyf-ops" role="group" aria-label="Lines of the program">{(Object.keys(READ_LINES) as ReadOp[]).map((op) => <button key={op} type="button" className="btn" onClick={() => run(op)}>{READ_LINES[op]}</button>)}</div>
        <div aria-live="polite">
          {!!s.shows.length && <pre className="out">{s.shows.join("\n")}</pre>}
          <p className="lab-says">{s.say}</p>
        </div>
        <Goals items={READ_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Writing: three ways to save, and an error in the middle ---------- */
export type Way = "w" | "a" | "safe";
export type Disk = Readonly<Record<string, readonly string[]>>;
export const OLD_REPORT: Disk = { "report.txt": ["Old: Harbour 310", "Old: Park 190"] };
export const NEW_LINES = ["Harbour 340", "Park 215"] as const;
/** Runs the saving program once. With `breaks`, an error stops it after the first line. */
export function saveRun(disk: Disk, way: Way, breaks: boolean): Disk {
  const written = breaks ? NEW_LINES.slice(0, 1) : [...NEW_LINES];
  if (way !== "safe") return { ...disk, "report.txt": [...(way === "a" ? disk["report.txt"] : []), ...written] };
  if (breaks) return { ...disk, "report.new": written };
  return { "report.txt": written };
}
export const saveCode = (way: Way, breaks: boolean) => [
  `with open("${way === "safe" ? "report.new" : "report.txt"}", "${way === "a" ? "a" : "w"}", encoding="utf-8") as f:`,
  `    f.write("${NEW_LINES[0]}\\n")`, ...(breaks ? ['    raise ValueError("bad line")'] : []), `    f.write("${NEW_LINES[1]}\\n")`,
  ...(way === "safe" ? ['os.replace("report.new", "report.txt")'] : []),
].join("\n");
const WAYS: readonly (readonly [Way, string])[] = [["w", 'Mode "w"'], ["a", 'Mode "a"'], ["safe", "New name, then replace"]];
const SAVE_GOALS = [["lost", "Replace the old report by a complete new one."], ["double", "Get the same line into the report twice."], ["half", "Destroy the old report, and end up with half a new one."], ["kept", "Let the error happen, and still have the complete old report."]] as const;
export function SaveLabPy() {
  const [way, setWay] = useState<Way>("w");
  const [breaks, setBreaks] = useState(false);
  const [disk, setDisk] = useState<Disk>(OLD_REPORT);
  const [say, setSay] = useState("Choose a way to save, and run the program. How will report.txt look afterwards?");
  const [won, setWon] = useState(new Set<string>());
  const run = () => {
    const d = saveRun(disk, way, breaks), r = d["report.txt"], text = r.join("|"), old = OLD_REPORT["report.txt"].join("|");
    setDisk(d);
    setSay(breaks ? (way === "safe" ? "The error stopped the program before os.replace. report.txt was never touched. Only the unfinished file lies beside it." : way === "w" ? "The old text was gone as soon as the file was opened. Then the error came, and only one new line was written." : "The old lines are still there, but behind them stands only half of the new report.")
      : way === "a" ? "The new lines stand behind everything that was there before." : way === "w" ? "Opening emptied the file. Then both lines were written." : "The new file was complete, and only then it took the name report.txt. The old report is gone, and so is the name report.new.");
    setWon((w) => plus(w, [text === NEW_LINES.join("|") && "lost", new Set(r).size < r.length && "double", way === "w" && breaks && "half", breaks && text === old && "kept"]));
  };
  return (
    <section className="box turn lab" aria-label="Saving lab">
      <div className="head"><span>Saving lab</span>{count(won, SAVE_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="How to save">{WAYS.map(([w, name]) => <button key={w} type="button" aria-pressed={w === way} onClick={() => setWay(w)}>{name}</button>)}</div>
        <pre className="codeview"><code>{saveCode(way, breaks)}</code></pre>
        <div className="row pyf-gap"><button type="button" className="btn main" onClick={run}>Run the program</button><button type="button" className="btn" aria-pressed={breaks} onClick={() => setBreaks(!breaks)}>Error after the first line: {breaks ? "on" : "off"}</button></div>
        <div className="pyf-disk">{Object.entries(disk).map(([name, lines]) => <div key={name}><b className="mono">{name}</b><pre className="out">{lines.join("\n")}</pre></div>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn quiet" onClick={() => { setDisk(OLD_REPORT); setSay("The old report is back."); }}>Bring the old report back</button>
        <Goals items={SAVE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- CSV: split against the csv module ---------- */
/** The fields of one line, by the standard rules of Python's csv.reader. */
export function csvFields(line: string): string[] {
  if (!line) return [];
  const out: string[] = [];
  let field = "", state: "start" | "plain" | "quoted" | "after" = "start";
  for (const c of line) {
    if (state === "quoted") { if (c === '"') state = "after"; else field += c; }
    else if (c === ",") { out.push(field); field = ""; state = "start"; }
    else if (state === "start" && c === '"') state = "quoted";
    else if (state === "after" && c === '"') { field += c; state = "quoted"; }
    else { field += c; state = "plain"; }
  }
  return [...out, field];
}
export const CSV_LINES = ["7,Harbour,25", '12,"Main Street, north",40', '9,"The ""Old"" Mill",18', "7,,25", '12, "Main Street, north",40'] as const;
const CSV_GOALS = [["same", "Find a line with three fields where split and csv agree."], ["comma", "Get a comma into a station name, so that csv finds three fields and split finds four."], ["quote", 'Get a station name with a " inside it.'], ["empty", "Leave the station empty. There must still be three fields."], ["space", 'Make csv fail too: put a space between the comma and the opening ".']] as const;
export function csvGoals(line: string) {
  const cut = line.split(","), csv = csvFields(line), three = csv.length === 3;
  return [three && !line.includes('"') && csv.every(Boolean) && "same", three && cut.length === 4 && csv[1].includes(",") && "comma", three && csv[1].includes('"') && "quote", three && !csv[1] && "empty", csv.length === 4 && /, +"[^"]*,[^"]*"/.test(line) && "space"];
}
export function CsvLabPy() {
  const [line, setLine] = useState<string>(CSV_LINES[0]);
  const [won, setWon] = useState(new Set<string>());
  const put = (t: string) => { setLine(t); setWon((w) => plus(w, csvGoals(t))); };
  const cut = line.split(","), csv = csvFields(line);
  const show = (title: string, parts: string[]) => <div><b className="mono">{title}</b><ol className="pyf-fields" start={0}>{parts.map((p, i) => <li key={i}><code>{pyText(p)}</code></li>)}</ol><p className="small">{parts.length} {parts.length === 1 ? "field" : "fields"}</p></div>;
  return (
    <section className="box turn lab" aria-label="Two ways to cut">
      <div className="head"><span>Two ways to cut</span>{count(won, CSV_GOALS)}</div>
      <div className="pad">
        <p>The columns are <span className="mono">bike,station,minutes</span>. Write one line of the file, or change this one.</p>
        <input type="text" className="pyf-line mono" aria-label="One line of the CSV file" value={line} maxLength={60} autoComplete="off" spellCheck={false} onChange={(e) => put(e.target.value)} />
        <div className="pyf-disk" aria-live="polite">{show('line.split(",")', cut)}{show("csv.reader", csv)}</div>
        <p className="lab-says">{JSON.stringify(cut) === JSON.stringify(csv) ? "Both ways give the same fields." : csv.length === 3 ? "Only csv understands the quotes. They hold a field together, and they are not part of the value." : "The two ways do not agree, and csv does not find three fields either. Look closely at the quotes."}</p>
        <button type="button" className="btn quiet" onClick={() => put(CSV_LINES[0])}>Start again</button>
        <Goals items={CSV_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- JSON: what comes back from the journey? ---------- */
export type Fate = "same" | "changed" | "error";
/** `json` is the text of json.dumps, or the message of the error. `back` is what json.loads makes of it. */
export const TRAVELLERS: readonly { value: string; json: string; back: string; fate: Fate; say: string }[] = [
  { value: "{'station': 'Harbour', 'free': [7, 12]}", json: '{"station": "Harbour", "free": [7, 12]}', back: "{'station': 'Harbour', 'free': [7, 12]}", fate: "same", say: "Dictionaries with text keys, lists, texts and numbers are exactly what JSON is made for." },
  { value: "(54.3, 10.1)", json: "[54.3, 10.1]", back: "[54.3, 10.1]", fate: "changed", say: "JSON has only one kind of row. The tuple comes back as a list, and a list is not equal to a tuple." },
  { value: "{7: 'free', 12: 'rented'}", json: '{"7": "free", "12": "rented"}', back: "{'7': 'free', '12': 'rented'}", fate: "changed", say: "In JSON, a key is always a text. The number 7 comes back as the text '7'." },
  { value: "{'open': True, 'note': None}", json: '{"open": true, "note": null}', back: "{'open': True, 'note': None}", fate: "same", say: "JSON writes true and null, and Python translates them back into True and None." },
  { value: "{'Harbour', 'Park'}", json: "TypeError: Object of type set is not JSON serializable", back: "", fate: "error", say: "JSON has nothing like a set. Turn it into a sorted list first, and decide that yourself." },
  { value: "'Café'", json: '"Caf\\u00e9"', back: "'Café'", fate: "same", say: "The text looks strange on the way, but it is only another way to write é. It comes back unchanged." },
];
const FATES: readonly (readonly [Fate, string])[] = [["same", "It comes back equal"], ["changed", "It comes back different"], ["error", "It cannot travel: an error"]];
export function JsonTripPy() {
  const [n, setN] = useState(0);
  const [guess, setGuess] = useState<Fate | null>(null);
  const [done, setDone] = useState(new Set<number>());
  const t = TRAVELLERS[n], right = guess === t.fate;
  const pick = (f: Fate) => { setGuess(f); if (f === t.fate) setDone((d) => new Set(d).add(n)); };
  return (
    <section className="box turn lab" aria-label="There and back">
      <div className="head"><span>There and back</span><small className="muted">{done.size} of {TRAVELLERS.length} values done</small></div>
      <div className="pad">
        <p>Each value is written as JSON and read again: <span className="mono">json.loads(json.dumps(value))</span>. What do you expect?</p>
        <div className="tabs" role="group" aria-label="Choose a value">{TRAVELLERS.map((_, i) => <button key={i} type="button" aria-pressed={i === n} onClick={() => { setN(i); setGuess(null); }}>Value {i + 1}{done.has(i) && <span className="sr"> (done)</span>}</button>)}</div>
        <pre className="codeview"><code>value = {t.value}</code></pre>
        <div className="row pyf-gap" role="group" aria-label="Your guess">{FATES.map(([f, text]) => <button key={f} type="button" className="btn" aria-pressed={guess === f} disabled={right} onClick={() => pick(f)}>{text}</button>)}</div>
        <div aria-live="polite">
          {guess && !right && <div className="result"><b>Not this time.</b><p>Which types does JSON have? Look at the brackets, at the keys, and at the values, one by one.</p></div>}
          {right && <><pre className="out">{t.fate === "error" ? t.json : `JSON:   ${t.json}\nPython: ${t.back}`}</pre><div className="result good"><b>Right.</b><p>{t.say}</p></div></>}
        </div>
      </div>
    </section>
  );
}

/* ---------- Paths: the same path from another folder ---------- */
export const PLACES = ["/home/sam", "/home/sam/reports", "/home/sam/reports/data"] as const;
export const ROUTES = ["week.csv", "data/week.csv", "../week.csv", "reports/data/week.csv", "/home/sam/reports/data/week.csv"] as const;
export const REAL_FILES: Readonly<Record<string, string>> = { "/home/sam/week.csv": "an old copy from spring", "/home/sam/reports/data/week.csv": "the trips of this week" };
/** Where a path leads when the program was started in the folder `from`. */
export function resolve(from: string, route: string) {
  const parts: string[] = [];
  for (const p of (route.startsWith("/") ? route : `${from}/${route}`).split("/")) if (p === "..") parts.pop(); else if (p && p !== ".") parts.push(p);
  return "/" + parts.join("/");
}
const WHERE_GOALS = [["found", "Read the trips of this week with a relative path."], ["other", "Read them with another relative path, from another folder."], ["wrong", "Get no error, but the wrong file."], ["missing", "Get a FileNotFoundError."], ["whole", "Read the trips of this week with the absolute path, from two different folders."]] as const;
export function WhereLabPy() {
  const [from, setFrom] = useState(0);
  const [route, setRoute] = useState(0);
  const [tried, setTried] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const path = resolve(PLACES[from], ROUTES[route]), found = REAL_FILES[path];
  const run = () => {
    setOpen(true);
    const good = path === "/home/sam/reports/data/week.csv", whole = route === 4;
    const all = good ? [...new Set([...tried, `${from}:${route}`])] : tried, rel = all.filter((x) => !x.endsWith(":4"));
    setTried(all);
    setWon((w) => plus(w, [good && !whole && "found", rel.some((a) => rel.some((b) => a[0] !== b[0] && a[2] !== b[2])) && "other", !!found && !good && "wrong", !found && "missing", all.length - rel.length > 1 && "whole"]));
  };
  return (
    <section className="box turn lab" aria-label="Which file is it?">
      <div className="head"><span>Which file is it?</span>{count(won, WHERE_GOALS)}</div>
      <div className="pad">
        <pre className="codeview" aria-label="The folders of Sam's computer"><code>{"/home/sam\n    week.csv            (an old copy)\n    reports\n        report.py\n        data\n            week.csv    (this week)"}</code></pre>
        <div className="pyf-pick"><label>The program is started in <select value={from} onChange={(e) => { setFrom(Number(e.target.value)); setOpen(false); }}>{PLACES.map((p, i) => <option key={p} value={i}>{p}</option>)}</select></label>
          <label>It opens <select value={route} onChange={(e) => { setRoute(Number(e.target.value)); setOpen(false); }}>{ROUTES.map((p, i) => <option key={p} value={i}>{p}</option>)}</select></label></div>
        <button type="button" className="btn main" onClick={run}>Open the file</button>
        <p className="lab-says" aria-live="polite">{!open ? "Which file will it be? Put the two parts together in your head first." : <>Python looks at <span className="mono">{path}</span>. {found ? `There is a file: ${found}.` : "There is no such file: FileNotFoundError."}{ROUTES[route].startsWith("/") ? " The path begins with /, so the starting folder does not matter." : ""}</>}</p>
        <Goals items={WHERE_GOALS} won={won} />
      </div>
    </section>
  );
}
