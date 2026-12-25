"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust Beginner modules "Decisions" and "Repetition". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;
const pick = <T extends string | number>(label: string, all: readonly T[], now: T, set: (x: T) => void, show: (x: T) => string = String) => (
  <div className="row" role="group" aria-label={label}><span className="muted">{label}</span>{all.map((x) => <button key={String(x)} type="button" className="btn mono" aria-pressed={x === now} onClick={() => set(x)}>{show(x)}</button>)}</div>
);
const main = (body: string[]) => ["fn main() {", ...body.map((l) => (l ? "    " + l : "")), "}", ""].join("\n");

/* ---------- Comparisons: six questions about one wind ---------- */
export const OPS_RS = ["==", "!=", "<", ">", "<=", ">="] as const;
export type OpRs = (typeof OPS_RS)[number];
export const SIDES_RS = ["50", "50.0", '"50"'] as const;
export type SideRs = (typeof SIDES_RS)[number];
export const compareProgram = (wind: number, op: OpRs, side: SideRs) => main([`let wind: i32 = ${wind};`, `println!("{}", wind ${op} ${side});`]);
/** null: the compiler refuses, because the two sides have different types. */
export function compareRs(wind: number, op: OpRs, side: SideRs): boolean | null {
  if (side !== "50") return null;
  return { "==": wind === 50, "!=": wind !== 50, "<": wind < 50, ">": wind > 50, "<=": wind <= 50, ">=": wind >= 50 }[op];
}
const COMPARE_GOALS = [["three", "Find all three operators that say true when the wind is exactly 50."], ["ne", "Find the operator that says true for 49 and for 51, but false for 50."], ["refuse", "Make the compiler refuse the question."]] as const;
export function CompareLabRs() {
  const [wind, setWind] = useState(50);
  const [op, setOp] = useState<OpRs>(">");
  const [side, setSide] = useState<SideRs>("50");
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const change = (w: number, o: OpRs, s: SideRs) => { setWind(w); setOp(o); setSide(s); setSeen((x) => new Set(x).add(`${w}${o}${s}`)); };
  const r = compareRs(wind, op, side);
  const won: Won = new Set();
  if (["==", "<=", ">="].every((o) => seen.has(`50${o}50`))) won.add("three");
  if ([49, 50, 51].every((w) => seen.has(`${w}!=50`))) won.add("ne");
  if ([...seen].some((x) => x.endsWith("50.0") || x.endsWith('"50"'))) won.add("refuse");
  return (
    <section className="box turn lab" aria-label="Ask a question about the wind">
      <div className="head"><span>Ask a question about the wind</span>{count(won, COMPARE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the wind, the operator and the other side. Say the answer before you look.</p>
        {pick("wind:", [49, 50, 51], wind, (w) => change(w, op, side))}
        {pick("operator:", OPS_RS, op, (o) => change(wind, o, side))}
        {pick("other side:", SIDES_RS, side, (s) => change(wind, op, s))}
        <CodeView code={compareProgram(wind, op, side)} language="rust" label="The program" />
        <pre className="out" aria-live="polite" style={wrap}>{r === null ? "error[E0308]: mismatched types" : String(r)}</pre>
        <p className="lab-says">{r === null ? `wind is an i32, a whole number. ${side} is ${side === "50.0" ? "a decimal number" : "a text"}. Rust compares only values of the same type, so it builds no program at all.` : `${wind} ${op} 50 asks: ${{ "==": "equal?", "!=": "not equal?", "<": "smaller?", ">": "bigger?", "<=": "smaller or equal?", ">=": "bigger or equal?" }[op]} The answer is ${r}.`}</p>
        <Goals items={COMPARE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- if, else if, else: the order of the questions ---------- */
export interface ChainRs { wind: number; weakFirst: boolean; separate: boolean }
const STAY = 'println!("Stay in port");', CARE = 'println!("Sail with care");', NORMAL = 'println!("Normal crossing");';
export function chainProgram(c: ChainRs) {
  const [a, am, b, bm] = c.weakFirst ? [30, CARE, 50, STAY] : [50, STAY, 30, CARE];
  return main([`let wind = ${c.wind};`, `if wind >= ${a} {`, `    ${am}`, c.separate ? "}" : `} else if wind >= ${b} {`, ...(c.separate ? [`if wind >= ${b} {`] : []), `    ${bm}`, "} else {", `    ${NORMAL}`, "}", 'println!("Board updated");']);
}
export function chainRun(c: ChainRs): string[] {
  const [a, am, b, bm] = c.weakFirst ? [30, "Sail with care", 50, "Stay in port"] : [50, "Stay in port", 30, "Sail with care"];
  const out: string[] = [];
  if (c.separate) { if (c.wind >= a) out.push(am); out.push(c.wind >= b ? bm : "Normal crossing"); }
  else out.push(c.wind >= a ? am : c.wind >= b ? bm : "Normal crossing");
  return [...out, "Board updated"];
}
export const chainRight = (wind: number) => (wind >= 50 ? "Stay in port" : wind >= 30 ? "Sail with care" : "Normal crossing");
const CHAIN_GOALS = [["all", "With the good program, see all three messages."], ["danger", "Find a wind where the other order sends a ferry into a storm."], ["two", "Make the board show two orders at once."]] as const;
export function ChainLabRs() {
  const [c, setC] = useState<ChainRs>({ wind: 42, weakFirst: false, separate: false });
  const [won, setWon] = useState<Won>(new Set());
  const [saw, setSaw] = useState<Set<string>>(new Set());
  const change = (p: Partial<ChainRs>) => {
    const n = { ...c, ...p }, out = chainRun(n);
    setC(n);
    const s = !n.weakFirst && !n.separate ? new Set(saw).add(out[0]) : saw;
    setSaw(s);
    setWon((w) => { const x = new Set(w); if (s.size === 3) x.add("all"); if (n.wind >= 50 && out[0] === "Sail with care") x.add("danger"); if (out.length > 2) x.add("two"); return x; });
  };
  const out = chainRun(c), good = out.length === 2 && out[0] === chainRight(c.wind);
  return (
    <section className="box turn lab" aria-label="The order of the questions">
      <div className="head"><span>The order of the questions</span>{count(won, CHAIN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Halla's rule: from 50 km/h, stay in port. From 30 km/h, sail with care. Change the wind and the program. Before each run, say what the board will show.</p>
        {pick("wind:", [12, 29, 30, 42, 50, 75], c.wind, (wind) => change({ wind }))}
        <div className="row" role="group" aria-label="Change the program">
          <button type="button" className="btn" aria-pressed={c.weakFirst} onClick={() => change({ weakFirst: !c.weakFirst })}>Ask about 30 first: {c.weakFirst ? "on" : "off"}</button>
          <button type="button" className="btn" aria-pressed={c.separate} onClick={() => change({ separate: !c.separate })}>Two separate ifs: {c.separate ? "on" : "off"}</button>
        </div>
        <CodeView code={chainProgram(c)} language="rust" label="The program" />
        <pre className="out" aria-live="polite">{out.join("\n")}</pre>
        <p className="lab-says">{good ? "The board follows the rule." : out.length > 2 ? "Without else, the second if is a new question. Both answers are true, so both blocks run, and the crew gets two orders." : `The rule says: ${chainRight(c.wind)}. The first question that is true wins, and the rest of the chain is skipped, even when a later question fits better.`}</p>
        <Goals items={CHAIN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- and, or: when Rust does not look at the right side ---------- */
export type JoinRs = "&&" | "||";
export const logicProgram = (wind: number, fog: boolean, op: JoinRs) => main([`let wind = ${wind};`, `let fog = ${fog};`, `let stay = wind >= 50 ${op} fog;`, 'println!("Stay in port: {}", stay);']);
/** The answer, and whether Rust had to look at the right side at all. */
export function logicRs(wind: number, fog: boolean, op: JoinRs) {
  const left = wind >= 50;
  const right = op === "&&" ? left : !left;
  return { left, right, value: op === "&&" ? left && fog : left || fog };
}
const LOGIC_GOALS = [["and-true", "Find the only case where && says true."], ["or-false", "Find the only case where || says false."], ["and-skip", "Make && decide without looking at fog."], ["or-skip", "Make || decide without looking at fog."]] as const;
export function LogicLabRs() {
  const [wind, setWind] = useState(20);
  const [fog, setFog] = useState(true);
  const [op, setOp] = useState<JoinRs>("&&");
  const [won, setWon] = useState<Won>(new Set());
  const change = (w: number, f: boolean, o: JoinRs) => {
    setWind(w); setFog(f); setOp(o);
    const r = logicRs(w, f, o);
    setWon((x) => { const n = new Set(x); if (o === "&&" && r.value) n.add("and-true"); if (o === "||" && !r.value) n.add("or-false"); if (!r.right) n.add(o === "&&" ? "and-skip" : "or-skip"); return n; });
  };
  const r = logicRs(wind, fog, op);
  return (
    <section className="box turn lab" aria-label="Two questions joined">
      <div className="head"><span>Two questions joined</span>{count(won, LOGIC_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Rust works out the left question first. Sometimes the answer is already clear then, and it does not look at the right side at all.</p>
        {pick("wind:", [20, 60], wind, (w) => change(w, fog, op))}
        {pick("fog:", ["true", "false"], String(fog), (f) => change(wind, f === "true", op))}
        {pick("join with:", ["&&", "||"] as JoinRs[], op, (o) => change(wind, fog, o))}
        <CodeView code={logicProgram(wind, fog, op)} language="rust" label="The program" />
        <pre className="out" aria-live="polite">Stay in port: {String(r.value)}</pre>
        <p className="lab-says">Left: wind &gt;= 50 is {String(r.left)}. {r.right ? `That does not decide it yet, so Rust looks at fog: ${fog}.` : `With ${op === "&&" ? "and, one false" : "or, one true"} is enough. Rust does not look at fog at all.`}</p>
        <Goals items={LOGIC_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- An if that gives a value: what the compiler checks ---------- */
export const VALUE_CHANGES_RS: readonly { id: string; name: string; line: string; says?: string; shows?: string; why: string }[] = [
  { id: "good", name: "The program as it is", line: 'let light = if wind >= 50 { "red" } else { "green" };', shows: "Light: green", why: "The condition is false, so the else block gives its value. \"green\" gets the name light." },
  { id: "semi", name: 'A ; after "red"', line: 'let light = if wind >= 50 { "red"; } else { "green" };', says: "`if` and `else` have incompatible types", why: "With a semicolon, \"red\"; is a statement, and the block gives no value at all. The else block gives a text. Rust needs one type for light, so it refuses." },
  { id: "number", name: "else gives 0", line: 'let light = if wind >= 50 { "red" } else { 0 };', says: "`if` and `else` have incompatible types", why: "One way gives a text, the other a number. light can have only one type, and Rust must know it before the program runs." },
  { id: "noelse", name: "No else", line: 'let light = if wind >= 50 { "red" };', says: "`if` may be missing an `else` clause", why: "What would light be on a calm day? Without else there is no value for false, so Rust refuses." },
  { id: "end", name: "No ; at the end", line: 'let light = if wind >= 50 { "red" } else { "green" }', says: "expected `;`, found `println`", why: "The whole if is part of one let statement, and every let ends with a semicolon, after the last }." },
];
export const valueProgram = (id: string) => main(["let wind = 42;", VALUE_CHANGES_RS.find((x) => x.id === id)!.line, 'println!("Light: {}", light);']);
const VALUE_GOALS = [["all", "Try every change once."], ["guess", "Predict four of them correctly at the first try."]] as const;
export function IfValueLabRs() {
  const [id, setId] = useState("good");
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const c = VALUE_CHANGES_RS.find((x) => x.id === id)!;
  const tried = id in first;
  const won: Won = new Set();
  if (VALUE_CHANGES_RS.every((x) => x.id in first)) won.add("all");
  if (Object.values(first).filter(Boolean).length >= 4) won.add("guess");
  return (
    <section className="box turn lab" aria-label="Change one thing">
      <div className="head"><span>Change one thing</span>{count(won, VALUE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose one change. Then predict: does Rust build the program, or does it refuse?</p>
        <div className="row" role="group" aria-label="Choose a change">{VALUE_CHANGES_RS.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}{x.id in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={valueProgram(id)} language="rust" label={`The program: ${c.name}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !c.says })}>It runs</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !!c.says })}>Rust refuses</button></div>}
        <div aria-live="polite">{tried && <div className={`result${first[id] ? " good" : ""}`}>
          <b>{first[id] ? "You predicted it." : "It is the other way round."}</b>
          <pre tabIndex={0} className="out" style={wrap}>{c.says ? `error: ${c.says}` : c.shows}</pre>
          <p>{c.why}</p>
        </div>}</div>
        <Goals items={VALUE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- match: order, gaps and the arm for everything else ---------- */
export interface ArmRs { id: string; from: number; to: number | null; text: string }
/** to: null means the pattern `_`, which fits every number. */
export const ARMS_RS: readonly ArmRs[] = [
  { id: "calm", from: 0, to: 29, text: "Normal crossing" },
  { id: "care", from: 30, to: 49, text: "Sail with care" },
  { id: "stay", from: 50, to: 150, text: "Stay in port" },
  { id: "rest", from: 0, to: null, text: "Check the meter" },
];
const MAX_U32 = 4294967295;
const pattern = (a: ArmRs) => (a.to === null ? "_" : `${a.from}..=${a.to}`);
export const matchProgram = (arms: readonly ArmRs[], wind: number) => main([`let wind: u32 = ${wind};`, "let order = match wind {", ...arms.map((a) => `    ${pattern(a)} => "${a.text}",`), "};", 'println!("{}", order);']);
const span = (a: ArmRs): [number, number] => [a.from, a.to ?? MAX_U32];
/** The numbers from..=to that no earlier range covers. */
function uncovered(ranges: [number, number][], from: number, to: number): [number, number][] {
  let gaps: [number, number][] = [[from, to]];
  for (const [a, b] of ranges) gaps = gaps.flatMap(([x, y]): [number, number][] => (b < x || a > y ? [[x, y]] : [...(a > x ? [[x, a - 1] as [number, number]] : []), ...(b < y ? [[b + 1, y] as [number, number]] : [])]));
  return gaps;
}
export function matchRs(arms: readonly ArmRs[], wind: number) {
  const missing = uncovered(arms.map(span), 0, MAX_U32);
  const unreachable = arms.filter((a, i) => uncovered(arms.slice(0, i).map(span), ...span(a)).length === 0).map((a) => a.id);
  const hit = arms.find((a) => wind >= a.from && wind <= (a.to ?? MAX_U32));
  return { missing, unreachable, out: missing.length ? null : hit!.text };
}
const MATCH_GOALS = [["gap", "Make Rust refuse the match, because some numbers have no arm."], ["unreachable", "Get a warning about an arm that can never be reached."], ["meter", "With the good order, let a wind of 250 reach the last arm."]] as const;
export function MatchLabRs() {
  const [arms, setArms] = useState<readonly ArmRs[]>(ARMS_RS);
  const [wind, setWind] = useState(42);
  const [won, setWon] = useState<Won>(new Set());
  const change = (a: readonly ArmRs[], w: number) => {
    setArms(a); setWind(w);
    const r = matchRs(a, w);
    setWon((x) => { const n = new Set(x); if (r.missing.length) n.add("gap"); if (!r.missing.length && r.unreachable.length) n.add("unreachable"); if (!r.unreachable.length && r.out === "Check the meter" && a.length === 4) n.add("meter"); return n; });
  };
  const up = (i: number) => { const a = [...arms]; [a[i - 1], a[i]] = [a[i], a[i - 1]]; change(a, wind); };
  const toggle = (arm: ArmRs) => change(arms.some((a) => a.id === arm.id) ? arms.filter((a) => a.id !== arm.id) : ARMS_RS.filter((a) => a.id === arm.id || arms.some((b) => b.id === a.id)), wind);
  const r = matchRs(arms, wind);
  const show = (n: number) => (n === MAX_U32 ? "u32::MAX" : String(n));
  return (
    <section className="box turn lab" aria-label="Arms of a match">
      <div className="head"><span>Arms of a match</span>{count(won, MATCH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Take arms away, put them back, or move one up. Rust checks two things before the program runs: that every number has an arm, and that every arm can be reached.</p>
        {pick("wind:", [12, 30, 49, 50, 250], wind, (w) => change(arms, w))}
        <div className="row" role="group" aria-label="Take an arm away or put it back">{ARMS_RS.map((a) => <button key={a.id} type="button" className="btn mono" aria-pressed={arms.some((b) => b.id === a.id)} onClick={() => toggle(a)}>{pattern(a)}</button>)}</div>
        <div className="row" role="group" aria-label="Move an arm up">{arms.map((a, i) => i > 0 && <button key={a.id} type="button" className="btn" onClick={() => up(i)}>Move <span className="mono">{pattern(a)}</span> up</button>)}</div>
        <CodeView code={matchProgram(arms, wind)} language="rust" label="The program" />
        <pre className="out" aria-live="polite" style={wrap}>{r.out === null ? `error[E0004]: non-exhaustive patterns: ${r.missing.map(([a, b]) => `${show(a)}..=${show(b)}`).join(" and ")} not covered` : `${r.unreachable.length ? "warning: unreachable pattern\n" : ""}${r.out}`}</pre>
        <p className="lab-says">{r.out === null ? "Some numbers have no arm. A match must have an answer for every possible value, so Rust builds no program." : r.unreachable.length ? "The program runs, but Rust warns: an arm stands after others that already catch all of its numbers. The first arm that fits wins, so this one can never be chosen." : "Every number has exactly one first arm that fits. Rust goes from top to bottom and takes the first one."}</p>
        <Goals items={MATCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Stepping through a loop, one line at a time ---------- */
export interface StepRs { line: number; say: string; vars: [string, string][]; out: string[] }
export interface StepProgramRs { code: string; steps: StepRs[]; endless: boolean; warn?: string; end: string }
const STEP_LIMIT = 40;
type Sim = (line: number, say: string, vars: [string, string][], print?: string) => boolean;
function stepper(code: string, run: (s: Sim) => void, end: string, warn?: string): StepProgramRs {
  const steps: StepRs[] = [];
  let out: string[] = [];
  const s: Sim = (line, say, vars, print) => { if (print !== undefined) out = [...out, print]; steps.push({ line, say, vars, out }); return steps.length < STEP_LIMIT; };
  run(s);
  return { code, steps, endless: steps.length >= STEP_LIMIT, warn, end };
}
export interface CarryRs { waiting: 300 | 360; cond: "<" | "<=" | "!="; forget: boolean }
export const carryProgram = (c: CarryRs) => main([`let waiting = ${c.waiting};`, "let mut carried = 0;", "let mut trips = 0;", `while carried ${c.cond} waiting {`, c.forget ? "    // carried += 120;" : "    carried += 120;", "    trips += 1;", "}", 'println!("{} trips for {} people", trips, waiting);']);
export function carrySteps(c: CarryRs): StepProgramRs {
  const test = (x: number) => (c.cond === "<" ? x < c.waiting : c.cond === "<=" ? x <= c.waiting : x !== c.waiting);
  const endless = c.forget ? "carried stays 0, so the question has the same answer forever. The real program never ends: Loopwise stops it after a few seconds." : `carried jumps over ${c.waiting} and never equals it. After 17895697 trips, carried is too big for an i32, and the program panics: attempt to add with overflow.`;
  return stepper(carryProgram(c), (s) => {
    let carried = 0, trips = 0;
    const v = (): [string, string][] => [["waiting", String(c.waiting)], ["carried", String(carried)], ["trips", String(trips)]];
    s(2, `waiting gets ${c.waiting}.`, [["waiting", String(c.waiting)]]);
    s(3, "carried starts at 0. It is mut, because it will change.", [["waiting", String(c.waiting)], ["carried", "0"]]);
    s(4, "trips starts at 0.", v());
    for (;;) {
      const t = test(carried);
      if (!s(5, `The question: ${carried} ${c.cond} ${c.waiting}? ${t}. ${t ? "Into the block." : "Jump behind the block."}`, v()) || !t) break;
      if (!c.forget) carried += 120;
      if (!s(6, c.forget ? "Only a comment. Nothing happens." : `carried grows by 120 and is now ${carried}.`, v())) break;
      trips += 1;
      if (!s(7, `trips is now ${trips}. Back up to the question.`, v())) break;
    }
    if (!test(carried)) s(9, "The loop is over. The screen gets one line.", v(), `${trips} trips for ${c.waiting} people`);
  }, c.forget ? endless : c.cond === "!=" && c.waiting === 300 ? endless : "", c.forget ? "warning: variable does not need to be mutable" : undefined);
}
export type BugRs = "none" | "short" | "forget-past" | "no-step";
export const BUGS_RS: readonly [BugRs, string][] = [["none", "The good program"], ["short", "< instead of <="], ["forget-past", "= instead of +="], ["no-step", "No crossing += 1"]];
export const countProgram = (b: BugRs) => main(["let crossings = 4;", "let mut total = 0;", "let mut crossing = 1;", `while crossing ${b === "short" ? "<" : "<="} crossings {`, "    let people = crossing * 30;", b === "forget-past" ? "    total = people;" : "    total += people;", b === "no-step" ? "    // crossing += 1;" : "    crossing += 1;", "}", 'println!("{} people in {} crossings", total, crossings);']);
export function countSteps(b: BugRs): StepProgramRs {
  return stepper(countProgram(b), (s) => {
    let total = 0, crossing = 1;
    const v = (people?: number): [string, string][] => [["crossings", "4"], ["total", String(total)], ["crossing", String(crossing)], ...(people === undefined ? [] : [["people", String(people)] as [string, string]])];
    s(2, "crossings gets 4.", [["crossings", "4"]]);
    s(3, "total starts at 0.", [["crossings", "4"], ["total", "0"]]);
    s(4, "crossing starts at 1.", v());
    const test = () => (b === "short" ? crossing < 4 : crossing <= 4);
    for (;;) {
      const t = test();
      if (!s(5, `The question: ${crossing} ${b === "short" ? "<" : "<="} 4? ${t}.`, v()) || !t) break;
      const people = crossing * 30;
      if (!s(6, `people is ${crossing} * 30 = ${people}. This name lives only inside the block.`, v(people))) break;
      total = b === "forget-past" ? people : total + people;
      if (!s(7, b === "forget-past" ? `total is replaced by ${people}. What it held before is lost.` : `total grows by ${people} and is now ${total}.`, v(people))) break;
      if (b !== "no-step") crossing += 1;
      if (!s(8, b === "no-step" ? "Only a comment. crossing stays where it is." : `crossing is now ${crossing}. Back up to the question.`, v(people))) break;
    }
    if (!test()) s(10, "The loop is over.", v(), `${total} people in 4 crossings`);
  }, b === "no-step" ? "crossing stays 1, so the question is always true. total grows by 30 in every round. After 71582788 rounds it is too big for an i32, and the real program panics: attempt to add with overflow." : "", b === "no-step" ? "warning: variable does not need to be mutable" : undefined);
}
const CARRY_GOALS = [["three", "Watch the good program to its end: 3 trips."], ["extra", "Find the condition that makes one trip too many."], ["never", "Make a loop that never stops."]] as const;
const COUNT_GOALS = [["short", "Watch a loop that ends one round too early."], ["forget-past", "Watch a total that forgets everything before."], ["no-step", "Watch a loop that does not stop by itself."], ["none", "Run the good program to its end: 300 people."]] as const;
function Stepper({ p, onEnd, label }: { p: StepProgramRs; onEnd: () => void; label: string }) {
  const [at, setAt] = useState(0);
  const s = p.steps[Math.min(at, p.steps.length - 1)];
  const last = at >= p.steps.length - 1;
  const next = () => { if (at + 1 >= p.steps.length - 1) onEnd(); setAt(at + 1); };
  return (
    <>
      {p.warn && <pre className="out" style={wrap}>{p.warn}</pre>}
      <CodeView code={p.code} language="rust" active={s.line} label={label} />
      <div className="row" role="group" aria-label="Steps">
        <button type="button" className="btn main" disabled={last} onClick={next}>Next</button>
        <button type="button" className="btn" disabled={last} onClick={() => { onEnd(); setAt(p.steps.length - 1); }}>To the end</button>
        <button type="button" className="btn" onClick={() => setAt(0)}>From the start</button>
      </div>
      <p className="lab-says" aria-live="polite">Line {s.line}: {s.say}{last && p.endless ? ` ${p.end}` : ""}</p>
      <div className="table"><table>
        <thead><tr>{s.vars.map(([n]) => <th key={n} scope="col" className="mono">{n}</th>)}</tr></thead>
        <tbody><tr>{s.vars.map(([n, x]) => <td key={n} className="mono">{x}</td>)}</tr></tbody>
      </table></div>
      <pre className="out" aria-label="The screen">{s.out.length ? s.out.join("\n") : <span className="none">The screen is still empty.</span>}</pre>
    </>
  );
}
export function StepLabRs({ program = "carry" }: { program?: "carry" | "count" }) {
  const [c, setC] = useState<CarryRs>({ waiting: 360, cond: "<", forget: false });
  const [b, setB] = useState<BugRs>("short");
  const [won, setWon] = useState<Won>(new Set());
  const p = program === "carry" ? carrySteps(c) : countSteps(b);
  const ended = () => setWon((w) => {
    const n = new Set(w);
    if (program === "count") n.add(b);
    else if (p.endless) n.add("never");
    else if (c.cond === "<" && c.waiting === 360) n.add("three");
    else if (p.steps.at(-1)!.out[0]?.startsWith("4 trips")) n.add("extra");
    return n;
  });
  const goals = program === "carry" ? CARRY_GOALS : COUNT_GOALS;
  const key = program === "carry" ? JSON.stringify(c) : b;
  return (
    <section className="box turn lab" aria-label="Step through the loop">
      <div className="head"><span>Step through the loop</span>{count(won, goals)}</div>
      <div className="pad">
        <p className="lead-in">Before each press of Next, say which line comes next and what changes in the table.</p>
        {program === "carry" ? <>
          {pick("people waiting:", [300, 360] as const, c.waiting, (waiting) => setC({ ...c, waiting }))}
          {pick("question:", ["<", "<=", "!="] as const, c.cond, (cond) => setC({ ...c, cond }))}
          <div className="row"><button type="button" className="btn" aria-pressed={c.forget} onClick={() => setC({ ...c, forget: !c.forget })}>Forget carried += 120: {c.forget ? "on" : "off"}</button></div>
        </> : pick("version:", BUGS_RS.map(([x]) => x), b, setB, (x) => BUGS_RS.find(([y]) => y === x)![1])}
        <Stepper key={key} p={p} onEnd={ended} label="The program, with the line that runs next" />
        <Goals items={goals} won={won} />
      </div>
    </section>
  );
}

/* ---------- for and ranges: which numbers does a range give? ---------- */
export interface RangeRs { from: number; to: number; inclusive: boolean; rev: boolean; step: number }
export const rangeText = (r: RangeRs) => { const base = `${r.from}${r.inclusive ? "..=" : ".."}${r.to}`; const x = r.rev ? `(${base}).rev()` : r.step > 1 ? `(${base})` : base; return r.step > 1 ? `${x}.step_by(${r.step})` : x; };
export const rangeProgram = (r: RangeRs) => main([`for trip in ${rangeText(r)} {`, '    print!("{} ", trip);', "}", "println!();"]);
export function rangeRs(r: RangeRs): number[] {
  const all: number[] = [];
  for (let i = r.from; r.inclusive ? i <= r.to : i < r.to; i++) all.push(i);
  if (r.rev) all.reverse();
  return all.filter((_, i) => i % r.step === 0);
}
const RANGE_GOALS = [["one-to-five", "Make the loop show exactly 1 2 3 4 5, in two different ways."], ["none", "Make a loop that runs zero times."], ["down", "Count down from 5 to 1."], ["odd", "Show only 1 3 5 7 9."]] as const;
export function RangeLabRs() {
  const [r, setR] = useState<RangeRs>({ from: 0, to: 5, inclusive: false, rev: false, step: 1 });
  const [won, setWon] = useState<Won>(new Set());
  const [ways, setWays] = useState<Set<string>>(new Set());
  const change = (p: Partial<RangeRs>) => {
    const n = { ...r, ...p, ...(p.rev ? { step: 1 } : p.step && p.step > 1 ? { rev: false } : {}) }, got = rangeRs(n).join(" ");
    setR(n);
    const w = got === "1 2 3 4 5" ? new Set(ways).add(rangeText(n)) : ways;
    setWays(w);
    setWon((x) => { const s = new Set(x); if (w.size >= 2) s.add("one-to-five"); if (!got) s.add("none"); if (got === "5 4 3 2 1") s.add("down"); if (got === "1 3 5 7 9") s.add("odd"); return s; });
  };
  const got = rangeRs(r);
  return (
    <section className="box turn lab" aria-label="Build a range">
      <div className="head"><span>Build a range</span>{count(won, RANGE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Build the range of a for loop. Before each change, say which numbers the loop will show.</p>
        {pick("start:", [0, 1, 2, 5], r.from, (from) => change({ from }))}
        {pick("end:", [0, 1, 5, 6, 9, 10], r.to, (to) => change({ to }))}
        <div className="row" role="group" aria-label="Kind of range">
          <button type="button" className="btn mono" aria-pressed={!r.inclusive} onClick={() => change({ inclusive: false })}>..</button>
          <button type="button" className="btn mono" aria-pressed={r.inclusive} onClick={() => change({ inclusive: true })}>..=</button>
          <button type="button" className="btn mono" aria-pressed={r.rev} onClick={() => change({ rev: !r.rev })}>.rev()</button>
        </div>
        {pick("step_by:", [1, 2, 3], r.step, (step) => change({ step }))}
        <CodeView code={rangeProgram(r)} language="rust" label="The program" />
        <pre className="out" aria-live="polite">{got.length ? got.join(" ") : <span className="none">Nothing. The loop runs zero times.</span>}</pre>
        <p className="lab-says">{got.length} {got.length === 1 ? "round" : "rounds"}. {r.inclusive ? `..= includes the end, ${r.to}.` : `.. stops before the end: ${r.to} itself is not part of it.`}{r.rev ? " .rev() gives the same numbers backwards." : ""}{r.step > 1 ? ` step_by(${r.step}) keeps the first number, then every ${r.step === 2 ? "second" : "third"} one.` : ""}</p>
        <Goals items={RANGE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- break and continue: which rounds run? ---------- */
export interface BreakRs { at: number; word: "continue" | "break" }
export const breakProgram = (b: BreakRs) => main(["for trip in 1..=6 {", `    if trip == ${b.at} {`, `        ${b.word};`, "    }", '    println!("Trip {} sails", trip);', "}", 'println!("Day over");']);
export function breakRs(b: BreakRs): string[] {
  const out: string[] = [];
  for (let trip = 1; trip <= 6; trip++) { if (trip === b.at) { if (b.word === "break") break; continue; } out.push(`Trip ${trip} sails`); }
  return [...out, "Day over"];
}
const BREAK_GOALS = [["skip", "Cancel only trip 4."], ["three", "End the day after trip 3."], ["nothing", "Let no ferry sail at all."], ["last", "Find two programs that show the same screen."]] as const;
export function BreakLabRs() {
  const [b, setB] = useState<BreakRs>({ at: 4, word: "continue" });
  const [won, setWon] = useState<Won>(new Set());
  const [screens, setScreens] = useState<Record<string, string>>({});
  const change = (n: BreakRs) => {
    setB(n);
    const out = breakRs(n).join("\n"), k = `${n.word} ${n.at}`;
    const s = { ...screens, [k]: out };
    setScreens(s);
    setWon((x) => { const w = new Set(x); if (n.word === "continue" && n.at === 4) w.add("skip"); if (n.word === "break" && n.at === 4) w.add("three"); if (n.word === "break" && n.at === 1) w.add("nothing"); if (Object.entries(s).some(([a, x1]) => Object.entries(s).some(([c, x2]) => a !== c && x1 === x2))) w.add("last"); return w; });
  };
  const out = breakRs(b);
  return (
    <section className="box turn lab" aria-label="Skip a round or stop the loop">
      <div className="head"><span>Skip a round or stop the loop</span>{count(won, BREAK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the trip and the word. Before you look, say which trips sail.</p>
        {pick("at trip:", [1, 2, 3, 4, 5, 6], b.at, (at) => change({ ...b, at }))}
        {pick("word:", ["continue", "break"] as const, b.word, (word) => change({ ...b, word }))}
        <CodeView code={breakProgram(b)} language="rust" label="The program" />
        <pre className="out" aria-live="polite">{out.join("\n")}</pre>
        <p className="lab-says">{b.word === "continue" ? `continue skips the rest of round ${b.at} and goes on with the next trip.` : `break leaves the loop at once in round ${b.at}. The program goes on after the loop.`} Day over always appears: it stands after the loop.</p>
        <Goals items={BREAK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Loops inside loops: rows and columns ---------- */
export interface GridRs { ports: number; trips: number; shape: "full" | "triangle" | "break" | "label" }
export function gridProgram(g: GridRs) {
  const stop = g.shape === "break" || g.shape === "label" ? ["        if port == 2 && trip == 2 {", `            ${g.shape === "label" ? "break 'ports" : "break"};`, "        }"] : [];
  return main([`${g.shape === "label" ? "'ports: " : ""}for port in 1..=${g.ports} {`, `    for trip in ${g.shape === "triangle" ? "1..=port" : `1..=${g.trips}`} {`, ...stop, '        print!("{}.{} ", port, trip);', "    }", "    println!();", "}"]);
}
export function gridRs(g: GridRs): string[] {
  const rows: string[] = [];
  outer: for (let port = 1; port <= g.ports; port++) {
    let row = "";
    for (let trip = 1; trip <= (g.shape === "triangle" ? port : g.trips); trip++) {
      if (port === 2 && trip === 2 && g.shape === "break") break;
      if (port === 2 && trip === 2 && g.shape === "label") { rows.push(row); break outer; }
      row += `${port}.${trip} `;
    }
    rows.push(row);
  }
  return rows;
}
const GRID_GOALS = [["twelve", "Make the inner block run exactly 12 times."], ["triangle", "Build a triangle: one more on each line."], ["label", "Stop both loops at once."]] as const;
export function GridLabRs() {
  const [g, setG] = useState<GridRs>({ ports: 3, trips: 2, shape: "full" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (p: Partial<GridRs>) => {
    const n = { ...g, ...p };
    setG(n);
    const cells = gridRs(n).join("").trim().split(/\s+/).filter(Boolean).length;
    setWon((x) => { const w = new Set(x); if (cells === 12) w.add("twelve"); if (n.shape === "triangle" && n.ports >= 3) w.add("triangle"); if (n.shape === "label" && n.ports >= 3) w.add("label"); return w; });
  };
  const rows = gridRs(g);
  const cells = rows.join("").trim().split(/\s+/).filter(Boolean).length;
  return (
    <section className="box turn lab" aria-label="A loop inside a loop">
      <div className="head"><span>A loop inside a loop</span>{count(won, GRID_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The outer loop goes through the ports. For each port, the inner loop goes through all its trips. Say how many pairs appear before you look.</p>
        {pick("ports:", [1, 2, 3, 4], g.ports, (ports) => change({ ports }))}
        {pick("trips:", [1, 2, 3, 4], g.trips, (trips) => change({ trips }))}
        {pick("shape:", ["full", "triangle", "break", "label"] as const, g.shape, (shape) => change({ shape }), (s) => ({ full: "every trip", triangle: "1..=port", break: "break", label: "break 'ports" })[s])}
        <CodeView code={gridProgram(g)} language="rust" label="The program" />
        <pre className="out" aria-live="polite">{rows.map((r) => r.trimEnd()).join("\n")}</pre>
        <p className="lab-says">The inner block ran {cells} {cells === 1 ? "time" : "times"}. {g.shape === "full" ? `${g.ports} ports times ${g.trips} trips.` : g.shape === "triangle" ? "The inner range uses port, so each line is one longer." : g.shape === "break" ? "break ends only the inner loop. The outer loop goes on with the next port." : "break 'ports names the outer loop, so both loops end at once. The println!() of that line never runs."}</p>
        <Goals items={GRID_GOALS} won={won} />
      </div>
    </section>
  );
}
