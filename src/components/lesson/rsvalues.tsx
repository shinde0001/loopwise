"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust Beginner modules 1 to 4 (programs, values, talking, calculating).
   The rules are exported, so they can be tested against the real compiler in tests/unit/rsvalues.test.ts. */

const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;
type G = readonly (readonly [string, string])[];
const show = (s: string) => s.replace(/ /g, "\u00b7");

/* ---------- What a program is: the crew follows the board ---------- */
export const CREW_STEPS_RS = ["Ferry arrives", "Open the gate", "Passengers board", "Close the gate"] as const;
export const crewProgramRs = (order: readonly string[]) => `fn main() {\n${order.map((s) => `    println!("${s}");`).join("\n")}\n}\n`;
/** What the crew lives through, step by step. The first problem is the one that the lab reports. */
export function crewRs(order: readonly string[]): { safe: boolean; say: string } {
  const at = (s: string) => order.indexOf(s);
  if (at("Open the gate") < at("Ferry arrives")) return { safe: false, say: "The gate opens to the open water. The ferry is still out on the lake." };
  if (at("Passengers board") < at("Open the gate")) return { safe: false, say: "The passengers walk towards a closed gate, and wait in front of it." };
  if (at("Close the gate") < at("Passengers board")) return { safe: false, say: "The gate closes, and then the passengers are told to board. Nobody gets on." };
  return { safe: true, say: "The ferry arrives, the gate opens, everybody boards, the gate closes. A good crossing." };
}
const CREW_GOALS: G = [["safe", "Find the one safe order."], ["wrong", "Run an order that the crew cannot follow safely."]];

export function OrderLabRs() {
  const [order, setOrder] = useState<string[]>(["Open the gate", "Ferry arrives", "Passengers board", "Close the gate"]);
  const [ran, setRan] = useState(false);
  const [won, setWon] = useState<Set<string>>(new Set());
  const r = crewRs(order);
  const up = (i: number) => { if (i === 0) return; const n = [...order]; [n[i - 1], n[i]] = [n[i], n[i - 1]]; setOrder(n); setRan(false); };
  const run = () => { setRan(true); setWon(new Set([...won, r.safe ? "safe" : "wrong"])); };
  return (
    <section className="box turn lab" aria-label="The crew follows the board">
      <div className="head"><span>The crew follows the board</span>{count(won, CREW_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Move an order up, then run the program. The crew does exactly what the board says.</p>
        <ol>{order.map((s, i) => <li key={s}>{s} {i > 0 && <button type="button" className="btn" onClick={() => up(i)} aria-label={`Move ${s} up`}>Up</button>}</li>)}</ol>
        <CodeView code={crewProgramRs(order)} language="rust" label="The program" />
        <div className="row"><button type="button" className="btn" onClick={run}>Run</button></div>
        <div aria-live="polite">{ran && <div className={`result${r.safe ? " good" : ""}`}>
          <b>{r.safe ? "The crossing works." : "Rust built it. The crew followed it."}</b>
          <pre tabIndex={0} className="out" style={wrap}>{order.join("\n")}</pre>
          <p>{r.say}</p>
        </div>}</div>
        <Goals items={CREW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- From text to running program: where does the mistake live? ---------- */
export type StageRs = "refused" | "stops" | "wrong" | "right";
export const STAGES_RS: readonly { id: string; name: string; code: string; stage: StageRs; board: string; why: string }[] = [
  { id: "semi", name: "Board A", code: 'fn main() {\n    println!("Ferry 1: ready")\n    println!("Ferry 2: ready");\n}\n', stage: "refused", board: "",
    why: "Line 2 has no ;. The compiler refuses the whole text, so no program is built, and not even line 2 appears." },
  { id: "panic", name: "Board B", code: 'fn main() {\n    println!("Ferry 1: ready");\n    panic!("Ferry 2 has no captain");\n}\n', stage: "stops", board: "Ferry 1: ready\n",
    why: "The program is built and starts. The first line appears. Then panic! stops the run, on purpose." },
  { id: "sum", name: "Board C", code: 'fn main() {\n    println!("Passengers on two ferries: {}", 48 - 35);\n}\n', stage: "wrong", board: "Passengers on two ferries: 13\n",
    why: "Built, run to the end, no message. But two ferries with 48 and 35 passengers carry 83. The text says minus, and only a person can see that it is wrong." },
  { id: "good", name: "Board D", code: 'fn main() {\n    println!("Ferry 1: ready");\n    println!("Seats: {}", 2 * 60);\n}\n', stage: "right", board: "Ferry 1: ready\nSeats: 120\n",
    why: "Built, run to the end, and the board is what it should be." },
  { id: "bang", name: "Board E", code: 'fn main() {\n    println!("Gate: open");\n    println("Ferry: boarding");\n}\n', stage: "refused", board: "",
    why: "println without ! is not known. Refused before anything runs, so the first line does not appear either." },
  { id: "late", name: "Board F", code: 'fn main() {\n    println!("Engine: on");\n    println!("Lights: on");\n    panic!("The radio does not answer");\n}\n', stage: "stops", board: "Engine: on\nLights: on\n",
    why: "Two lines run, then the panic stops the program. What was done before the stop stays on the board." },
];
const STAGE_SAY: Record<StageRs, string> = { refused: "The compiler refuses it", stops: "It stops while running", wrong: "It runs, the board is wrong", right: "It runs, the board is right" };
const STAGE_GOALS: G = [["all", "Try all six boards."], ["four", "Predict four boards right at the first try."]];

export function StagesLabRs() {
  const [id, setId] = useState(STAGES_RS[0].id);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const s = STAGES_RS.find((x) => x.id === id)!;
  const tried = id in first;
  const won = new Set<string>();
  if (STAGES_RS.every((x) => x.id in first)) won.add("all");
  if (Object.values(first).filter(Boolean).length >= 4) won.add("four");
  return (
    <section className="box turn lab" aria-label="Where does the mistake live">
      <div className="head"><span>Where does the mistake live?</span>{count(won, STAGE_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Choose a board">{STAGES_RS.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}{x.id in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={s.code} language="rust" label={s.name} />
        {!tried && <div className="row" role="group" aria-label="Your prediction">{(Object.keys(STAGE_SAY) as StageRs[]).map((k) => <button key={k} type="button" className="btn" onClick={() => setFirst({ ...first, [id]: k === s.stage })}>{STAGE_SAY[k]}</button>)}</div>}
        <div aria-live="polite">{tried && <div className={`result${first[id] ? " good" : ""}`}>
          <b>{first[id] ? "You predicted it." : `It is this: ${STAGE_SAY[s.stage].toLowerCase()}.`}</b>
          <p>{s.board ? "The board shows:" : "The board stays empty."}</p>
          {s.board && <pre tabIndex={0} className="out" style={wrap}>{s.board}</pre>}
          <p>{s.why}</p>
        </div>}</div>
        <Goals items={STAGE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Reading errors: the parts of a message ---------- */
type Part = "head" | "place" | "code" | "marks" | "note" | "help" | "gap";
export const PART_SAY_RS: Record<Exclude<Part, "gap">, [string, string]> = {
  head: ["Kind and headline", "error or warning, the code in brackets if there is one, and what is wrong in one sentence. Read this first."],
  place: ["Place", "The arrow names the file, the line and the column. Go to that line."],
  code: ["Copied line", "Your line, copied, with its number left of the bar."],
  marks: ["Marks and label", "The ^ point at the exact part, and the short label says what is wrong there. A - marks a second place that belongs to the story."],
  note: ["Note", "Background: why the compiler thinks this is a mistake."],
  help: ["Help", "A suggestion. A + marks what you could add. Read it, then decide."],
};
export const MESSAGES_RS: readonly { id: string; name: string; code: string; line: number; headline: string; lines: readonly [string, Part][] }[] = [
  { id: "name", name: "A word without quotes", line: 3, headline: "cannot find value `seats` in this scope",
    code: 'fn main() {\n    println!("Ferry 1 is ready");\n    println!("Seats: {}", seats);\n}\n',
    lines: [["error[E0425]: cannot find value `seats` in this scope", "head"], [" --> main.rs:3:27", "place"], ["  |", "gap"], ['3 |     println!("Seats: {}", seats);', "code"], ["  |                           ^^^^^ not found in this scope", "marks"]] },
  { id: "semi", name: "A missing ;", line: 2, headline: "expected `;`, found `println`",
    code: 'fn main() {\n    println!("Wind: calm")\n    println!("Ferry: on time");\n}\n',
    lines: [["error: expected `;`, found `println`", "head"], [" --> main.rs:2:27", "place"], ["  |", "gap"], ['2 |     println!("Wind: calm")', "code"], ["  |                           ^ help: add `;` here", "marks"], ['3 |     println!("Ferry: on time");', "code"], ["  |     ------- unexpected token", "marks"]] },
  { id: "bang", name: "A missing !", line: 3, headline: "cannot find function `println` in this scope",
    code: 'fn main() {\n    println!("Open");\n    println("Welcome on board");\n}\n',
    lines: [["error[E0423]: cannot find function `println` in this scope", "head"], [" --> main.rs:3:5", "place"], ["  |", "gap"], ['3 |     println("Welcome on board");', "code"], ["  |     ^^^^^^^ not found in this scope", "marks"], ["  |", "gap"], ["  = note: a macro named `println` exists in another namespace", "note"], ["help: use `!` to invoke the macro", "help"], ["  |", "help"], ['3 |     println!("Welcome on board");', "help"], ["  |            +", "help"]] },
];
const ERR_GOALS: G = [["parts", "Look at all six kinds of parts."], ["three", "Open all three messages."]];

export function ErrorLabRs() {
  const [id, setId] = useState(MESSAGES_RS[0].id);
  const [part, setPart] = useState<Exclude<Part, "gap">>("head");
  const [seen, setSeen] = useState<Set<string>>(new Set(["head", `m:${MESSAGES_RS[0].id}`]));
  const m = MESSAGES_RS.find((x) => x.id === id)!;
  const has = new Set(m.lines.map(([, p]) => p));
  const won = new Set<string>();
  if (Object.keys(PART_SAY_RS).every((p) => seen.has(p))) won.add("parts");
  if (MESSAGES_RS.every((x) => seen.has(`m:${x.id}`))) won.add("three");
  const pick = (p: Exclude<Part, "gap">) => { setPart(p); setSeen(new Set([...seen, p])); };
  return (
    <section className="box turn lab" aria-label="Read a compiler message">
      <div className="head"><span>Read a compiler message</span>{count(won, ERR_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Choose a message">{MESSAGES_RS.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => { setId(x.id); setPart("head"); setSeen(new Set([...seen, `m:${x.id}`])); }}>{x.name}</button>)}</div>
        <div className="row" role="group" aria-label="Choose a part">{(Object.keys(PART_SAY_RS) as Exclude<Part, "gap">[]).filter((p) => has.has(p)).map((p) => <button key={p} type="button" className="btn" aria-pressed={p === part} onClick={() => pick(p)}>{PART_SAY_RS[p][0]}</button>)}</div>
        <pre tabIndex={0} className="out" style={{ whiteSpace: "pre", overflowX: "auto" }} aria-label="The message">{m.lines.map(([t, p], i) => <span key={i} style={p === part ? { background: "var(--good-wash)", color: "var(--ink)", fontWeight: 700 } : { opacity: 0.6 }}>{t}{"\n"}</span>)}</pre>
        <p className="lab-says" aria-live="polite"><b>{PART_SAY_RS[part][0]}:</b> {PART_SAY_RS[part][1]}</p>
        <Goals items={ERR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Variables and shadowing: step through ---------- */
type Row = { name: string; value: string; type: string; hidden?: boolean };
export type WalkRs = { name: string; code: string; refused?: string; steps: readonly { line: number; rows: readonly Row[]; board: string; say: string }[] };
export const NAMES_RS: readonly WalkRs[] = [
  { name: "Free seats", code: 'fn main() {\n    let seats = 120;\n    let passengers = 87;\n    let free = seats - passengers;\n    println!("Free: {}", free);\n    println!("Seats: {seats}");\n}\n', steps: [
    { line: 2, rows: [{ name: "seats", value: "120", type: "i32" }], board: "", say: "A new name, seats, for the value 120." },
    { line: 3, rows: [{ name: "seats", value: "120", type: "i32" }, { name: "passengers", value: "87", type: "i32" }], board: "", say: "A second name. Each name has its own value." },
    { line: 4, rows: [{ name: "seats", value: "120", type: "i32" }, { name: "passengers", value: "87", type: "i32" }, { name: "free", value: "33", type: "i32" }], board: "", say: "Rust looks up 120 and 87, calculates 33, and gives it the name free." },
    { line: 5, rows: [{ name: "seats", value: "120", type: "i32" }, { name: "passengers", value: "87", type: "i32" }, { name: "free", value: "33", type: "i32" }], board: "Free: 33\n", say: "The gap gets the value of free." },
    { line: 6, rows: [{ name: "seats", value: "120", type: "i32" }, { name: "passengers", value: "87", type: "i32" }, { name: "free", value: "33", type: "i32" }], board: "Free: 33\nSeats: 120\n", say: "The name inside the brackets is looked up the same way." },
  ] },
  { name: "A port and its cars", code: 'fn main() {\n    let port = "Ash Bay";\n    let cars = 14;\n    println!("{port}: {cars} cars");\n}\n', steps: [
    { line: 2, rows: [{ name: "port", value: '"Ash Bay"', type: "&str" }], board: "", say: "A name can stand for a text too." },
    { line: 3, rows: [{ name: "port", value: '"Ash Bay"', type: "&str" }, { name: "cars", value: "14", type: "i32" }], board: "", say: "A whole number." },
    { line: 4, rows: [{ name: "port", value: '"Ash Bay"', type: "&str" }, { name: "cars", value: "14", type: "i32" }], board: "Ash Bay: 14 cars\n", say: "Both names are looked up and put into the text." },
  ] },
  { name: "Asked too early", code: 'fn main() {\n    println!("Free: {}", free);\n    let free = 33;\n}\n', refused: "cannot find value `free` in this scope", steps: [] },
];
export const SHADOW_RS: readonly WalkRs[] = [
  { name: "A fare, three times", code: 'fn main() {\n    let fare = 480;\n    let fare = fare * 2;\n    println!("{}", fare);\n    let fare = fare - 60;\n    println!("{}", fare);\n}\n', steps: [
    { line: 2, rows: [{ name: "fare", value: "480", type: "i32" }], board: "", say: "The first fare." },
    { line: 3, rows: [{ name: "fare", value: "480", type: "i32", hidden: true }, { name: "fare", value: "960", type: "i32" }], board: "", say: "A new variable, calculated from the old one. The old one is still there, but its name now means the new one." },
    { line: 4, rows: [{ name: "fare", value: "480", type: "i32", hidden: true }, { name: "fare", value: "960", type: "i32" }], board: "960\n", say: "The name means the newest variable: 960." },
    { line: 5, rows: [{ name: "fare", value: "480", type: "i32", hidden: true }, { name: "fare", value: "960", type: "i32", hidden: true }, { name: "fare", value: "900", type: "i32" }], board: "960\n", say: "Another shadow: 960 minus 60." },
    { line: 6, rows: [{ name: "fare", value: "480", type: "i32", hidden: true }, { name: "fare", value: "960", type: "i32", hidden: true }, { name: "fare", value: "900", type: "i32" }], board: "960\n900\n", say: "Shows 900." },
  ] },
  { name: "A text in capitals", code: 'fn main() {\n    let port = "Ash Bay";\n    let port = port.to_uppercase();\n    println!("{}", port);\n}\n', steps: [
    { line: 2, rows: [{ name: "port", value: '"Ash Bay"', type: "&str" }], board: "", say: "A fixed text." },
    { line: 3, rows: [{ name: "port", value: '"Ash Bay"', type: "&str", hidden: true }, { name: "port", value: '"ASH BAY"', type: "String" }], board: "", say: "A new variable with a new type, String. With mut, a new type would not be possible." },
    { line: 4, rows: [{ name: "port", value: '"Ash Bay"', type: "&str", hidden: true }, { name: "port", value: '"ASH BAY"', type: "String" }], board: "ASH BAY\n", say: "The name means the String." },
  ] },
];
const WALK_GOALS: G = [["end", "Step through a program to its end."], ["all", "Open every program."]];

function Walk({ title, list }: { title: string; list: readonly WalkRs[] }) {
  const [p, setP] = useState(0);
  const [at, setAt] = useState(-1);
  const [won, setWon] = useState<Set<string>>(new Set(["p0"]));
  const w = list[p], s = at >= 0 ? w.steps[at] : undefined;
  const goals = new Set<string>([...won].filter((x) => !x.startsWith("p")));
  if (list.every((_, i) => won.has(`p${i}`))) goals.add("all");
  const next = () => { const n = at + 1; setAt(n); if (n === w.steps.length - 1) setWon(new Set([...won, "end"])); };
  return (
    <section className="box turn lab" aria-label={title}>
      <div className="head"><span>{title}</span>{count(goals, WALK_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Choose a program">{list.map((x, i) => <button key={x.name} type="button" className="btn" aria-pressed={i === p} onClick={() => { setP(i); setAt(-1); setWon(new Set([...won, `p${i}`])); }}>{x.name}</button>)}</div>
        <CodeView code={w.code} language="rust" active={s?.line} label={w.name} />
        {w.refused ? <div className="result" aria-live="polite"><b>Nothing runs.</b><p>The compiler reads from top to bottom before anything runs. In line 2, the name free does not exist yet. It says:</p><pre tabIndex={0} className="out" style={wrap}>error: {w.refused}</pre></div> : <>
          <div className="row"><button type="button" className="btn" onClick={next} disabled={at >= w.steps.length - 1}>Next line</button><button type="button" className="btn" onClick={() => setAt(-1)}>Start again</button></div>
          <div aria-live="polite">
            <p className="lab-says">{s ? s.say : "Press Next line. The program runs one line at a time."}</p>
            <table><caption className="sr">Names that exist now</caption><thead><tr><th scope="col">Name</th><th scope="col">Value</th><th scope="col">Type</th></tr></thead>
              <tbody>{(s?.rows ?? []).map((r, i) => <tr key={i} style={r.hidden ? { opacity: 0.5, textDecoration: "line-through" } : undefined}><td>{r.name}{r.hidden && <span className="sr"> (hidden)</span>}</td><td>{r.value}</td><td>{r.type}</td></tr>)}</tbody></table>
            <p>The board:</p><pre tabIndex={0} className="out" style={wrap}>{s?.board || " "}</pre>
          </div></>}
        <Goals items={WALK_GOALS} won={goals} />
      </div>
    </section>
  );
}
export const NamesLabRs = () => <Walk title="Which names exist now?" list={NAMES_RS} />;
export const ShadowLabRs = () => <Walk title="New variable, old name" list={SHADOW_RS} />;

/* ---------- mut: four cases ---------- */
export const mutCodeRs = (mut: boolean, change: boolean) => `fn main() {\n    let ${mut ? "mut " : ""}cars = 14;\n    println!("{}", cars);\n${change ? "    cars += 3;\n    println!(\"{}\", cars);\n" : ""}}\n`;
export function mutResultRs(mut: boolean, change: boolean): { kind: "runs" | "warns" | "refused"; says: string; board: string } {
  if (change && !mut) return { kind: "refused", says: "error[E0384]: cannot assign twice to immutable variable `cars`", board: "" };
  if (mut && !change) return { kind: "warns", says: "warning: variable does not need to be mutable", board: "14\n" };
  return { kind: "runs", says: "", board: change ? "14\n17\n" : "14\n" };
}
const MUT_GOALS: G = [["four", "Try all four cases."], ["sure", "Predict three cases right at the first try."]];
const MUT_KINDS = { runs: "It runs, no message", warns: "It runs, with a warning", refused: "The compiler refuses" } as const;

export function MutLabRs() {
  const [mut, setMut] = useState(false);
  const [change, setChange] = useState(true);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const key = `${mut}-${change}`, r = mutResultRs(mut, change), tried = key in first;
  const won = new Set<string>();
  if (Object.keys(first).length === 4) won.add("four");
  if (Object.values(first).filter(Boolean).length >= 3) won.add("sure");
  return (
    <section className="box turn lab" aria-label="mut or not">
      <div className="head"><span>mut, or not?</span>{count(won, MUT_GOALS)}</div>
      <div className="pad">
        <div className="row"><button type="button" className="btn" aria-pressed={mut} onClick={() => setMut(!mut)}>Write mut</button><button type="button" className="btn" aria-pressed={change} onClick={() => setChange(!change)}>Change the value</button></div>
        <CodeView code={mutCodeRs(mut, change)} language="rust" label="The program" />
        {!tried && <div className="row" role="group" aria-label="Your prediction">{(Object.keys(MUT_KINDS) as (keyof typeof MUT_KINDS)[]).map((k) => <button key={k} type="button" className="btn" onClick={() => setFirst({ ...first, [key]: k === r.kind })}>{MUT_KINDS[k]}</button>)}</div>}
        <div aria-live="polite">{tried && <div className={`result${first[key] ? " good" : ""}`}>
          <b>{first[key] ? "You predicted it." : `${MUT_KINDS[r.kind]}.`}</b>
          {r.says && <pre tabIndex={0} className="out" style={wrap}>{r.says}</pre>}
          {r.board && <><p>The board:</p><pre tabIndex={0} className="out" style={wrap}>{r.board}</pre></>}
          <p>{r.kind === "refused" ? "A change without mut is refused: the let promised that cars stays 14." : r.kind === "warns" ? "mut promises a change, and none comes. The program runs, but the promise is false." : change ? "mut, and a change: promise kept." : "No mut, no change: the value stays 14, as the let says."}</p>
        </div>}</div>
        <Goals items={MUT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Numbers: which values mix? ---------- */
export const MIX_VALUES_RS = [
  { id: "a", code: "a", let: "let a: i32 = 7;", kind: "i32", v: 7 },
  { id: "c", code: "c", let: "let c: u32 = 4;", kind: "u32", v: 4 },
  { id: "b", code: "b", let: "let b: f64 = 2.5;", kind: "f64", v: 2.5 },
  { id: "2", code: "2", let: "", kind: "{integer}", v: 2 },
  { id: "2.0", code: "2.0", let: "", kind: "{float}", v: 2 },
] as const;
type MixV = (typeof MIX_VALUES_RS)[number];
export const mixCodeRs = (l: MixV, r: MixV, op: "+" | "*") => `fn main() {\n${[...new Set([l.let, r.let].filter(Boolean))].map((x) => `    ${x}\n`).join("")}    println!("{}", ${l.code} ${op} ${r.code});\n}\n`;
export function mixRs(l: MixV, r: MixV, op: "+" | "*"): { ok: boolean; out: string } {
  const lit = (k: string) => k.startsWith("{");
  const int = (k: string) => k === "i32" || k === "u32" || k === "{integer}";
  const fits = l.kind === r.kind || (lit(l.kind) && lit(r.kind) ? false : lit(l.kind) ? (l.kind === "{integer}" ? int(r.kind) : r.kind === "f64") : lit(r.kind) ? (r.kind === "{integer}" ? int(l.kind) : l.kind === "f64") : false);
  const verb = op === "+" ? "add" : "multiply", word = op === "+" ? "to" : "by";
  if (!fits) {
    const name = (k: string) => (k === "{integer}" ? "an integer" : k === "{float}" ? "a float" : `\`${k}\``);
    if (int(l.kind) && int(r.kind) && !lit(l.kind) && !lit(r.kind)) return { ok: false, out: "mismatched types" };
    if (lit(l.kind) && lit(r.kind)) return { ok: false, out: op === "+" ? `cannot add ${name(r.kind)} to ${name(l.kind)}` : `cannot multiply \`${l.kind}\` by \`${r.kind}\`` };
    return { ok: false, out: op === "+" ? `cannot ${verb} \`${r.kind}\` ${word} \`${l.kind}\`` : `cannot ${verb} \`${l.kind}\` ${word} \`${r.kind}\`` };
  }
  const n = op === "+" ? l.v + r.v : l.v * r.v;
  return { ok: true, out: String(n) };
}
const MIX_GOALS: G = [["refused", "Find a pair that the compiler refuses."], ["float", "Find a pair that gives a decimal."], ["lit", "Find a pair with a literal 2 that works."]];

export function MixLabRs() {
  const [l, setL] = useState(0);
  const [r, setR] = useState(2);
  const [op, setOp] = useState<"+" | "*">("*");
  const [won, setWon] = useState<Set<string>>(new Set());
  const [ran, setRan] = useState(false);
  const L = MIX_VALUES_RS[l], R = MIX_VALUES_RS[r], res = mixRs(L, R, op);
  const run = () => { setRan(true); const w = new Set(won); if (!res.ok) w.add("refused"); else if (L.kind === "f64" || R.kind === "f64" || L.kind === "{float}" || R.kind === "{float}") w.add("float"); if (res.ok && (L.id === "2" || R.id === "2")) w.add("lit"); setWon(w); };
  const pick = (label: string, at: number, set: (n: number) => void) => <div className="row" role="group" aria-label={label}><span>{label}:</span>{MIX_VALUES_RS.map((v, i) => <button key={v.id} type="button" className="btn" aria-pressed={i === at} onClick={() => { set(i); setRan(false); }}>{v.code}{v.let ? ` (${v.kind})` : ""}</button>)}</div>;
  return (
    <section className="box turn lab" aria-label="Which numbers mix">
      <div className="head"><span>Which numbers mix?</span>{count(won, MIX_GOALS)}</div>
      <div className="pad">
        {pick("Left", l, setL)}
        <div className="row" role="group" aria-label="Operation"><span>Sign:</span>{(["+", "*"] as const).map((o) => <button key={o} type="button" className="btn" aria-pressed={o === op} onClick={() => { setOp(o); setRan(false); }}>{o}</button>)}</div>
        {pick("Right", r, setR)}
        <CodeView code={mixCodeRs(L, R, op)} language="rust" label="The program" />
        <div className="row"><button type="button" className="btn" onClick={run}>Build and run</button></div>
        <div aria-live="polite">{ran ? <div className={`result${res.ok ? " good" : ""}`}>
          <b>{res.ok ? `The board shows ${res.out}` : "The compiler refuses"}</b>
          {!res.ok && <pre tabIndex={0} className="out" style={wrap}>{`error: ${res.out}`}</pre>}
          <p>{res.ok ? (L.let && R.let ? "Both sides have the same type." : "A number without a type written fits the type on the other side, if it is the same kind: whole or decimal.") : "Two different types. Rust does not change one into the other by itself."}</p>
        </div> : null}</div>
        <Goals items={MIX_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Text: a String grows ---------- */
export const ROUTE_PORTS_RS = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"] as const;
export function routeRs(ports: readonly string[]) {
  const text = ports.join(" -> ");
  const lines = ports.length ? [`let ${ports.length > 1 ? "mut " : ""}route = String::from("${ports[0]}");`, ...ports.slice(1).map((p) => `route.push_str(" -> ${p}");`)] : ["let route = String::new();"];
  return { text, len: text.length, code: `fn main() {\n${lines.map((x) => `    ${x}\n`).join("")}    println!("{}", route);\n    println!("{}", route.len());\n}\n` };
}
const ROUTE_GOALS: G = [["three", "Build a route with three ports."], ["all", "Build a route with all five ports."]];

export function RouteLabRs() {
  const [ports, setPorts] = useState<string[]>(["North Pier"]);
  const r = routeRs(ports);
  const won = new Set<string>();
  if (ports.length >= 3) won.add("three");
  if (ports.length === 5) won.add("all");
  return (
    <section className="box turn lab" aria-label="A route that grows">
      <div className="head"><span>A route that grows</span>{count(won, ROUTE_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Add a port">{ROUTE_PORTS_RS.map((p) => <button key={p} type="button" className="btn" disabled={ports.includes(p)} onClick={() => setPorts([...ports, p])}>Add {p}</button>)}<button type="button" className="btn" onClick={() => setPorts([])}>Start empty</button></div>
        <CodeView code={r.code} language="rust" label="The code that builds it" />
        <div aria-live="polite"><p>The board:</p><pre tabIndex={0} className="out" style={wrap}>{`${r.text}\n${r.len}`}</pre>
          <p className="lab-says">The String holds {r.len} signs. Each push_str adds the arrow with its two spaces, 4 signs, and the name of the port.</p></div>
        <Goals items={ROUTE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- char: questions to one character ---------- */
export const TEST_CHARS_RS = ["b", "B", "7", " ", "-", "é", "Ø"] as const;
export function charTestRs(c: string) {
  return {
    is_alphabetic: /\p{Alphabetic}/u.test(c),
    is_ascii_digit: /^[0-9]$/.test(c),
    is_uppercase: /\p{Uppercase}/u.test(c),
    is_whitespace: /^\s$/u.test(c),
    to_ascii_uppercase: /^[a-z]$/.test(c) ? c.toUpperCase() : c,
  };
}
const CHAR_GOALS: G = [["digit", "Find a char that is a digit."], ["other", "Find a letter that to_ascii_uppercase leaves as it is."]];

export function CharTestLabRs() {
  const [c, setC] = useState<string>("b");
  const [won, setWon] = useState<Set<string>>(new Set());
  const t = charTestRs(c);
  const pick = (x: string) => { setC(x); const r = charTestRs(x), w = new Set(won); if (r.is_ascii_digit) w.add("digit"); if (r.is_alphabetic && !/^[a-zA-Z]$/.test(x)) w.add("other"); setWon(w); };
  return (
    <section className="box turn lab" aria-label="Ask a char">
      <div className="head"><span>Ask a char</span>{count(won, CHAR_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Choose a char">{TEST_CHARS_RS.map((x) => <button key={x} type="button" className="btn" aria-pressed={x === c} onClick={() => pick(x)}>{x === " " ? "space" : `'${x}'`}</button>)}</div>
        <table aria-live="polite"><caption className="sr">Answers for the chosen char</caption><thead><tr><th scope="col">Method</th><th scope="col">Answer</th></tr></thead>
          <tbody>{Object.entries(t).map(([k, v]) => <tr key={k}><td><code>{`'${c === " " ? " " : c}'.${k}()`}</code></td><td>{typeof v === "boolean" ? String(v) : `'${v}'`}</td></tr>)}</tbody></table>
        <p className="lab-says">The methods with ascii in their name know only the plain English letters and the digits 0 to 9. The others know the letters of every language.</p>
        <Goals items={CHAR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- println! in detail: formats ---------- */
export const FORMAT_SPECS_RS = ["{}", "{:>6}", "{:<6}", "{:^6}", "{:06}", "{:.2}", "{:8.2}", "{:?}"] as const;
export const FORMAT_VALUES_RS = [{ code: "42", kind: "int", v: 42 }, { code: "3.14159", kind: "float", v: 3.14159 }, { code: "\"Ash\"", kind: "text", v: "Ash" }, { code: "-7", kind: "int", v: -7 }] as const;
type FV = (typeof FORMAT_VALUES_RS)[number];
/** What println!(spec, value) shows. Only for the specs and values above. */
export function formatRs(spec: string, x: FV): string {
  const m = spec.match(/^\{(:(?<align>[<>^])?(?<zero>0)?(?<width>\d+)?(?:\.(?<prec>\d+))?(?<debug>\?)?)?\}$/)!;
  const g = m.groups ?? {};
  let s: string;
  if (x.kind === "text") s = g.debug ? `"${x.v}"` : g.prec !== undefined ? String(x.v).slice(0, Number(g.prec)) : String(x.v);
  else if (x.kind === "float") s = g.prec !== undefined ? (x.v as number).toFixed(Number(g.prec)) : String(x.v);
  else s = String(x.v);
  const w = Number(g.width ?? 0);
  if (s.length >= w) return s;
  if (g.zero && x.kind !== "text") { const neg = s.startsWith("-"); return (neg ? "-" : "") + "0".repeat(w - s.length) + (neg ? s.slice(1) : s); }
  const align = g.align ?? (x.kind === "text" ? "<" : ">"), pad = w - s.length;
  return align === "<" ? s + " ".repeat(pad) : align === ">" ? " ".repeat(pad) + s : " ".repeat(Math.floor(pad / 2)) + s + " ".repeat(pad - Math.floor(pad / 2));
}
const FORMAT_GOALS: G = [["width", "Make a value take six places."], ["prec", "Cut a decimal to two digits."], ["text", "Try every format with the text."]];

export function FormatLabRs() {
  const [spec, setSpec] = useState<string>("{:>6}");
  const [vi, setVi] = useState(0);
  const [won, setWon] = useState<Set<string>>(new Set());
  const x = FORMAT_VALUES_RS[vi], out = formatRs(spec, x);
  const note = (s: string, i: number) => { const w = new Set(won); if (/6/.test(s)) w.add("width"); if (/\.2/.test(s) && FORMAT_VALUES_RS[i].kind === "float") w.add("prec"); if (FORMAT_VALUES_RS[i].kind === "text") w.add(`t${s}`); if (FORMAT_SPECS_RS.every((f) => w.has(`t${f}`))) w.add("text"); setWon(w); };
  const shown = new Set([...won].filter((g) => !g.startsWith("t")));
  return (
    <section className="box turn lab" aria-label="Try a format">
      <div className="head"><span>Try a format</span>{count(shown, FORMAT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Choose the gap">{FORMAT_SPECS_RS.map((s) => <button key={s} type="button" className="btn" aria-pressed={s === spec} onClick={() => { setSpec(s); note(s, vi); }}><code>{s}</code></button>)}</div>
        <div className="row" role="group" aria-label="Choose the value">{FORMAT_VALUES_RS.map((v, i) => <button key={v.code} type="button" className="btn" aria-pressed={i === vi} onClick={() => { setVi(i); note(spec, i); }}><code>{v.code}</code></button>)}</div>
        <CodeView code={`println!("[${spec}]", ${x.code});`} language="rust" numbers={false} label="The statement" />
        <div aria-live="polite"><p>The board, with each space shown as a dot:</p><pre tabIndex={0} className="out" style={wrap}>{`[${show(out)}]`}</pre></div>
        <Goals items={FORMAT_GOALS} won={shown} />
      </div>
    </section>
  );
}

/* ---------- Reading a line: what read_line stores ---------- */
export function lineRs(typed: string) {
  const stored = `${typed}\n`;
  const trimmed = stored.trim();
  return { stored, trimmed, storedLen: new TextEncoder().encode(stored).length, trimmedLen: new TextEncoder().encode(trimmed).length };
}
const LINE_GOALS: G = [["spaces", "Type a line with spaces at the start or the end."], ["empty", "Press Enter without typing anything."]];

export function LineLabRs() {
  const [typed, setTyped] = useState("  Ash Bay ");
  const [sent, setSent] = useState<string | null>(null);
  const [won, setWon] = useState<Set<string>>(new Set());
  const r = sent === null ? null : lineRs(sent);
  const send = () => { setSent(typed); const w = new Set(won); if (/^\s|\s$/.test(typed) && typed.trim()) w.add("spaces"); if (typed === "") w.add("empty"); setWon(w); };
  return (
    <section className="box turn lab" aria-label="What read_line stores">
      <div className="head"><span>What read_line stores</span>{count(won, LINE_GOALS)}</div>
      <div className="pad">
        <label>Type a line, as Pim would at the window: <input value={typed} onChange={(e) => setTyped(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") send(); }} /></label>
        <div className="row"><button type="button" className="btn" onClick={send}>Press Enter</button></div>
        <div aria-live="polite">{r && <>
          <p>In <code>line</code>, each space as a dot and the new line as ⏎:</p>
          <pre tabIndex={0} className="out" style={wrap}>{`"${show(r.stored.replace(/\n$/, ""))}⏎"   len() = ${r.storedLen}`}</pre>
          <p><code>line.trim()</code> gives:</p>
          <pre tabIndex={0} className="out" style={wrap}>{`"${show(r.trimmed)}"   len() = ${r.trimmedLen}`}</pre>
          <p className="lab-says">{r.trimmed === "" ? "Only the new line came in. After trim, nothing is left: an empty text." : r.stored.length - 1 !== r.trimmed.length ? "trim took away the spaces at both ends and the new line. The spaces inside stay." : "trim took away only the new line that Enter added."}</p>
        </>}</div>
        <Goals items={LINE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Parsing: text into a number ---------- */
export type ParseTypeRs = "i32" | "u8" | "f64";
const RANGE: Record<"i32" | "u8", [number, number]> = { i32: [-2147483648, 2147483647], u8: [0, 255] };
/** The Debug form of s.parse::<T>(), as println!("{:?}", ...) shows it. */
export function parseRs(s: string, t: ParseTypeRs): { ok: boolean; show: string } {
  if (t === "f64") {
    if (s === "") return { ok: false, show: "Err(ParseFloatError { kind: Empty })" };
    if (!/^[+-]?(?:inf|infinity|nan|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)$/i.test(s)) return { ok: false, show: "Err(ParseFloatError { kind: Invalid })" };
    const low = s.toLowerCase().replace(/^\+/, "");
    if (/nan$/.test(low)) return { ok: true, show: "Ok(NaN)" };
    if (/inf/.test(low)) return { ok: true, show: low.startsWith("-") ? "Ok(-inf)" : "Ok(inf)" };
    const v = Number(s), a = Math.abs(v);
    if (v === 0) return { ok: true, show: Object.is(v, -0) ? "Ok(-0.0)" : "Ok(0.0)" };
    if (a < 1e-4 || a >= 1e15) return { ok: true, show: "Ok(...)" };
    const t2 = String(v);
    return { ok: true, show: `Ok(${t2.includes(".") ? t2 : `${t2}.0`})` };
  }
  if (s === "") return { ok: false, show: "Err(ParseIntError { kind: Empty })" };
  const m = s.match(t === "u8" ? /^\+?(\d+)$/ : /^([+-]?)(\d+)$/);
  if (!m) return { ok: false, show: "Err(ParseIntError { kind: InvalidDigit })" };
  const v = Number(BigInt(s.replace(/^\+/, "")));
  const [lo, hi] = RANGE[t];
  if (v > hi) return { ok: false, show: "Err(ParseIntError { kind: PosOverflow })" };
  if (v < lo) return { ok: false, show: "Err(ParseIntError { kind: NegOverflow })" };
  return { ok: true, show: `Ok(${v})` };
}
const PARSE_GOALS: G = [["space", "Find out what a space does to parse."], ["over", "Make a number too big for its type."], ["float", "Find a text that f64 accepts and i32 refuses."]];

export function ParseLabRs() {
  const [s, setS] = useState("42");
  const [t, setT] = useState<ParseTypeRs>("i32");
  const [won, setWon] = useState<Set<string>>(new Set());
  const r = parseRs(s, t);
  const check = (x: string, y: ParseTypeRs) => { const w = new Set(won), q = parseRs(x, y); if (/\s/.test(x) && !q.ok) w.add("space"); if (/Overflow/.test(q.show)) w.add("over"); if (parseRs(x, "f64").ok && !parseRs(x, "i32").ok) w.add("float"); setWon(w); };
  return (
    <section className="box turn lab" aria-label="Parse a text">
      <div className="head"><span>Parse a text</span>{count(won, PARSE_GOALS)}</div>
      <div className="pad">
        <label>The text: <input value={s} onChange={(e) => { setS(e.target.value); check(e.target.value, t); }} /></label>
        <div className="row" role="group" aria-label="The type">{(["i32", "u8", "f64"] as const).map((y) => <button key={y} type="button" className="btn" aria-pressed={y === t} onClick={() => { setT(y); check(s, y); }}>{y}</button>)}</div>
        <CodeView code={`let n: Result<${t}, _> = "${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}".parse();\nprintln!("{:?}", n);`} language="rust" numbers={false} label="The statements" />
        <div aria-live="polite"><pre tabIndex={0} className="out" style={wrap}>{r.show}</pre>
          <p className="lab-says">{r.ok ? "A number. unwrap() would give it to you." : `With unwrap(), the program would stop here: called \`Result::unwrap()\` on an \`Err\` value: ${r.show.slice(4, -1)}`}</p></div>
        <Goals items={PARSE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Arithmetic: two kinds of division ---------- */
/** a / b and a % b, as Rust shows them with {}. For i32, a division by zero panics. */
export function divideRs(a: number, b: number, float: boolean): { div: string; rem: string } {
  if (!float) return b === 0 ? { div: "panic: attempt to divide by zero", rem: "panic: attempt to calculate the remainder with a divisor of zero" } : { div: String(Math.trunc(a / b)), rem: String(a % b === 0 ? 0 : a % b) };
  const f = (x: number) => (Number.isNaN(x) ? "NaN" : x === Infinity ? "inf" : x === -Infinity ? "-inf" : Object.is(x, -0) ? "-0" : String(x));
  return { div: f(a / b), rem: f(a % b) };
}
const DIV_GOALS: G = [["cut", "Find a whole division that cuts off a part."], ["neg", "Divide a negative number."], ["zero", "Divide by zero, both ways."]];

export function DivideLabRs() {
  const [a, setA] = useState(7);
  const [b, setB] = useState(2);
  const [float, setFloat] = useState(false);
  const [won, setWon] = useState<Set<string>>(new Set());
  const r = divideRs(a, b, float);
  const note = (x: number, y: number, f: boolean) => { const w = new Set(won); if (!f && y !== 0 && x % y !== 0) w.add("cut"); if (x < 0) w.add("neg"); if (y === 0) w.add(f ? "z-f" : "z-i"); if (w.has("z-f") && w.has("z-i")) w.add("zero"); setWon(w); };
  const shown = new Set([...won].filter((g) => !g.startsWith("z-")));
  const lit = (n: number) => (float ? `${n}.0` : String(n));
  const step = (label: string, v: number, set: (n: number) => void, other: [number, number]) => <div className="row" role="group" aria-label={label}><span>{label}: <b>{lit(v)}</b></span>
    <button type="button" className="btn" onClick={() => { const n = Math.max(-20, v - 1); set(n); note(label === "a" ? n : other[0], label === "b" ? n : other[1], float); }}>minus 1</button>
    <button type="button" className="btn" onClick={() => { const n = Math.min(20, v + 1); set(n); note(label === "a" ? n : other[0], label === "b" ? n : other[1], float); }}>plus 1</button></div>;
  return (
    <section className="box turn lab" aria-label="Two kinds of division">
      <div className="head"><span>Two kinds of division</span>{count(shown, DIV_GOALS)}</div>
      <div className="pad">
        <div className="row"><button type="button" className="btn" aria-pressed={!float} onClick={() => { setFloat(false); note(a, b, false); }}>i32</button><button type="button" className="btn" aria-pressed={float} onClick={() => { setFloat(true); note(a, b, true); }}>f64</button></div>
        {step("a", a, setA, [a, b])}
        {step("b", b, setB, [a, b])}
        <div aria-live="polite"><pre tabIndex={0} className="out" style={wrap}>{`a / b = ${r.div}\na % b = ${r.rem}`}</pre>
          <p className="lab-says">{!float ? (b === 0 ? "A whole number divided by zero has no answer. The program stops." : "Whole division keeps only the whole part, cut towards zero. The % gives what was left over.") : "A decimal division keeps the part after the point. By zero, it gives inf or NaN instead of stopping."}</p></div>
        <Goals items={DIV_GOALS} won={shown} />
      </div>
    </section>
  );
}

/* ---------- Every type has a limit ---------- */
export const LIMIT_TYPES_RS = { u8: [0, 255], i8: [-128, 127], u16: [0, 65535], i32: [-2147483648, 2147483647] } as const;
export type LimitT = keyof typeof LIMIT_TYPES_RS;
export function stepLimitRs(t: LimitT, v: number, d: number): { ok: boolean; value: number; panic?: string; wrapping: number; saturating: number } {
  const [lo, hi] = LIMIT_TYPES_RS[t], n = v + d, span = hi - lo + 1;
  const wrapping = ((((n - lo) % span) + span) % span) + lo, saturating = Math.min(hi, Math.max(lo, n));
  if (n > hi || n < lo) return { ok: false, value: v, panic: `attempt to ${d >= 0 ? "add" : "subtract"} with overflow`, wrapping, saturating };
  return { ok: true, value: n, wrapping, saturating };
}
const LIMIT_GOALS: G = [["top", "Reach the largest value of a type."], ["over", "Go past a limit."], ["low", "Go below the smallest value."]];

export function LimitLabRs() {
  const [t, setT] = useState<LimitT>("u8");
  const [v, setV] = useState(250);
  const [last, setLast] = useState<ReturnType<typeof stepLimitRs> | null>(null);
  const [won, setWon] = useState<Set<string>>(new Set());
  const [lo, hi] = LIMIT_TYPES_RS[t];
  const go = (d: number) => { const r = stepLimitRs(t, v, d), w = new Set(won); setLast(r); if (r.ok) { setV(r.value); if (r.value === hi) w.add("top"); } else w.add(d > 0 ? "over" : "low"); setWon(w); };
  const choose = (x: LimitT) => { setT(x); setV(LIMIT_TYPES_RS[x][1] - 5); setLast(null); };
  return (
    <section className="box turn lab" aria-label="Every type has a limit">
      <div className="head"><span>Every type has a limit</span>{count(won, LIMIT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="The type">{(Object.keys(LIMIT_TYPES_RS) as LimitT[]).map((x) => <button key={x} type="button" className="btn" aria-pressed={x === t} onClick={() => choose(x)}>{x}</button>)}</div>
        <p>A <code>{t}</code> holds {lo} to {hi}. The counter: <b>{v}</b></p>
        <div className="row">{[-10, -1, 1, 10].map((d) => <button key={d} type="button" className="btn" onClick={() => go(d)}>{d > 0 ? `+= ${d}` : `-= ${-d}`}</button>)}<button type="button" className="btn" onClick={() => { setV(lo + 3); setLast(null); }}>Near the bottom</button></div>
        <div aria-live="polite">{last && <div className={`result${last.ok ? " good" : ""}`}>
          <b>{last.ok ? `Fine: ${last.value}` : "The program panicked"}</b>
          {!last.ok && <pre tabIndex={0} className="out" style={wrap}>{last.panic}</pre>}
          {!last.ok && <p>Instead, wrapping_add would give {last.wrapping} (it starts again at the other end), and saturating_add would give {last.saturating} (it stops at the limit).</p>}
        </div>}</div>
        <Goals items={LIMIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Conversions with as ---------- */
export const AS_VALUES_RS = [{ code: "300", t: "i32", v: 300 }, { code: "-1", t: "i32", v: -1 }, { code: "65", t: "i32", v: 65 }, { code: "3.99", t: "f64", v: 3.99 }, { code: "-3.99", t: "f64", v: -3.99 }, { code: "1e10", t: "f64", v: 1e10 }] as const;
export const AS_TARGETS_RS = ["u8", "i8", "i32", "u32", "f64"] as const;
const BITS: Record<string, [number, boolean]> = { u8: [8, false], i8: [8, true], i32: [32, true], u32: [32, false] };
export function asRs(v: number, from: "i32" | "f64", to: (typeof AS_TARGETS_RS)[number]): string {
  if (to === "f64") return String(v);
  const [bits, signed] = BITS[to];
  const lo = signed ? -(2 ** (bits - 1)) : 0, hi = signed ? 2 ** (bits - 1) - 1 : 2 ** bits - 1;
  if (from === "f64") { if (Number.isNaN(v)) return "0"; return String(Math.min(hi, Math.max(lo, Math.trunc(v)))); }
  const span = 2 ** bits; let w = ((v % span) + span) % span; if (signed && w > hi) w -= span;
  return String(w);
}
const AS_GOALS: G = [["wrap", "Find a whole number that changes when it gets smaller."], ["cut", "See a decimal lose its part after the point."], ["stop", "See a decimal stop at the limit."]];

export function AsLabRs() {
  const [vi, setVi] = useState(0);
  const [to, setTo] = useState<(typeof AS_TARGETS_RS)[number]>("u8");
  const [won, setWon] = useState<Set<string>>(new Set());
  const x = AS_VALUES_RS[vi], out = asRs(x.v, x.t, to);
  const note = (i: number, t: (typeof AS_TARGETS_RS)[number]) => { const y = AS_VALUES_RS[i], o = asRs(y.v, y.t, t), w = new Set(won); if (y.t === "i32" && t !== "f64" && Number(o) !== y.v) w.add("wrap"); if (y.t === "f64" && t !== "f64" && Math.abs(y.v) < 100) w.add("cut"); if (y.t === "f64" && t !== "f64" && Math.abs(y.v) > 1e9 && t !== "i32" && t !== "u32") w.add("stop"); if (y.t === "f64" && (t === "i32" || t === "u32") && Number(o) !== Math.trunc(y.v)) w.add("stop"); setWon(w); };
  return (
    <section className="box turn lab" aria-label="Change the type with as">
      <div className="head"><span>Change the type with as</span>{count(won, AS_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="The value">{AS_VALUES_RS.map((v, i) => <button key={v.code} type="button" className="btn" aria-pressed={i === vi} onClick={() => { setVi(i); note(i, to); }}>{v.code} ({v.t})</button>)}</div>
        <div className="row" role="group" aria-label="The new type">{AS_TARGETS_RS.map((t) => <button key={t} type="button" className="btn" aria-pressed={t === to} onClick={() => { setTo(t); note(vi, t); }}>as {t}</button>)}</div>
        <CodeView code={`let x: ${x.t} = ${x.code};\nprintln!("{}", x as ${to});`} language="rust" numbers={false} label="The statements" />
        <div aria-live="polite"><pre tabIndex={0} className="out" style={wrap}>{out}</pre>
          <p className="lab-says">{to === "f64" ? "Into f64: the value stays the same." : x.t === "f64" ? "From a decimal: the part after the point is cut off, and a value outside the type stops at its limit." : Number(out) === x.v ? "The value fits, so it stays the same." : "It does not fit. as keeps only the lowest bits, so the number changes completely. No error, no warning."}</p></div>
        <Goals items={AS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Order of calculation, one step at a time ---------- */
export const EVAL_RS: readonly { code: string; steps: readonly string[]; value: string }[] = [
  { code: "2 + 3 * 4", steps: ["2 + 3 * 4", "2 + 12", "14"], value: "14" },
  { code: "(2 + 3) * 4", steps: ["(2 + 3) * 4", "5 * 4", "20"], value: "20" },
  { code: "20 - 6 - 4", steps: ["20 - 6 - 4", "14 - 4", "10"], value: "10" },
  { code: "100 / 10 / 5", steps: ["100 / 10 / 5", "10 / 5", "2"], value: "2" },
  { code: "17 % 5 * 2 + 1", steps: ["17 % 5 * 2 + 1", "2 * 2 + 1", "4 + 1", "5"], value: "5" },
  { code: "7 / 2 * 2", steps: ["7 / 2 * 2", "3 * 2", "6"], value: "6" },
];
const EVAL_GOALS: G = [["one", "Take a calculation to its end."], ["all", "Take all six to their end."]];

export function EvalLabRs() {
  const [i, setI] = useState(0);
  const [at, setAt] = useState(0);
  const [done, setDone] = useState<Set<number>>(new Set());
  const e = EVAL_RS[i];
  const won = new Set<string>();
  if (done.size) won.add("one");
  if (done.size === EVAL_RS.length) won.add("all");
  const next = () => { const n = Math.min(at + 1, e.steps.length - 1); setAt(n); if (n === e.steps.length - 1) setDone(new Set([...done, i])); };
  return (
    <section className="box turn lab" aria-label="One step at a time">
      <div className="head"><span>One step at a time</span>{count(won, EVAL_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Choose a calculation">{EVAL_RS.map((x, k) => <button key={x.code} type="button" className="btn" aria-pressed={k === i} onClick={() => { setI(k); setAt(0); }}><code>{x.code}</code></button>)}</div>
        <p className="lead-in">Before you press, say which part Rust calculates next.</p>
        <pre tabIndex={0} className="out" style={wrap} aria-live="polite">{e.steps.slice(0, at + 1).join("\n= ")}</pre>
        <div className="row"><button type="button" className="btn" onClick={next} disabled={at >= e.steps.length - 1}>Next step</button><button type="button" className="btn" onClick={() => setAt(0)}>Start again</button></div>
        <Goals items={EVAL_GOALS} won={won} />
      </div>
    </section>
  );
}
