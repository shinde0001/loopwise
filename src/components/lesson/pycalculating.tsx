"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Calculating". The rules are exported, so they can be compared with real Python. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => { const g = goals.filter((x): x is string => !!x); if (g.length) set((w) => new Set([...w, ...g])); };
/** Writes a float the way Python does, for the small numbers of these parts. */
export const pyFloat = (n: number) => (Number.isInteger(n) ? `${n}.0` : String(n));

/* ---------- / and // and %: bikes on a van ---------- */
export const loadVans = (bikes: number, places: number) => ({ exact: pyFloat(bikes / places), full: Math.floor(bikes / places), left: bikes % places });
export const vanGoals = (bikes: number, places: number): (string | false)[] => {
  const r = loadVans(bikes, places);
  return [bikes > 0 && r.left === 0 && "even", bikes > 0 && r.full === 0 && "none", places === 8 && r.left === 7 && "most", r.exact.endsWith(".5") && "half"];
};
const VAN_GOALS = [["even", "Fill every van, so that no bike is left over."], ["none", "Let // give 0, although there are bikes."], ["most", "Vans with 8 places: leave as many bikes over as possible."], ["half", "Make / show a number that ends in .5. How many bikes are left over then?"]] as const;

export function VanLabPy() {
  const [s, setS] = useState({ bikes: 17, places: 5 });
  const [won, setWon] = useState(new Set<string>());
  const r = loadVans(s.bikes, s.places);
  const change = (bikes: number, places: number) => { setS({ bikes, places }); add(setWon, vanGoals(bikes, places)); };
  const rows = Array.from({ length: r.full + (r.left ? 1 : 0) }, (_, i) => (i < r.full ? s.places : r.left));
  return (
    <section className="box turn lab" aria-label="Load the vans">
      <div className="head"><span>Load the vans</span>{count(won, VAN_GOALS)}</div>
      <div className="pad">
        <div className="row"><button type="button" className="btn" aria-label="One bike less" disabled={s.bikes <= 0} onClick={() => change(s.bikes - 1, s.places)}>-</button><span className="mono">bikes = {s.bikes}</span><button type="button" className="btn" aria-label="One bike more" disabled={s.bikes >= 24} onClick={() => change(s.bikes + 1, s.places)}>+</button></div>
        <div className="row" style={{ marginTop: "0.6rem" }}><button type="button" className="btn" aria-label="One place less" disabled={s.places <= 3} onClick={() => change(s.bikes, s.places - 1)}>-</button><span className="mono">places = {s.places}</span><button type="button" className="btn" aria-label="One place more" disabled={s.places >= 8} onClick={() => change(s.bikes, s.places + 1)}>+</button></div>
        <div className="cells" role="img" aria-label={`${r.full} full vans, ${r.left} bikes left over`} style={{ marginTop: "1.1rem" }}>
          {rows.map((n, i) => <div key={i} style={{ display: "grid", gridTemplateColumns: "repeat(8, minmax(0, 1fr))" }}>{Array.from({ length: n }, (_, k) => <span key={k} style={{ width: "auto" }} className={i < r.full ? "done" : "now"}>{i < r.full ? i + 1 : "?"}</span>)}</div>)}
        </div>
        <div className="two-places calc-gap"><div><span className="mono">bikes // places</span><Flap text={String(r.full)} /></div><div><span className="mono">bikes % places</span><Flap text={String(r.left)} /></div></div>
        <p className="lab-says" aria-live="polite">{`${r.full} ${r.full === 1 ? "van is" : "vans are"} full, and ${r.left} ${r.left === 1 ? "bike is" : "bikes are"} left over. Check: ${r.full} * ${s.places} + ${r.left} is ${s.bikes}. With one slash, bikes / places is ${r.exact}.`}</p>
        <Goals items={VAN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Exchanging two values: every line acts at once ---------- */
export const SWAP_LINES = ["left = right", "right = left", "spare = left", "left = spare", "right = spare", "left, right = right, left"] as const;
export interface Hooks { left: number; right: number; spare: number | null }
export const HOOKS: Hooks = { left: 42, right: 7, spare: null };
/** Carries out one line. null means: Python stops with a NameError, because spare has no value yet. */
export function hang(h: Hooks, line: string): Hooks | null {
  switch (line) {
    case "left = right": return { ...h, left: h.right };
    case "right = left": return { ...h, right: h.left };
    case "spare = left": return { ...h, spare: h.left };
    case "left = spare": return h.spare === null ? null : { ...h, left: h.spare };
    case "right = spare": return h.spare === null ? null : { ...h, right: h.spare };
    default: return { ...h, left: h.right, right: h.left };
  }
}
export const swapGoals = (h: Hooks, lines: readonly string[]): (string | false)[] => {
  const swapped = h.left === HOOKS.right && h.right === HOOKS.left, both = lines.some((x) => x.includes(","));
  return [h.left === h.right && h.spare !== HOOKS.left + HOOKS.right - h.left && "lost", swapped && !both && "three", swapped && lines.length === 1 && "one"];
};
const SWAP_GOALS = [["lost", "Lose one of the two numbers, so that no name refers to it any more."], ["three", "Exchange the two numbers with the help of spare."], ["one", "Exchange them with a single line."]] as const;

export function SwapLabPy() {
  const [h, setH] = useState<Hooks>(HOOKS);
  const [lines, setLines] = useState<string[]>([]);
  const [say, setSay] = useState("left is 42 and right is 7. Which line do you want to run first?");
  const [won, setWon] = useState(new Set<string>());
  const [stopped, setStopped] = useState(false);
  const run = (line: string) => {
    const next = hang(h, line), all = [...lines, line];
    setLines(all);
    if (!next) { setStopped(true); return setSay("NameError: name 'spare' is not defined. Nobody has given spare a value yet, so the program stops here."); }
    setH(next); add(setWon, swapGoals(next, all));
    const gone = [HOOKS.left, HOOKS.right].filter((v) => next.left !== v && next.right !== v && next.spare !== v);
    setSay(next.left === HOOKS.right && next.right === HOOKS.left ? "Exchanged. Both numbers are still there, and each has changed its side."
      : gone.length ? `No name refers to ${gone[0]} any more. The program cannot get it back.`
      : `Now left is ${next.left}, right is ${next.right}${next.spare === null ? "" : `, and spare is ${next.spare}`}.`);
  };
  return (
    <section className="box turn lab" aria-label="Exchange the hooks">
      <div className="head"><span>Exchange the hooks</span>{count(won, SWAP_GOALS)}</div>
      <div className="pad">
        <div className="two-places" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>{(["left", "right", "spare"] as const).map((n) => <div key={n}><span className="mono">{n}</span><Flap text={h[n] === null ? " " : String(h[n])} /></div>)}</div>
        <div className="moves" role="group" aria-label="Lines to run">{SWAP_LINES.map((x) => <button key={x} type="button" className="btn" disabled={stopped || lines.length >= 6} onClick={() => run(x)}>{x}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <pre tabIndex={0} className="codeview" aria-label="Your program so far"><code>{["left = 42", "right = 7", ...lines].join("\n")}</code></pre>
        <div className="row" style={{ margin: "0.9rem 0" }}><button type="button" className="btn quiet" onClick={() => { setH(HOOKS); setLines([]); setStopped(false); setSay("left is 42 and right is 7 again."); }}>Start over</button></div>
        <Goals items={SWAP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- round and int: where does the number go? ---------- */
/** round(x) of Python for x >= 0: the nearest whole number, and from the exact middle to the even one. */
export function pyRound(x: number) {
  const low = Math.floor(x), over = x - low;
  return over < 0.5 ? low : over > 0.5 ? low + 1 : low % 2 === 0 ? low : low + 1;
}
export const roundGoals = (x: number): (string | false)[] => {
  const half = x % 1 === 0.5, r = pyRound(x);
  return [r !== Math.trunc(x) && "differ", half && r < x && "down", half && r > x && "up", x > 0 && r === 0 && "zero"];
};
const ROUND_GOALS = [["differ", "Find a number where int and round give different results."], ["up", "Find a number in the exact middle that goes up."], ["down", "Find a number in the exact middle that goes down."], ["zero", "Find a price above 0 that round turns into 0. How large can it be?"]] as const;

export function RoundLabPy() {
  const [tenths, setTenths] = useState(23);
  const [won, setWon] = useState(new Set<string>());
  const x = tenths / 10, low = Math.floor(x), r = pyRound(x);
  const go = (by: number) => { const t = Math.min(99, Math.max(0, tenths + by)); setTenths(t); add(setWon, roundGoals(t / 10)); };
  const say = x === low ? `${pyFloat(x)} is already whole, so there is nothing to round.`
    : x % 1 === 0.5 ? `${x} lies exactly in the middle between ${low} and ${low + 1}. round takes the even one: ${r}. int cuts, so it gives ${low}.`
    : `${x} lies between ${low} and ${low + 1}, and ${r} is nearer. int does not look for the nearest: it cuts and gives ${low}.`;
  return (
    <section className="box turn lab" aria-label="Cut or round">
      <div className="head"><span>Cut or round</span>{count(won, ROUND_GOALS)}</div>
      <div className="pad">
        <p className="mono" style={{ fontSize: "1.4rem", margin: "0 0 0.8rem" }}>x = {pyFloat(x)}</p>
        <div className="row" role="group" aria-label="Change x">{([[-10, "-1", "Take 1 away"], [-1, "-0.1", "Take 0.1 away"], [1, "+0.1", "Add 0.1"], [10, "+1", "Add 1"]] as const).map(([by, t, label]) => <button key={t} type="button" className="btn mono" aria-label={label} onClick={() => go(by)}>{t}</button>)}</div>
        <div className="two-places calc-gap"><div><span className="mono">int(x)</span><Flap text={String(Math.trunc(x))} /></div><div><span className="mono">round(x)</span><Flap text={String(r)} /></div></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={ROUND_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Order of calculation: press the operator that comes next ---------- */
export const LINES_PY = ["20 + 40 / 2", "(20 + 40) / 2", "100 - 30 - 20", "100 + 8 * 35", "24 / 4 * 2", "2 * 3 ** 2", "135 // 60 * 60 + 15", "(100 + 8 * 35) * 2 // 3"] as const;
export const signs = (line: string): string[] => line.match(/\d+(?:\.\d+)?|\*\*|\/\/|[-+*/%()]/g) ?? [];
const power: Record<string, number> = { "+": 1, "-": 1, "*": 2, "/": 2, "//": 2, "%": 2, "**": 3 };
/** The place of the operator that Python calculates next, or -1 when only one number is left. */
export function nextSign(t: readonly string[]) {
  const wait: number[] = [];
  for (let i = 0; i <= t.length; i++) {
    const s = t[i], top = wait.at(-1);
    if (s === "(") wait.push(i);
    else if (s === undefined || s === ")") { if (top !== undefined && t[top] !== "(") return top; wait.pop(); }
    else if (power[s]) {
      if (top !== undefined && t[top] !== "(" && (power[t[top]] > power[s] || (power[t[top]] === power[s] && s !== "**"))) return top;
      wait.push(i);
    }
  }
  return -1;
}
export function calc(a: string, op: string, b: string) {
  const x = Number(a), y = Number(b);
  const r = op === "+" ? x + y : op === "-" ? x - y : op === "*" ? x * y : op === "/" ? x / y : op === "//" ? Math.floor(x / y) : op === "%" ? x % y : x ** y;
  return op === "/" || a.includes(".") || b.includes(".") ? pyFloat(r) : String(r);
}
/** Puts the result in the place of the three signs, and takes parentheses away that hold only a number. */
export function reduce(t: readonly string[], i: number) {
  const next = [...t];
  next.splice(i - 1, 3, calc(t[i - 1], t[i], t[i + 1]));
  while (next[i - 2] === "(" && next[i] === ")") { next.splice(i, 1); next.splice(i - 2, 1); i--; }
  return next;
}
export function whyNot(t: readonly string[], i: number) {
  if (t[i - 1] === ")" || t[i + 1] === "(") return "One side of it stands in parentheses, and that part is not ready yet.";
  const before = power[t[i - 2]] ?? 0, after = power[t[i + 2]] ?? 0, me = power[t[i]];
  if (before > me || after > me) return `${before > me ? t[i - 2] : t[i + 2]} is stronger than ${t[i]}, so it takes the number between them first.`;
  if (before === me) return `${t[i - 2]} and ${t[i]} are equally strong. Then Python goes from left to right.`;
  return "Another part has to be calculated before it. Look at the parentheses, and then from left to right.";
}
const NAMES: Record<string, string> = { "+": "plus", "-": "minus", "*": "times", "/": "divided by", "//": "whole division by", "%": "rest of division by", "**": "to the power of" };

export function NextSignPy() {
  const [at, setAt] = useState(0);
  const [t, setT] = useState<string[]>(() => signs(LINES_PY[0]));
  const [say, setSay] = useState("Press the operator that Python calculates first.");
  const [solved, setSolved] = useState(new Set<number>());
  const go = (i: number) => { setAt(i); setT(signs(LINES_PY[i])); setSay("Press the operator that Python calculates first."); };
  const pick = (i: number) => {
    if (i !== nextSign(t)) return setSay(`Not yet. ${whyNot(t, i)}`);
    const next = reduce(t, i), done = next.length === 1;
    setT(next); setSay(`${t[i - 1]} ${t[i]} ${t[i + 1]} is ${calc(t[i - 1], t[i], t[i + 1])}.${done ? " That is the value of the whole line." : ""}`);
    if (done) setSolved((s) => new Set(s).add(at));
  };
  return (
    <section className="box turn lab" aria-label="What does Python calculate next?">
      <div className="head"><span>What does Python calculate next?</span><small className="muted">{solved.size} of {LINES_PY.length} solved</small></div>
      <div className="pad">
        <p className="mono sum-original">{at + 1}. {LINES_PY[at]}</p>
        <div className="sum" role="group" aria-label="What is left to calculate">{t.map((s, i) => (power[s] ? <button key={i} type="button" className="btn mono" aria-label={NAMES[s]} onClick={() => pick(i)}>{s}</button> : <span key={i} className={/\d/.test(s) ? "sum-number" : ""}>{s}</span>))}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row"><button type="button" className="btn" disabled={at === 0} onClick={() => go(at - 1)}>Back</button><button type="button" className={`btn${t.length === 1 ? " main" : ""}`} disabled={at === LINES_PY.length - 1} onClick={() => go(at + 1)}>Next line</button><button type="button" className="btn quiet" onClick={() => go(at)}>Start over</button></div>
      </div>
    </section>
  );
}
