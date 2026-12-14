"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Calculating". The rules are exported, so they can be tested.
   They must give what C gives for int: cut towards zero, and a remainder with the sign of the left value. */

export const cDiv = (a: number, b: number) => Math.trunc(a / b) + 0;
export const cRest = (a: number, b: number) => (a % b) + 0;
const wholeNumber = (t: string) => /^-?\d{1,6}$/.test(t);
const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: string[]) => { if (goals.length) set((w) => new Set([...w, ...goals])); };

/* ---------- Division: pay an amount with real notes ---------- */
type Note = 50 | 20 | 10;
export const payWith = (rest: number, note: Note) => ({ notes: cDiv(rest, note), rest: cRest(rest, note) });
export function payGoals(amount: number, paid: readonly Note[], rest: number): string[] {
  const sum = paid.reduce((s, n) => s + n, 0);
  if (sum + rest !== amount) return [];
  return [
    amount === 280 && rest === 0 && paid.length === 7 && "280",
    amount === 60 && rest === 0 && paid.length === 3 && paid.every((n) => n === 20) && "60",
    rest > 0 && rest < 10 && paid.length > 0 && "rest",
  ].filter((x): x is string => !!x);
}
const PAY_GOALS = [["280", "Pay 280 with as few notes as possible."], ["60", "Pay 60 with three equal notes."], ["rest", "Choose an amount that leaves a rest no note can pay."]] as const;

export function NoteDispenser() {
  const [text, setText] = useState("280");
  const [paid, setPaid] = useState<Note[]>([]);
  const [rest, setRest] = useState(280);
  const [say, setSay] = useState("The rest is 280. Which notes should come out first?");
  const [won, setWon] = useState(new Set<string>());
  const valid = /^\d{1,3}$/.test(text);
  const start = (t: string) => {
    setText(t); setPaid([]);
    if (/^\d{1,3}$/.test(t)) { setRest(Number(t)); setSay(`The rest is ${Number(t)}. Which notes should come out first?`); }
  };
  const pay = (note: Note) => {
    const r = payWith(rest, note), next = [...paid, ...Array<Note>(r.notes).fill(note)];
    setPaid(next); setRest(r.rest);
    setSay(`${rest} / ${note} is ${r.notes}, so ${r.notes === 0 ? "no note comes" : r.notes === 1 ? "one note comes" : `${r.notes} notes come`} out. ${rest} % ${note} is ${r.rest}, and that is the new rest.`);
    add(setWon, payGoals(Number(text), next, r.rest));
  };
  return (
    <section className="box turn lab" aria-label="Note dispenser">
      <div className="head"><span>Note dispenser</span>{count(won, PAY_GOALS)}</div>
      <div className="pad">
        <label>The customer wants <input type="text" inputMode="numeric" className="mono" value={text} maxLength={3} autoComplete="off" onChange={(e) => start(e.target.value.trim())} /></label>
        <div className="row pay-keys" role="group" aria-label="Notes">{([50, 20, 10] as const).map((n) => <button key={n} type="button" className="btn" disabled={!valid || rest === 0} onClick={() => pay(n)}>Pay with {n}s</button>)}<button type="button" className="btn quiet" onClick={() => start(text)}>Start over</button></div>
        <div className="two-places"><div><span>Notes paid out</span><Flap text={String(paid.length)} /></div><div><span>Rest</span><Flap text={valid ? String(rest) : "?"} /></div></div>
        <div className="notes" role="img" aria-label={paid.length ? `Notes: ${paid.join(", ")}` : "No notes yet"}>{paid.map((n, i) => <Flap key={i} text={String(n)} />)}</div>
        <p className="lab-says" aria-live="polite">{!valid ? "Type a whole number from 0 to 999." : say}</p>
        <Goals items={PAY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Division: the two results, also for negative values and for 0 ---------- */
export function divide(a: number, b: number): { whole: string; rest: string; say: string; goals: string[] } {
  if (b === 0) return { whole: "none", rest: "none", say: "How often does 0 fit into a number? There is no answer. In C, this is undefined behaviour, for / and for %.", goals: ["zero"] };
  const q = cDiv(a, b), r = cRest(a, b), p = (n: number) => (n < 0 ? `(${n})` : String(n));
  return {
    whole: String(q), rest: String(r),
    say: `Check: ${p(q)} * ${p(b)} + ${p(r)} is ${a}. ${r === 0 ? "Nothing is left." : r < 0 ? "The left number is negative, so the rest is negative too." : "The rule works."}`,
    goals: [r === 0 && "even", q === 0 && a !== 0 && "small", r < 0 && "minus"].filter((x): x is string => !!x),
  };
}
const DIVIDE_GOALS = [["even", "Find two numbers that leave no rest."], ["small", "Make a / b show 0, although a is not 0."], ["minus", "Get a negative rest."], ["zero", "Find the one value that b must never have."]] as const;

export function DivisionLab() {
  const [a, setA] = useState("17");
  const [b, setB] = useState("5");
  const [won, setWon] = useState(new Set<string>());
  const good = wholeNumber(a) && wholeNumber(b);
  const r = good ? divide(Number(a), Number(b)) : { whole: "?", rest: "?", say: "Type two whole numbers. A minus in front is allowed.", goals: [] };
  const change = (x: string, y: string) => { setA(x); setB(y); if (wholeNumber(x) && wholeNumber(y)) add(setWon, divide(Number(x), Number(y)).goals); };
  return (
    <section className="box turn lab" aria-label="Division lab">
      <div className="head"><span>Division lab</span>{count(won, DIVIDE_GOALS)}</div>
      <div className="pad">
        <div className="row"><label>a <input type="text" className="mono long" value={a} maxLength={7} autoComplete="off" onChange={(e) => change(e.target.value.trim(), b)} /></label><label>b <input type="text" className="mono long" value={b} maxLength={7} autoComplete="off" onChange={(e) => change(a, e.target.value.trim())} /></label></div>
        <div className="two-places calc-gap"><div><span className="mono">a / b</span><Flap text={r.whole} /></div><div><span className="mono">a % b</span><Flap text={r.rest} /></div></div>
        <p className="lab-says" aria-live="polite">{r.say}</p>
        <Goals items={DIVIDE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Increment: what happens to i, and what the calculation around it receives ---------- */
type Two = { i: number; n: number };
export const STEPS_OF_I = [
  { code: "i++;", run: ({ i, n }: Two) => ({ i: i + 1, n }), say: ({ i }: Two) => `i goes from ${i} to ${i + 1}. Nobody uses the value of i++ here, so ++i; would do the same.` },
  { code: "n = i++;", run: ({ i }: Two) => ({ i: i + 1, n: i }), say: ({ i }: Two) => `n receives the old value, ${i}. And i becomes ${i + 1}.` },
  { code: "n = ++i;", run: ({ i }: Two) => ({ i: i + 1, n: i + 1 }), say: ({ i }: Two) => `i becomes ${i + 1}, and n receives the new value, ${i + 1}.` },
  { code: "n = i--;", run: ({ i }: Two) => ({ i: i - 1, n: i }), say: ({ i }: Two) => `n receives the old value, ${i}. And i becomes ${i - 1}.` },
  { code: "i += n;", run: ({ i, n }: Two) => ({ i: i + n, n }), say: ({ i, n }: Two) => `i becomes ${i} + ${n}, so ${i + n}. n stays the same.` },
  { code: "i /= 2;", run: ({ i, n }: Two) => ({ i: cDiv(i, 2), n }), say: ({ i }: Two) => `i becomes ${i} / 2, so ${cDiv(i, 2)}. Both are whole numbers, so the rest is cut off.` },
] as const;
export const stepGoals = (now: Two, code: string): string[] => [
  code === "n = i++;" && now.n === now.i - 1 && "old", code === "n = ++i;" && now.n === now.i && "new",
  now.i === 20 && "20", now.i === 0 && now.n === 1 && "01",
].filter((x): x is string => !!x);
const STEP_GOALS = [["new", "Make i one larger, and let n receive the new value."], ["old", "Make i one larger, and let n receive the old value."], ["20", "A small puzzle: make i hold exactly 20."], ["01", "A harder one: i holds 0 and n holds 1."]] as const;

export function CounterLab() {
  const first = { i: 5, n: 0 };
  const [p, setP] = useState<Two>(first);
  const [say, setSay] = useState("i holds 5 and n holds 0. Guess both values before you choose an order.");
  const [won, setWon] = useState(new Set<string>());
  const full = Math.abs(p.i) > 1e6;
  const run = (k: number) => { const s = STEPS_OF_I[k], next = s.run(p); setP(next); setSay(s.say(p)); add(setWon, stepGoals(next, s.code)); };
  return (
    <section className="box turn" aria-label="Counter lab">
      <div className="head"><span>Counter lab</span>{count(won, STEP_GOALS)}</div>
      <div className="pad">
        <div className="two-places">{(["i", "n"] as const).map((x) => <div key={x}><span className="mono">{x}</span><Flap text={String(p[x])} /></div>)}</div>
        <div className="moves" role="group" aria-label="Orders">{STEPS_OF_I.map((s, k) => <button key={s.code} type="button" className="btn mono" disabled={full} onClick={() => run(k)}>{s.code}</button>)}</div>
        <p className="lab-says" aria-live="polite">{full ? "That is enough for a small counter. Start over." : say}</p>
        <button type="button" className="btn quiet" onClick={() => { setP(first); setSay("i holds 5 and n holds 0 again."); }}>Start over</button>
        <Goals items={STEP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Mixed types: the two values decide how C calculates, the place on the left does not ---------- */
export const LEFT = ["7", "7.0", "8", "(double)7"] as const;
export const RIGHT = ["2", "2.0"] as const;
export type Place = "int" | "double";
const typeOf = (t: string): Place => (/\.|double/.test(t) ? "double" : "int");
const show = (n: number, t: Place) => (t === "double" ? n.toFixed(1) : String(n));
export function mix(left: string, right: string, place: Place) {
  const a = Number(left.replace("(double)", "")), b = Number(right);
  const type: Place = typeOf(left) === "double" || typeOf(right) === "double" ? "double" : "int";
  const result = type === "double" ? a / b : cDiv(a, b);
  const kept = place === "int" ? Math.trunc(result) + 0 : result;
  const exact = a / b;
  const how = type === "int" ? "Both values are int, so C calculates with int." : typeOf(left) === typeOf(right) ? "Both values are double, so C calculates with double." : "One value is a double, so the other one becomes a double first.";
  const lost = exact === kept ? "Nothing is lost." : result !== exact ? `The half is lost in the calculation${place === "double" ? ", and the double on the left comes too late" : ""}.` : "The calculation was right. The half is lost when the result is stored in an int.";
  return { type, result: show(result, type), kept: show(kept, place), say: `${how} ${lost}`,
    goals: [exact !== result && place === "double" && "late", exact === result && kept !== exact && "store", kept === 3.5 && "keep", left.startsWith("(") && kept === 3.5 && right === "2" && "cast"].filter((x): x is string => !!x) };
}
const MIX_GOALS = [["late", "Lose the half, although the place is a double."], ["store", "Calculate 3.5, and lose the half only when it is stored."], ["keep", "Get 3.5 into the place."], ["cast", "Get 3.5 with a cast on the left and the plain 2 on the right."]] as const;

export function MixLab() {
  const [l, setL] = useState<string>("8");
  const [r, setR] = useState<string>("2");
  const [p, setP] = useState<Place>("double");
  const [won, setWon] = useState(new Set<string>());
  const m = mix(l, r, p);
  const change = (x: string, y: string, z: Place) => { setL(x); setR(y); setP(z); add(setWon, mix(x, y, z).goals); };
  return (
    <section className="box turn lab" aria-label="Type mixer">
      <div className="head"><span>Type mixer</span>{count(won, MIX_GOALS)}</div>
      <div className="pad">
        <div className="line mix-line"><select aria-label="Type of the place" value={p} onChange={(e) => change(l, r, e.target.value as Place)}><option>double</option><option>int</option></select><span>x =</span><select aria-label="Left value" value={l} onChange={(e) => change(e.target.value, r, p)}>{LEFT.map((t) => <option key={t}>{t}</option>)}</select><span>/</span><select aria-label="Right value" value={r} onChange={(e) => change(l, e.target.value, p)}>{RIGHT.map((t) => <option key={t}>{t}</option>)}</select><span>;</span></div>
        <ol className="mix-steps">
          <li><span>1. C calculates with</span><Flap text={m.type} /></li>
          <li><span>2. The result is</span><Flap text={m.result} /></li>
          <li><span>3. The place x keeps</span><Flap text={m.kept} /></li>
        </ol>
        <p className="lab-says" aria-live="polite">{m.say}</p>
        <Goals items={MIX_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Precedence: choose the operator that can be calculated now ---------- */
type Op = "+" | "-" | "*" | "/" | "%";
export type Node =
  | { k: "num"; v: number }
  | { k: "two"; id: number; op: Op; a: Node; b: Node }
  | { k: "minus"; id: number; a: Node }
  | { k: "group"; a: Node };
const strong = (op: Op) => (op === "+" || op === "-" ? 1 : 2);

/** Groups the text exactly as C does: minus sign first, then * / %, then + and -, each from left to right. */
export function parse(text: string): Node {
  const t = text.match(/\d+|[-+*/%()]/g) ?? [];
  let at = 0, id = 0;
  const one = (): Node => {
    const s = t[at++];
    if (s === "-") { const me = id++; return { k: "minus", id: me, a: one() }; }
    if (s === "(") { const a = level(1); if (t[at++] !== ")") throw new Error("A parenthesis is missing"); return { k: "group", a }; }
    if (!s || !/^\d+$/.test(s)) throw new Error("A number is missing");
    return { k: "num", v: Number(s) };
  };
  const level = (n: 1 | 2): Node => {
    const next = () => (n === 1 ? level(2) : one());
    let a = next();
    while (at < t.length && /^[-+*/%]$/.test(t[at]) && strong(t[at] as Op) === n) { const op = t[at++] as Op, me = id++; a = { k: "two", id: me, op, a, b: next() }; }
    return a;
  };
  const tree = level(1);
  if (at !== t.length) throw new Error("There is something left over");
  return tree;
}
const calc = (op: Op, a: number, b: number) => (op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : op === "/" ? cDiv(a, b) : cRest(a, b)) + 0;
export const value = (n: Node): number => (n.k === "num" ? n.v : n.k === "group" ? value(n.a) : n.k === "minus" ? -value(n.a) + 0 : calc(n.op, value(n.a), value(n.b)));

/** The operator that still has to be calculated inside this part, seen from the outside. */
const open = (n: Node): Exclude<Node, { k: "num" } | { k: "group" }> | null => (n.k === "num" ? null : n.k === "group" ? open(n.a) : n);
const find = (n: Node, id: number): Node | null => (n.k === "num" ? null : n.k === "group" ? find(n.a, id) : n.id === id ? n : n.k === "minus" ? find(n.a, id) : find(n.a, id) ?? find(n.b, id));
const put = (n: Node, id: number, v: number): Node => {
  if (n.k === "num") return n;
  if (n.k === "group") { const a = put(n.a, id, v); return a.k === "num" ? a : { ...n, a }; }
  if (n.id === id) return { k: "num", v };
  return n.k === "minus" ? { ...n, a: put(n.a, id, v) } : { ...n, a: put(n.a, id, v), b: put(n.b, id, v) };
};
/** Tries to calculate one operator. It is possible as soon as the values on both sides are ready. */
export function choose(tree: Node, id: number): { ok: boolean; tree: Node; say: string } {
  const n = find(tree, id);
  if (!n || n.k === "num" || n.k === "group") return { ok: false, tree, say: "Choose an operator." };
  for (const part of n.k === "minus" ? [n.a] : [n.a, n.b]) {
    const o = open(part);
    if (!o) continue;
    const name = o.k === "minus" ? "minus sign" : o.op;
    const why = part.k === "group" ? "One side of it stands in parentheses, and that part is not ready yet."
      : o.k === "minus" ? "The minus sign in front of a number belongs to that number, and it binds more strongly."
      : n.k === "two" && strong(o.op) === strong(n.op) ? `${o.op} and ${n.op} are equally strong, so C groups them from left to right. This one needs the result on its left.`
      : `${name} binds more strongly, so this one needs its result first.`;
    return { ok: false, tree, say: `Not yet. ${why}` };
  }
  const v = value(n), p = (x: number) => (x < 0 ? `(${x})` : String(x));
  const done = n.k === "minus" ? `The minus sign makes ${v} out of ${value(n.a)}.` : `${p(value(n.a))} ${n.op} ${p(value(n.b))} is ${v}.`;
  return { ok: true, tree: put(tree, id, v), say: done };
}
/** Every operator that could be calculated now. Often there is more than one. */
export const ready = (n: Node): number[] => (n.k === "num" ? [] : n.k === "group" ? ready(n.a) : [...(n.k === "two" ? [...ready(n.a), ...ready(n.b)] : ready(n.a)), ...(choose(n, n.id).ok ? [n.id] : [])]);

export const SUMS = ["100 + 50 / 2", "100 - 30 - 20", "280 / 50 * 50", "(100 + 50) / 2", "2 * 50 + 3 * 20", "280 - 280 / 50 * 50", "-7 / 2 + 7 % 4"] as const;

function Sum({ n, pick }: { n: Node; pick: (id: number) => void }) {
  if (n.k === "num") return <span className={`sum-number${n.v < 0 ? " below" : ""}`}>{n.v}</span>;
  if (n.k === "group") return <><span>(</span><Sum n={n.a} pick={pick} /><span>)</span></>;
  if (n.k === "minus") return <><button type="button" className="btn mono" aria-label="Minus sign in front" onClick={() => pick(n.id)}>-</button><Sum n={n.a} pick={pick} /></>;
  const names = { "+": "plus", "-": "minus", "*": "times", "/": "divided by", "%": "remainder of division by" };
  return <><Sum n={n.a} pick={pick} /><button type="button" className="btn mono" aria-label={names[n.op]} onClick={() => pick(n.id)}>{n.op}</button><Sum n={n.b} pick={pick} /></>;
}

export function WhoGoesFirst() {
  const [at, setAt] = useState(0);
  const [tree, setTree] = useState<Node>(() => parse(SUMS[0]));
  const [say, setSay] = useState("Choose the operator that C can calculate first.");
  const [solved, setSolved] = useState(new Set<number>());
  const go = (i: number) => { setAt(i); setTree(parse(SUMS[i])); setSay("Choose the operator that C can calculate first."); };
  const done = tree.k === "num";
  const pick = (id: number) => {
    const both = ready(tree).length > 1, r = choose(tree, id);
    setTree(r.tree);
    setSay(r.ok && r.tree.k === "num" ? `${r.say} That is the result of the whole line.` : r.ok && both ? `${r.say} Another operator was ready too. C does not say which of them the computer calculates first.` : r.say);
    if (r.tree.k === "num") setSolved((s) => new Set(s).add(at));
  };
  return (
    <section className="box turn lab" aria-label="Which operator goes first?">
      <div className="head"><span>Which operator goes first?</span><small className="muted">{solved.size} of {SUMS.length} solved</small></div>
      <div className="pad">
        <p className="mono sum-original">{at + 1}. {SUMS[at]}</p>
        <div className="sum" role="group" aria-label="What is left to calculate"><Sum n={tree} pick={pick} /></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row"><button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>Back</button><button type="button" className={`btn${done ? " main" : ""}`} disabled={at === SUMS.length - 1} onClick={() => go(at + 1)}>Next line</button><button type="button" className="btn quiet" onClick={() => go(at)}>Start over</button></div>
      </div>
    </section>
  );
}
