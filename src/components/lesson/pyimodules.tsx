"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Modules and packages" of Python Intermediate. The rules are exported, so they can be tested. */

const plus = (won: Set<string>, ids: (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);

/* ---------- import: which name does each form create? ---------- */
export const PRICES_PY = "FREE = 30\n\n\ndef price_for(minutes):\n    return 100 + 15 * max(0, minutes - FREE)\n";
export const IMPORTS = [
  { line: "import prices", name: "prices" }, { line: "import prices as p", name: "p" },
  { line: "from prices import price_for", name: "price_for" }, { line: "from prices import price_for as cost", name: "cost" },
] as const;
export const USES = ["prices.price_for(40)", "p.price_for(40)", "price_for(40)", "cost(40)", "FREE"] as const;
/** What `print(use)` shows after the import. */
export function tryImport(line: number, use: number) {
  const first = USES[use].match(/^\w+/)![0];
  return first === IMPORTS[line].name ? "250" : `NameError: name '${first}' is not defined`;
}
const IMPORT_GOALS = [["all", "Find the call that works for each of the four imports."], ["loaded", "Import from the file prices, and still get: name 'prices' is not defined."], ["inside", "Show that FREE is not a name in main.py."]] as const;
export function ImportLabPy() {
  const [line, setLine] = useState(0);
  const [use, setUse] = useState(2);
  const [ran, setRan] = useState(false);
  const [good, setGood] = useState<number[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const result = tryImport(line, use), works = result === "250";
  const run = () => {
    setRan(true);
    const all = works ? [...new Set([...good, line])] : good;
    setGood(all);
    setWon((w) => plus(w, [all.length === IMPORTS.length && "all", line > 0 && use === 0 && "loaded", use === 4 && "inside"]));
  };
  return (
    <section className="box turn lab" aria-label="Which name is new?">
      <div className="head"><span>Which name is new?</span>{count(won, IMPORT_GOALS)}</div>
      <div className="pad">
        <p>The file <span className="mono">prices.py</span> holds a value and a function:</p>
        <pre className="codeview"><code>{PRICES_PY}</code></pre>
        <p>And this is <span className="mono">main.py</span>:</p>
        <div className="pym-pick"><label>First line <select value={line} onChange={(e) => { setLine(Number(e.target.value)); setRan(false); }}>{IMPORTS.map((x, i) => <option key={x.line} value={i}>{x.line}</option>)}</select></label>
          <label>Second line <select value={use} onChange={(e) => { setUse(Number(e.target.value)); setRan(false); }}>{USES.map((x, i) => <option key={x} value={i}>print({x})</option>)}</select></label></div>
        <button type="button" className="btn main" onClick={run}>Run main.py</button>
        <div aria-live="polite">
          {ran && <pre className="out">{result}</pre>}
          <p className="lab-says">{!ran ? "Before you run it: which one name does the first line create?" : <>The import created the name <span className="mono">{IMPORTS[line].name}</span> in main.py, and no other one. {works ? "The call begins with this name, so it works." : "The second line begins with another name."}</>}</p>
        </div>
        <Goals items={IMPORT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The way of Python through three files ---------- */
export const WALK_FILES: Readonly<Record<string, readonly string[]>> = {
  "main.py": ["import prices", "import invoice", "print(invoice.total(40, 2))"],
  "prices.py": ['print("prices is loading")', "def price_for(minutes):", "    return 100 + 15 * max(0, minutes - 30)"],
  "invoice.py": ["import prices", "def total(minutes, bikes):", "    return prices.price_for(minutes) * bikes"],
};
export const WALK: readonly (readonly [string, number, string])[] = [
  ["main.py", 1, "main.py was started, so its first line runs. The module prices is not loaded yet, so Python goes into its file."],
  ["prices.py", 1, "An import runs the file from the top. This line stands at the left edge, so it prints at once."],
  ["prices.py", 2, "The function is stored under its name. The body waits for a call. The file is finished, and Python goes back to main.py."],
  ["main.py", 2, "The next import. The module invoice is not loaded yet."],
  ["invoice.py", 1, "prices is loaded already. Python takes the module from memory, and does not run its file again."],
  ["invoice.py", 2, "Stored, not called. Back to main.py."],
  ["main.py", 3, "Now somebody calls: total(40, 2). Python goes into its body."],
  ["invoice.py", 3, "To calculate this, Python needs a function from the third file."],
  ["prices.py", 3, "100 + 15 * 10 is 250. This goes back to invoice, is multiplied by 2, and main.py prints 500."],
];
export function ImportWalkPy() {
  const [at, setAt] = useState(0);
  const [say, setSay] = useState("The program was started with main.py. Which line runs first?");
  const over = at === WALK.length;
  const pick = (file: string, line: number) => {
    if (over) return;
    if (WALK[at][0] === file && WALK[at][1] === line) { setSay(WALK[at][2]); setAt(at + 1); return; }
    const done = WALK.slice(0, at).some(([f, n]) => f === file && n === line);
    setSay(WALK_FILES[file][line - 1].startsWith("    ") ? "This line is the body of a function. It runs only when somebody calls the function. Has that happened?"
      : done ? "This line has run already. An import runs a file only once." : "Not yet. Where is Python at the moment, and what does the last line that ran ask for?");
  };
  return (
    <section className="box turn lab" aria-label="You are Python">
      <div className="head"><span>You are Python</span><small className="muted">{at} of {WALK.length} steps</small></div>
      <div className="pad">
        <p>Choose the line that runs next. Lines that have run are marked.</p>
        {Object.entries(WALK_FILES).map(([file, lines]) => <div key={file} className="pym-file" role="group" aria-label={file}><b className="mono">{file}</b><div className="codeview">{lines.map((text, i) => {
          const ran = WALK.slice(0, at).some(([f, n]) => f === file && n === i + 1), last = at > 0 && WALK[at - 1][0] === file && WALK[at - 1][1] === i + 1;
          return <button key={i} type="button" className={`ln mono${last ? " on" : ""}`} onClick={() => pick(file, i + 1)}><span className="pym-ran" aria-hidden>{ran ? "✓" : ""}</span>{text}{ran && <span className="sr"> (has run)</span>}</button>;
        })}</div></div>)}
        <div aria-live="polite">
          {at > 1 && <pre className="out">{`prices is loading${over ? "\n500" : ""}`}</pre>}
          <p className="lab-says">{say}</p>
        </div>
        {over && <button type="button" className="btn" onClick={() => { setAt(0); setSay("Once more from the start. Which line runs first?"); }}>Again</button>}
      </div>
    </section>
  );
}

/* ---------- The main guard: started or imported ---------- */
export const ENDINGS = [
  { id: "call", text: "main()" }, { id: "guard", text: 'if __name__ == "__main__":\n    main()' },
  { id: "module", text: 'if __name__ == "week_report":\n    main()' }, { id: "none", text: "# nothing" },
] as const;
export const REPORT_PY = "def total(minutes):\n    return sum(minutes)\n\n\ndef main():\n    print(\"Report:\", total([25, 40]))\n\n\n";
export const INVOICE_PY = "from week_report import total\n\nprint(\"Invoice:\", total([10, 20]))\n";
/** The screen when Noor starts week_report.py, or Priyanka starts invoice.py, which imports it. */
export function startFile(ending: number, by: "noor" | "priyanka") {
  const name = by === "noor" ? "__main__" : "week_report", id = ENDINGS[ending].id;
  const talks = id === "call" || (id === "guard" && name === "__main__") || (id === "module" && name === "week_report");
  return { name, lines: [...(talks ? ["Report: 65"] : []), ...(by === "priyanka" ? ["Invoice: 30"] : [])] };
}
const GUARD_GOALS = [["both", "Find the ending with which Noor gets the report, and Priyanka only the invoice."], ["noise", "Let the report appear in front of Priyanka's invoice."], ["silent", "Let Noor start the file and see nothing at all."], ["wrong", "Find the ending that does the exact opposite of what everybody wants."]] as const;
export function GuardLabPy() {
  const [ending, setEnding] = useState(0);
  const [by, setBy] = useState<"noor" | "priyanka" | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const r = by && startFile(ending, by);
  const run = (who: "noor" | "priyanka") => {
    setBy(who);
    const all = [...new Set([...seen, `${ending}${who}`])], pair = (n: number) => all.includes(`${n}noor`) && all.includes(`${n}priyanka`);
    const x = startFile(ending, who);
    setSeen(all);
    setWon((w) => plus(w, [pair(1) && "both", who === "priyanka" && x.lines.length === 2 && "noise", who === "noor" && !x.lines.length && "silent", pair(2) && "wrong"]));
  };
  return (
    <section className="box turn lab" aria-label="Who is calling?">
      <div className="head"><span>Who is calling?</span>{count(won, GUARD_GOALS)}</div>
      <div className="pad">
        <div className="pym-pick"><label>The file week_report.py ends with <select value={ending} onChange={(e) => { setEnding(Number(e.target.value)); setBy(null); }}>{ENDINGS.map((x, i) => <option key={x.id} value={i}>{x.text.replace("\n    ", " ")}</option>)}</select></label></div>
        <pre className="codeview"><code>{REPORT_PY + ENDINGS[ending].text}</code></pre>
        <div className="row pym-gap"><button type="button" className="btn" onClick={() => run("noor")}>Noor starts week_report.py</button><button type="button" className="btn" onClick={() => run("priyanka")}>Priyanka starts invoice.py, which imports it</button></div>
        <div aria-live="polite">
          {r && <pre className="out">{r.lines.join("\n") || "(nothing)"}</pre>}
          <p className="lab-says">{r ? <>In week_report.py, <span className="mono">__name__</span> was <span className="mono">&quot;{r.name}&quot;</span>, because the file was {by === "noor" ? "started" : "imported"}.</> : "Try each ending with both people."}</p>
        </div>
        <Goals items={GUARD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- sys.argv: how the terminal cuts a line into words ---------- */
/** Splits like a terminal, for spaces and quotes. Null means that a quote is still open. */
export function cutWords(line: string): string[] | null {
  const words: string[] = [];
  let word: string | null = null, quote = "";
  for (const c of line) {
    if (quote) { if (c === quote) quote = ""; else word += c; }
    else if (c === '"' || c === "'") { quote = c; word ??= ""; }
    else if (c === " ") { if (word !== null) words.push(word); word = null; }
    else word = (word ?? "") + c;
  }
  if (quote) return null;
  return word === null ? words : [...words, word];
}
const asPython = (s: string) => { const q = s.includes("'") && !s.includes('"') ? '"' : "'"; return q + s.replace(/\\/g, "\\\\").replaceAll(q, `\\${q}`) + q; };
const ARGV_GOALS = [["alone", "Get a list with only one item."], ["two", "Hand over a station and a number, as two words."], ["cut", "Type Museum North without quotes, and see what happens to it."], ["space", "Get one item with a space inside."]] as const;
export function ArgvLabPy() {
  const [text, setText] = useState("Harbour");
  const [won, setWon] = useState(new Set<string>());
  const [ran, setRan] = useState<string[] | null | undefined>();
  const run = () => {
    const w = cutWords(text);
    setRan(w);
    if (w) setWon((x) => plus(x, [!w.length && "alone", w.length === 2 && /^\d+$/.test(w[1]) && !/^\d+$/.test(w[0]) && "two", w[0] === "Museum" && w[1] === "North" && "cut", w.some((y) => /\S \S/.test(y)) && "space"]));
  };
  return (
    <section className="box turn lab" aria-label="Words behind the name">
      <div className="head"><span>Words behind the name</span>{count(won, ARGV_GOALS)}</div>
      <div className="pad">
        <form className="line" onSubmit={(e) => { e.preventDefault(); run(); }}><label htmlFor="pym-words">python3 report.py</label><input id="pym-words" className="pym-words" value={text} maxLength={60} autoComplete="off" autoCapitalize="off" spellCheck={false} onChange={(e) => setText(e.target.value)} /><button className="btn main">Start</button></form>
        <div aria-live="polite">
          {ran && <pre className="out pym-wrap">{`sys.argv = [${["report.py", ...ran].map(asPython).join(", ")}]`}</pre>}
          <p className="lab-says">{ran === undefined ? "The terminal cuts the line at the spaces. Python only gets the finished words." : ran === null ? "A quote is still open. A real terminal would wait for the rest of the line." : !ran.length ? "Only the program itself. sys.argv[1:] is an empty list." : ran.some((x) => /^\d+$/.test(x)) ? "The number arrives as text too. int() is your job." : `${ran.length === 1 ? "One word" : `${ran.length} words`} behind the name. The quotes are gone: they were a message to the terminal.`.replace(/ The quotes.*/, (m) => /["']/.test(text) ? m : "")}</p>
        </div>
        <Goals items={ARGV_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- strptime: the pattern is a claim ---------- */
export const DATE_TEXTS = [
  { text: "27.02.2026", from: "Your own list. It means 27 February.", means: "2026-02-27" },
  { text: "2026-03-02", from: "The locks. It means 2 March.", means: "2026-03-02" },
  { text: "03/02/2026", from: "A partner abroad who writes the month first. It means 2 March.", means: "2026-03-02" },
  { text: "02.03.26", from: "Sam's notes. It means 2 March.", means: "2026-03-02" },
] as const;
export const DATE_PATTERNS = ["%d.%m.%Y", "%m.%d.%Y", "%d.%m.%y", "%y.%m.%d", "%Y-%m-%d", "%d/%m/%Y", "%m/%d/%Y"] as const;
/** datetime.strptime for these signs. Null stands for a ValueError. */
export function readDate(text: string, pattern: string): string | null {
  const parts: Record<string, string> = { d: "(?<d>3[01]|[12]\\d|0[1-9]|[1-9])", m: "(?<m>1[0-2]|0[1-9]|[1-9])", Y: "(?<Y>\\d{4})", y: "(?<y>\\d\\d)" };
  const g = text.match(new RegExp(`^${pattern.replace(/\./g, "\\.").replace(/%(\w)/g, (_, c: string) => parts[c])}$`))?.groups;
  if (!g) return null;
  const y = g.Y ? Number(g.Y) : Number(g.y) + (Number(g.y) < 69 ? 2000 : 1900), m = Number(g.m), d = Number(g.d);
  return d > new Date(Date.UTC(y, m, 0)).getUTCDate() ? null : `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}
const DATE_GOALS = [["all", "Read all four texts correctly."], ["error", "Get a ValueError."], ["quiet", "Get a wrong day without any error."], ["years", "Read Sam's note as a day in the year 2002."]] as const;
export function DateReadLabPy() {
  const [n, setN] = useState(0);
  const [p, setP] = useState(6);
  const [ran, setRan] = useState(false);
  const [good, setGood] = useState<number[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const t = DATE_TEXTS[n], day = readDate(t.text, DATE_PATTERNS[p]);
  const run = () => {
    setRan(true);
    const all = day === t.means ? [...new Set([...good, n])] : good;
    setGood(all);
    setWon((w) => plus(w, [all.length === DATE_TEXTS.length && "all", !day && "error", !!day && day !== t.means && "quiet", n === 3 && !!day?.startsWith("2002") && "years"]));
  };
  return (
    <section className="box turn lab" aria-label="Four ways to write a day">
      <div className="head"><span>Four ways to write a day</span>{count(won, DATE_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a text">{DATE_TEXTS.map((x, i) => <button key={x.text} type="button" className="mono" aria-pressed={i === n} onClick={() => { setN(i); setRan(false); }}>{x.text}{good.includes(i) && <span className="sr"> (done)</span>}</button>)}</div>
        <p>{t.from}</p>
        <div className="pym-pick"><label>Pattern <select value={p} onChange={(e) => { setP(Number(e.target.value)); setRan(false); }}>{DATE_PATTERNS.map((x, i) => <option key={x} value={i}>{x}</option>)}</select></label></div>
        <pre className="codeview pym-wrap"><code>{`datetime.strptime("${t.text}", "${DATE_PATTERNS[p]}").date()`}</code></pre>
        <button type="button" className="btn main pym-gap" onClick={run}>Read it</button>
        <p className="lab-says" aria-live="polite">{!ran ? "Compare the text with the pattern, sign by sign: digits, dots, lines." : !day ? "ValueError: the text does not fit the pattern. An error is good news here, because you notice it." : day === t.means ? <>Python read <span className="mono">{day}</span>. That is the day it means.</> : <>Python read <span className="mono">{day}</span>. No error, and the wrong day. Only somebody who knows the source can see this.</>}</p>
        <Goals items={DATE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- mean and median: one trip moves ---------- */
export const OTHER_TRIPS = [12, 15, 18, 20] as const;
export function middles(last: number) {
  const all = [...OTHER_TRIPS, last].sort((a, b) => a - b);
  return { all, mean: all.reduce((a, b) => a + b, 0) / all.length, median: all[2] };
}
const MIDDLE_GOALS = [["pull", "Make the average larger than each of the other four trips."], ["equal", "Make average and median equal."], ["move", "Move the median to 16."], ["still", "Find two different last trips of 100 minutes or more. Look at the median both times."]] as const;
export function MiddleLabPy() {
  const [last, setLast] = useState(22);
  const [long, setLong] = useState<number[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const r = middles(last);
  const move = (to: number) => {
    const n = Math.min(600, Math.max(1, to)), x = middles(n), all = n >= 100 ? [...new Set([...long, n])] : long;
    setLast(n); setLong(all);
    setWon((w) => plus(w, [x.mean > 20 && "pull", x.mean === x.median && "equal", x.median === 16 && "move", all.length > 1 && "still"]));
  };
  return (
    <section className="box turn lab" aria-label="One long trip">
      <div className="head"><span>One long trip</span>{count(won, MIDDLE_GOALS)}</div>
      <div className="pad">
        <p>Four trips are fixed: 12, 15, 18 and 20 minutes. You decide how long the fifth one takes.</p>
        <div className="row">{[-50, -5, -1, 1, 5, 50, 200].map((d) => <button key={d} type="button" className="btn" disabled={d < 0 ? last === 1 : last === 600} onClick={() => move(last + d)}>{d > 0 ? `+${d}` : `−${-d}`}<span className="sr"> minutes</span></button>)}</div>
        <pre className="codeview pym-gap pym-wrap"><code>{`minutes = [12, 15, 18, 20, ${last}]\nsorted:   [${r.all.join(", ")}]`}</code></pre>
        <div className="two-places pym-gap" aria-live="polite"><div><span>Average (mean)</span><b className="pym-big">{Number(r.mean.toFixed(1))}</b></div><div><span>Middle (median)</span><b className="pym-big">{r.median}</b></div></div>
        <p className="lab-says">{r.mean > 100 ? "No trip took as long as the average says, or even nearly. The median still tells you what is usual." : r.mean > 20 ? "One trip is enough to lift the average above all the others." : "As long as the trips are similar, both numbers are close to each other."}</p>
        <Goals items={MIDDLE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Virtual environments: two projects on one computer ---------- */
export type Project = "map" | "history";
export const NEEDS: Readonly<Record<Project, string>> = { map: "0.17.0", history: "0.12.0" };
export interface Computer { folder: Project; made: readonly Project[]; active: Project | null; packages: Readonly<Record<Project | "all", string | null>> }
export const NEW_COMPUTER: Computer = { folder: "map", made: [], active: null, packages: { all: null, map: null, history: null } };
export type Command = "cd" | "venv" | "activate" | "deactivate" | "install" | "run";
/** One command in the terminal. `did` names what happened, if it matters for the goals. */
export function command(c: Computer, op: Command): { next: Computer; says: string; did?: "works" | "missing" | "clash" | "foreign" } {
  const place = c.active ?? "all", where = c.active ? `the environment of ${c.active}` : "the place that all programs share";
  if (op === "cd") { const folder = c.folder === "map" ? "history" : "map"; return { next: { ...c, folder }, says: c.active ? `You are in the folder ${folder}. The environment of ${c.active} is still active.` : `You are in the folder ${folder}.` }; }
  if (op === "venv") return c.made.includes(c.folder) ? { next: c, says: "This project has an environment already." } : { next: { ...c, made: [...c.made, c.folder] }, says: "A new folder .venv, without any packages. It is not active yet." };
  if (op === "activate") return c.made.includes(c.folder) ? { next: { ...c, active: c.folder }, says: `From now on, python3 means the Python of ${c.folder}.` } : { next: c, says: "No such file or directory. In this folder, no environment has been created yet." };
  if (op === "deactivate") return c.active ? { next: { ...c, active: null }, says: "python3 means the Python of the whole computer again." } : { next: c, says: "No environment is active." };
  const need = NEEDS[c.folder];
  if (op === "install") {
    const old = c.packages[place];
    return { next: { ...c, packages: { ...c.packages, [place]: need } }, says: old === need ? "Requirement already satisfied: this version is there." : `folium ${need} is now in ${where}.${old ? ` Version ${old} was removed from there.` : ""}` };
  }
  const has = c.packages[place], foreign = !!c.active && c.active !== c.folder;
  if (!has) return { next: c, says: `ModuleNotFoundError: No module named 'folium'. The program looked into ${where}.`, did: foreign ? "foreign" : "missing" };
  if (has !== need) return { next: c, says: `The program stops with an error. It was written for folium ${need}, and it found ${has} in ${where}.`, did: foreign ? "foreign" : "clash" };
  return { next: c, says: `The program works, with folium ${has} from ${where}.`, did: "works" };
}
/** Both programs can run, each with its own environment. */
export const bothReady = (c: Computer) => (["map", "history"] as const).every((p) => c.made.includes(p) && c.packages[p] === NEEDS[p]);
const ENV_GOALS = [["missing", "Start a program that does not find its package."], ["clash", "Work without environments, until one project breaks the other."], ["both", "Give each project an environment with the version it needs, and start both."], ["foreign", "Start a program while the environment of the other project is active."]] as const;
export function EnvLabPy() {
  const [c, setC] = useState(NEW_COMPUTER);
  const [log, setLog] = useState<{ line: string; says: string }[]>([]);
  const [own, setOwn] = useState<Project[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const text: Record<Command, string> = {
    cd: `cd ../${c.folder === "map" ? "history" : "map"}`, venv: "python3 -m venv .venv", activate: "source .venv/bin/activate", deactivate: "deactivate",
    install: `python3 -m pip install folium==${NEEDS[c.folder]}`, run: "python3 main.py",
  };
  const run = (op: Command) => {
    const r = command(c, op), prompt = `${c.active ? "(.venv) " : ""}${c.folder}$ `;
    const all = r.did === "works" && c.active === c.folder ? [...new Set([...own, c.folder])] : own;
    setC(r.next); setOwn(all);
    setLog((l) => [...l, { line: prompt + text[op], says: r.says }].slice(-4));
    setWon((w) => plus(w, [r.did === "missing" && "missing", r.did === "clash" && !c.active && "clash", all.length === 2 && bothReady(r.next) && "both", r.did === "foreign" && "foreign"]));
  };
  return (
    <section className="box turn lab" aria-label="Two projects, one computer">
      <div className="head"><span>Two projects, one computer</span>{count(won, ENV_GOALS)}</div>
      <div className="pad">
        <p>In this example, the program in <span className="mono">map</span> needs folium 0.17.0, and the one in <span className="mono">history</span> needs 0.12.0. This is only a model, nothing is installed.</p>
        <div className="table" role="group" aria-label="Packages on this computer" tabIndex={0}><table><thead><tr><th>Place</th><th>folium</th><th>State</th></tr></thead><tbody>
          <tr><td>for all programs</td><td>{c.packages.all ?? "none"}</td><td>{c.active ? "" : "in use"}</td></tr>
          {(["map", "history"] as const).map((p) => <tr key={p}><td className="mono">{p}/.venv</td><td>{c.made.includes(p) ? c.packages[p] ?? "none" : ""}</td><td>{!c.made.includes(p) ? "does not exist" : c.active === p ? "active" : "not active"}</td></tr>)}
        </tbody></table></div>
        <div className="pym-ops" role="group" aria-label={`Commands in the folder ${c.folder}`}>{(Object.keys(text) as Command[]).map((op) => <button key={op} type="button" className="btn" onClick={() => run(op)}>{text[op]}</button>)}</div>
        <div aria-live="polite">{log.length ? <pre className="out pym-wrap">{log.map((l) => `${l.line}\n  ${l.says}`).join("\n")}</pre> : <p className="lab-says">You are in the folder map. Begin with a start of the program.</p>}</div>
        <button type="button" className="btn pym-gap" onClick={() => { setC(NEW_COMPUTER); setLog([]); setOwn([]); }}>A new computer</button>
        <Goals items={ENV_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Versions: the newest one that is allowed ---------- */
export const VERSIONS = ["0.9.1", "0.12.0", "0.14.0", "0.15.1", "0.16.0", "0.17.0"] as const;
export const REQUESTS = ["folium", "folium==0.14.0", "folium>=0.14,<0.16", "folium<0.12", "folium>=0.9.1,<0.12.1", "folium>=1.0"] as const;
const parts = (v: string) => v.split(".").map(Number);
/** Below 0, 0 or above 0. Missing parts count as 0. */
export function compareVersions(a: string, b: string) {
  const x = parts(a), y = parts(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
}
/** The version that pip takes from the list for one line of requirements, or null. */
export function pickVersion(line: string): string | null {
  const rules = [...line.matchAll(/(==|>=|<)([\d.]+)/g)];
  return VERSIONS.filter((v) => rules.every(([, sign, w]) => { const d = compareVersions(v, w); return sign === "==" ? d === 0 : sign === ">=" ? d >= 0 : d < 0; })).at(-1) ?? null;
}
export function VersionLabPy() {
  const [n, setN] = useState(0);
  const [guess, setGuess] = useState<string | null>(null);
  const [done, setDone] = useState(new Set<number>());
  const answer = pickVersion(REQUESTS[n]) ?? "none of them", right = guess === answer;
  const pick = (v: string) => { setGuess(v); if (v === answer) setDone((d) => new Set(d).add(n)); };
  return (
    <section className="box turn lab" aria-label="You are pip">
      <div className="head"><span>You are pip</span><small className="muted">{done.size} of {REQUESTS.length} lines done</small></div>
      <div className="pad">
        <p>The environment is empty, and these versions are on offer. Take the newest one that the line allows.</p>
        <div className="tabs" role="group" aria-label="Choose a line">{REQUESTS.map((_, i) => <button key={i} type="button" aria-pressed={i === n} onClick={() => { setN(i); setGuess(null); }}>Line {i + 1}{done.has(i) && <span className="sr"> (done)</span>}</button>)}</div>
        <pre className="codeview"><code>{REQUESTS[n]}</code></pre>
        <div className="row pym-gap" role="group" aria-label="Your choice">{[...VERSIONS, "none of them"].map((v) => <button key={v} type="button" className="btn" disabled={right} aria-pressed={guess === v} onClick={() => pick(v)}>{v}</button>)}</div>
        <div aria-live="polite">
          {guess && !right && <div className="result"><b>Not this one.</b><p>{guess === "none of them" ? "Go through the list from the newest to the oldest. One of them is allowed." : !pickVersion(REQUESTS[n]) ? "Compare the first number. Is it large enough?" : pickVersion(`${REQUESTS[n]},==${guess}`) ? "It is allowed. But is there a newer one that is allowed too?" : "The line does not allow it. Compare the numbers from the left, as whole numbers."}</p></div>}
          {right && <div className="result good"><b>Right.</b><p>{answer === "none of them" ? "pip stops and says that it found no matching version. Nothing is installed." : /==/.test(REQUESTS[n]) ? "Exactly this one, today and next year." : REQUESTS[n] === "folium" ? "Without a rule, it is the newest. Next year, that may be another one." : `${answer} is the newest version that fits each part of the line.`}</p></div>}
        </div>
      </div>
    </section>
  );
}
