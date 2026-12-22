"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Text and dictionaries". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false | undefined)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);
const quoted = (s: string) => `"${s}"`;
/** A list of texts, written like Python prints it. Only for texts without quotes and backslashes. */
export const pyList = (items: readonly string[]) => `[${items.map((x) => `'${x}'`).join(", ")}]`;

/* ---------- Text methods: the text stays, the result must be kept ---------- */
export const CLEAN_START = "  BIKE 7, bike 9 ";
export const METHODS = ["strip()", "lower()", "upper()", 'replace("bike", "no.")'] as const;
export const applyMethod = (text: string, m: number) => [text.trim(), text.toLowerCase(), text.toUpperCase(), text.replaceAll("bike", "no.")][m];
const CLEAN_GOALS = [["lost", "Make a new text, and lose it."], ["caps", "Make text refer to a text in which every letter is a capital."], ["half", "Reach \"BIKE 7, no. 9\", without spaces at the ends."], ["both", "Reach \"no. 7, no. 9\", without spaces at the ends."]] as const;

export function CleanLabPy() {
  const [keep, setKeep] = useState(false);
  const [s, setS] = useState({ text: CLEAN_START, say: "Choose a method. Will text refer to something else afterwards?" });
  const [won, setWon] = useState(new Set<string>());
  const run = (m: number) => {
    const made = applyMethod(s.text, m), same = made === s.text;
    if (!keep) {
      setS({ ...s, say: same ? "The method found nothing to change, so the result looks just like the old text." : `The method made the new text ${quoted(made)}. No name refers to it, so it is lost. The name text still refers to the old one.` });
      return setWon((w) => plus(w, [!same && "lost"]));
    }
    setS({ text: made, say: same ? "The method found nothing to change. Capital and small letters are different characters." : "The method made a new text, and = tied the name text to it." });
    setWon((w) => plus(w, [m === 2 && "caps", made === "BIKE 7, no. 9" && "half", made === "no. 7, no. 9" && "both"]));
  };
  return (
    <section className="box turn lab" aria-label="Text laundry">
      <div className="head"><span>Text laundry</span>{count(won, CLEAN_GOALS)}</div>
      <div className="pad">
        <div className="kept" style={{ marginTop: 0 }}><span>The name <b className="mono">text</b> refers to</span><pre tabIndex={0} className="out">{quoted(s.text)}</pre></div>
        <div className="row pk-gap" role="group" aria-label="What happens with the result"><button type="button" className="btn" aria-pressed={!keep} onClick={() => setKeep(false)}>Only call the method</button><button type="button" className="btn" aria-pressed={keep} onClick={() => setKeep(true)}>Keep the result with =</button></div>
        <div className="moves pk-lines" role="group" aria-label="Methods">{METHODS.map((m, i) => <button key={m} type="button" className="btn" onClick={() => run(i)}>{keep ? "text = " : ""}text.{m}</button>)}</div>
        <p className="lab-says" aria-live="polite">{s.say}</p>
        <button type="button" className="btn quiet" onClick={() => setS({ text: CLEAN_START, say: "The text is as dirty as before. Choose a method." })}>Start again</button>
        <Goals items={CLEAN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- split and join: cut a line, and put it together again ---------- */
/** null means split() without a separator. */
export const pySplit = (text: string, sep: string | null) => (sep === null ? text.split(/\s+/).filter(Boolean) : text.split(sep));
export const SEPS = [";", " ", ",", null] as const;
export const GLUES = [";", " ", " / ", ""] as const;
/** Which goals does this setting reach? */
export function splitGoals(text: string, sep: string | null, glue: string) {
  const parts = pySplit(text, sep);
  return [parts.length === 3 && parts.every((p) => p.trim()) && "three", parts.length > 1 && parts.includes("") && "empty", parts.length === 1 && text !== "" && "one", parts.length > 1 && parts.join(glue) === text && "back", parts.length > 1 && glue === "" && "glued"];
}
const SPLIT_GOALS = [["three", "Get exactly three parts, and none of them empty."], ["empty", "Get a list that contains an empty text."], ["one", "Get a list with only one part."], ["back", "Cut the text and join it, so that the old text comes back."], ["glued", "Join the parts with nothing between them."]] as const;

export function SplitLabPy() {
  const [s, setS] = useState<{ text: string; sep: string | null; glue: string }>({ text: "Mira;42", sep: ";", glue: " / " });
  const [won, setWon] = useState(new Set<string>());
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part };
    if (!/^[ -~]*$/.test(next.text) || /['"\\]/.test(next.text)) return;
    setS(next);
    setWon((w) => plus(w, splitGoals(next.text, next.sep, next.glue)));
  };
  const parts = pySplit(s.text, s.sep), cuts = parts.length - 1;
  return (
    <section className="box turn lab" aria-label="Cutting table">
      <div className="head"><span>Cutting table</span>{count(won, SPLIT_GOALS)}</div>
      <div className="pad">
        <div className="line"><label>line = &quot;<input type="text" className="mono long" aria-label="The text of the line" value={s.text} maxLength={30} autoComplete="off" autoCapitalize="off" spellCheck={false} onChange={(e) => change({ text: e.target.value })} />&quot;</label></div>
        <div className="line pk-gap"><span>parts = line.split(</span><select className="word" aria-label="The separator" value={SEPS.indexOf(s.sep as never)} onChange={(e) => change({ sep: SEPS[Number(e.target.value)] })}>{SEPS.map((x, i) => <option key={i} value={i}>{x === null ? "nothing" : quoted(x)}</option>)}</select><span>)</span></div>
        <div className="kept"><span>parts, a list with {parts.length} {parts.length === 1 ? "item" : "items"}</span><pre tabIndex={0} className="out">{pyList(parts)}</pre></div>
        <div className="line pk-gap"><select className="word" aria-label="The text between the parts" value={s.glue} onChange={(e) => change({ glue: e.target.value })}>{GLUES.map((x) => <option key={x} value={x}>{quoted(x)}</option>)}</select><span>.join(parts)</span></div>
        <div className="kept"><span>The new text</span><pre tabIndex={0} className="out">{quoted(parts.join(s.glue))}</pre></div>
        <p className="lab-says" aria-live="polite">{s.sep === null ? "Without a separator, a gap of any number of spaces is one cut, and spaces at the ends are ignored."
          : cuts === 0 ? "The separator does not stand in the text. So nothing is cut, and the whole text is the only part."
          : `The separator stands there ${cuts === 1 ? "once" : `${cuts} times`}, so there are ${parts.length} parts.${parts.includes("") ? " Where nothing stands before, after or between separators, the part is an empty text." : ""}`}</p>
        <Goals items={SPLIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Dictionaries: what does each line do with this key? ---------- */
export type Entry = readonly [string, string];
export type DictOp = "set" | "read" | "get" | "in" | "del";
/** Carries out one line. `shows` is what print would show, `error` stops the program. */
export function dictStep(d: readonly Entry[], op: DictOp, key: string, value: string): { d: readonly Entry[]; shows?: string; error?: string } {
  const found = d.find(([k]) => k === key);
  if (op === "set") return { d: found ? d.map((e) => (e[0] === key ? [key, value] as const : e)) : [...d, [key, value]] };
  if (op === "in") return { d, shows: found ? "True" : "False" };
  if (op === "get") return { d, shows: found ? found[1] : "nobody" };
  if (!found) return { d, error: `KeyError: '${key}'` };
  return op === "read" ? { d, shows: found[1] } : { d: d.filter((e) => e !== found) };
}
export const dictLine = (op: DictOp, key: string, value: string) => ({ set: `phones["${key}"] = "${value}"`, read: `print(phones["${key}"])`, get: `print(phones.get("${key}", "nobody"))`, in: `print("${key}" in phones)`, del: `del phones["${key}"]` })[op];
const DICT_KEYS = ["Mira", "mira", "Jo"] as const, DICT_OPS: readonly DictOp[] = ["set", "read", "get", "in", "del"];
const DICT_START = { d: [["Mira", "555-01"]] as readonly Entry[], n: 2, stopped: false, say: "The phone book has one entry. Choose a key, then a line. Guess first what it does." };
const DICT_GOALS = [["add", "Add a new entry with =."], ["replace", "Use the same kind of line, but replace a value."], ["error", "Make the program stop with a KeyError."], ["calm", "Ask for a key that is missing, without an error."], ["case", "Make Mira and mira two entries of one dictionary."]] as const;

export function DictLabPy() {
  const [key, setKey] = useState<string>("Jo");
  const [s, setS] = useState(DICT_START);
  const [won, setWon] = useState(new Set<string>());
  const value = `555-${String(s.n).padStart(2, "0")}`;
  const run = (op: DictOp) => {
    const had = s.d.some(([k]) => k === key), r = dictStep(s.d, op, key, value);
    const say = r.error ? `${r.error}. The key ${quoted(key)} is not there, so the program stops. Start it again.`
      : op === "set" ? (had ? `The key ${quoted(key)} exists, so its value is replaced. There are not more entries than before.` : `The key ${quoted(key)} is new, so an entry is added at the end.`)
      : op === "del" ? `The entry with the key ${quoted(key)} is gone, key and value.`
      : op === "in" ? `It prints ${r.shows}. Only the keys were asked, not the values.`
      : op === "get" && !had ? "It prints nobody, the second value in the parentheses. Nothing was added to the dictionary."
      : `It prints ${r.shows}. Reading changes nothing.`;
    setS({ d: r.d, n: op === "set" ? (s.n % 99) + 1 : s.n, stopped: !!r.error, say });
    setWon((w) => plus(w, [op === "set" && (had ? "replace" : "add"), !!r.error && "error", !had && op === "get" && "calm", ["Mira", "mira"].every((k) => r.d.some((e) => e[0] === k)) && "case"]));
  };
  return (
    <section className="box turn lab" aria-label="Phone book lab">
      <div className="head"><span>Phone book lab</span>{count(won, DICT_GOALS)}</div>
      <div className="pad">
        <ul className="pk-entries" aria-label="The dictionary phones">{s.d.map(([k, v]) => <li key={k} className={k === key ? "on" : ""}><b>{quoted(k)}</b><span>{quoted(v)}</span></li>)}{!s.d.length && <li className="none">{"{}"}, an empty dictionary</li>}</ul>
        <div className="row pk-gap" role="group" aria-label="Choose a key"><span>Key:</span>{DICT_KEYS.map((k) => <button key={k} type="button" className="btn mono" aria-pressed={k === key} onClick={() => setKey(k)}>{quoted(k)}</button>)}</div>
        <div className="moves pk-lines" role="group" aria-label="Lines of the program">{DICT_OPS.map((op) => <button key={op} type="button" className="btn" disabled={s.stopped} onClick={() => run(op)}>{dictLine(op, key, value)}</button>)}</div>
        <p className="lab-says" aria-live="polite">{s.say}</p>
        <button type="button" className="btn quiet" onClick={() => setS(DICT_START)}>Start again</button>
        <Goals items={DICT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Counting: the student is counts.get(name, 0) ---------- */
export const TALLIES = [{ name: "Stations", items: ["Harbour", "Park", "Harbour", "Mill", "Harbour", "Park"] }, { name: "Letters", items: [..."banana"] }] as const;
/** The dictionary after n rounds, in the order in which the keys appeared. */
export function tally(items: readonly string[], n: number) {
  const m = new Map<string, number>();
  for (const x of items.slice(0, n)) m.set(x, (m.get(x) ?? 0) + 1);
  return [...m];
}

export function CountLabPy() {
  const [t, setT] = useState(0);
  const [n, setN] = useState(0);
  const [say, setSay] = useState("Round 1. Look at the dictionary: which number does get find?");
  const [done, setDone] = useState(new Set<number>());
  const { items } = TALLIES[t], now = items[n], counts = tally(items, n);
  const old = counts.find(([k]) => k === now)?.[1] ?? 0;
  const start = (i: number) => { setT(i); setN(0); setSay("Round 1. Look at the dictionary: which number does get find?"); };
  const answer = (a: number) => {
    if (a !== old) return setSay(old === 0 ? `Look for the key ${quoted(now)} in the dictionary. Is it there? And what does get give if it is not?` : `The key ${quoted(now)} is in the dictionary already. Which number stands next to it at this moment, before this round is counted?`);
    setN(n + 1);
    const over = n + 1 === items.length;
    if (over) setDone((d) => new Set(d).add(t));
    setSay(`Right. ${old} + 1 is ${old + 1}, ${old ? "and it replaces the old number" : "and a new entry is made"}. ${over ? "The list is finished. The program never needed to know the names before." : `Round ${n + 2}: the next name is ${quoted(items[n + 1])}.`}`);
  };
  return (
    <section className="box turn lab" aria-label="You are get">
      <div className="head"><span>You are get</span><small className="muted">{done.size} of {TALLIES.length} lists done</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a list">{TALLIES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === t} onClick={() => start(i)}>{x.name}</button>)}</div>
        <ol className="pk-queue" aria-label="The list">{items.map((x, i) => <li key={i} className={i === n ? "on" : i < n ? "done" : ""} aria-current={i === n || undefined}>{x}</li>)}</ol>
        <pre tabIndex={0} className="codeview"><code>{"  counts[name] = counts.get(name, 0) + 1"}</code></pre>
        <ul className="pk-entries" aria-label="The dictionary counts">{counts.map(([k, v]) => <li key={k}><b>{quoted(k)}</b><span>{v}</span></li>)}{!counts.length && <li className="none">{"{}"}, an empty dictionary</li>}</ul>
        <p className="lab-says" aria-live="polite">{say}</p>
        {n < items.length ? <div className="row" role="group" aria-label={`What does counts.get(${quoted(now)}, 0) give?`}><span className="mono">get({quoted(now)}, 0) gives</span>{[0, 1, 2, 3].map((a) => <button key={a} type="button" className="btn mono" onClick={() => answer(a)}>{a}</button>)}</div>
          : <button type="button" className="btn" onClick={() => start(t)}>Count it again</button>}
      </div>
    </section>
  );
}

/* ---------- Sets: who was here on which day? ---------- */
export const PEOPLE = ["Ana", "Ben", "Jo", "Mira", "Zoe"] as const;
export const SET_OPS = ["&", "|", "-"] as const;
export type SetOp = (typeof SET_OPS)[number];
/** The result in alphabetical order, like sorted(a op b). */
export const setResult = (a: readonly string[], b: readonly string[], op: SetOp) => PEOPLE.filter((p) => (op === "&" ? a.includes(p) && b.includes(p) : op === "|" ? a.includes(p) || b.includes(p) : a.includes(p) && !b.includes(p)));
export function setGoals(a: readonly string[], b: readonly string[], op: SetOp) {
  const r = setResult(a, b, op).join();
  return [op === "&" && !r && a.length > 0 && b.length > 0 && "apart", op === "-" && r === "Jo" && "jo", op === "|" && r === PEOPLE.join() && a.length < 5 && b.length < 5 && "all", op === "-" && !r && a.length > 0 && b.length > a.length && "inside"];
}
const SET_GOALS = [["apart", "Both days have customers, but monday & tuesday is empty."], ["jo", "Make monday - tuesday give only Jo."], ["all", "Get all five people with |, although no day has all five."], ["inside", "Make monday - tuesday empty, with more people on Tuesday than on Monday."]] as const;

export function SetLabPy() {
  const [s, setS] = useState({ monday: ["Ben", "Jo", "Mira"] as readonly string[], tuesday: ["Ana", "Jo"] as readonly string[], op: "&" as SetOp });
  const [won, setWon] = useState(new Set<string>());
  const change = (part: Partial<typeof s>) => { const x = { ...s, ...part }; setS(x); setWon((w) => plus(w, setGoals(x.monday, x.tuesday, x.op))); };
  const r = setResult(s.monday, s.tuesday, s.op);
  const day = (name: "monday" | "tuesday") => (
    <div className="row pk-gap" role="group" aria-label={`The set ${name}`}><b className="mono pk-day">{name}</b>{PEOPLE.map((p) => { const on = s[name].includes(p); return <button key={p} type="button" className="btn" aria-pressed={on} onClick={() => change({ [name]: on ? s[name].filter((x) => x !== p) : [...s[name], p] })}>{p}</button>; })}</div>
  );
  return (
    <section className="box turn lab" aria-label="Two days">
      <div className="head"><span>Two days</span>{count(won, SET_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose who came on which day. A marked name is in the set.</p>
        {day("monday")}{day("tuesday")}
        <div className="line pk-gap"><span>sorted(monday</span><select aria-label="Operator" value={s.op} onChange={(e) => change({ op: e.target.value as SetOp })}>{SET_OPS.map((o) => <option key={o}>{o}</option>)}</select><span>tuesday)</span></div>
        <div className="kept"><span>The result</span><pre tabIndex={0} className="out">{pyList(r)}</pre></div>
        <p className="lab-says" aria-live="polite">{s.op === "&" ? "Those who are in both sets." : s.op === "|" ? "Those who are in at least one of the sets. Who is in both appears only once." : "Those who are in monday, without those who are in tuesday."} {r.length === 0 ? "Nobody is left: the result is an empty set." : `That is ${r.length} of ${PEOPLE.length}.`}</p>
        <Goals items={SET_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Records: one question for every record ---------- */
export const RECORDS = [{ name: "Mira", station: "Harbour", minutes: 42 }, { name: "Jo", station: "Park", minutes: 8 }, { name: "Ana", station: "Harbour", minutes: 65 }, { name: "Ben", station: "Mill", minutes: 30 }, { name: "Mira", station: "Park", minutes: 13 }, { name: "Jo", station: "Harbour", minutes: 30 }] as const;
export const SIGNS = [">", ">=", "<"] as const;
export const LIMITS = [0, 10, 30, 60] as const;
export const STATIONS = ["any", "Harbour", "Park", "Mill"] as const;
export interface Question { sign: (typeof SIGNS)[number]; limit: number; station: string }
export const passes = (q: Question) => RECORDS.map((t) => (q.sign === ">" ? t.minutes > q.limit : q.sign === ">=" ? t.minutes >= q.limit : t.minutes < q.limit) && (q.station === "any" || t.station === q.station));
export const minutesOf = (yes: readonly boolean[]) => RECORDS.reduce((sum, t, i) => sum + (yes[i] ? t.minutes : 0), 0);
const FILTER_GOALS = [["one", "Find exactly one trip."], ["none", "Ask a question that no trip passes."], ["all", "Let all six trips pass."], ["137", "Find trips that take 137 minutes together."], ["edge", "Change only the sign, so that the trips of exactly 30 minutes come in."]] as const;

export function FilterLabPy() {
  const [q, setQ] = useState<Question>({ sign: ">", limit: 30, station: "any" });
  const [won, setWon] = useState(new Set<string>());
  const yes = passes(q), n = yes.filter(Boolean).length;
  const change = (part: Partial<Question>) => {
    const next = { ...q, ...part }, y = passes(next), k = y.filter(Boolean).length;
    setQ(next);
    setWon((w) => plus(w, [k === 1 && "one", k === 0 && "none", k === RECORDS.length && "all", minutesOf(y) === 137 && "137", next.limit === 30 && q.sign === ">" && next.sign === ">=" && k > n && "edge"]));
  };
  return (
    <section className="box turn lab" aria-label="Ask the records">
      <div className="head"><span>Ask the records</span>{count(won, FILTER_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>if trip[&quot;minutes&quot;]</span><select aria-label="Sign" value={q.sign} onChange={(e) => change({ sign: e.target.value as Question["sign"] })}>{SIGNS.map((x) => <option key={x}>{x}</option>)}</select><select aria-label="Minutes" value={q.limit} onChange={(e) => change({ limit: Number(e.target.value) })}>{LIMITS.map((x) => <option key={x}>{x}</option>)}</select>{q.station === "any" && <span>:</span>}</div>
        <div className="line pk-gap">{q.station !== "any" && <span>and trip[&quot;station&quot;] ==</span>}<select className="word pk-station" aria-label="Station" value={q.station} onChange={(e) => change({ station: e.target.value })}>{STATIONS.map((x) => <option key={x} value={x}>{x === "any" ? "any station" : quoted(x)}</option>)}</select>{q.station !== "any" && <span>:</span>}</div>
        <div className="table pk-gap"><table className="pk-records">
          <thead><tr><th scope="col">name</th><th scope="col">station</th><th scope="col">minutes</th><th scope="col">found?</th></tr></thead>
          <tbody>{RECORDS.map((t, i) => <tr key={i} className={yes[i] ? "on" : ""}><td>{t.name}</td><td>{t.station}</td><td>{t.minutes}</td><td>{yes[i] ? "yes" : "no"}</td></tr>)}</tbody>
        </table></div>
        <p className="lab-says" aria-live="polite">The question was asked six times, once for each record. {n === 0 ? "No record passed, so the new list is empty." : `${n} ${n === 1 ? "record" : "records"} passed, with ${minutesOf(yes)} minutes together.`}</p>
        <Goals items={FILTER_GOALS} won={won} />
      </div>
    </section>
  );
}
