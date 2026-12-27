"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for "Numbers for AI" and "A neural network from scratch". The calculations are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};
const f32 = Math.fround;

/** The three pictures of this level, five by five: # is ink. The label is the digit, the place is the output of the network. */
export const DIGITS = [
  { label: 0, rows: [".###.", "#...#", "#...#", "#...#", ".###."] },
  { label: 1, rows: ["..#..", ".##..", "..#..", "..#..", ".###."] },
  { label: 7, rows: ["#####", "....#", "...#.", "..#..", "..#.."] },
] as const;
export const pixels = (rows: readonly string[]): number[] => rows.join("").split("").map((c) => (c === "#" ? 1 : 0));

/** Five by five squares. Without onPress it is only a picture. */
function Pixels({ x, onPress, label }: { x: readonly number[]; onPress?: (i: number) => void; label: string }) {
  const look = (on: number) => ({ width: "2.5rem", height: "2.5rem", minHeight: 0, minWidth: 0, padding: 0, borderRadius: 3, border: "1.5px solid var(--soft)", background: on ? "var(--ink)" : "var(--panel)" });
  return (
    <div role={onPress ? "group" : "img"} aria-label={label} style={{ display: "grid", gridTemplateColumns: "repeat(5, 2.5rem)", gap: 3 }}>
      {x.map((v, i) => onPress
        ? <button key={i} type="button" aria-pressed={v === 1} aria-label={`Row ${Math.floor(i / 5) + 1}, column ${i % 5 + 1}`} style={{ ...look(v), cursor: "pointer" }} onClick={() => onPress(i)} />
        : <span key={i} style={look(v)} />)}
    </div>
  );
}

/* ---------- Lesson 1: the cut ---------- */
export type Slip = { x: number; y: number };
export const SLIPS: readonly Slip[] = [[5, 1], [7, 1], [6, 1], [8, 1], [12, 0], [11, 0], [14, 0], [12, 0]].map(([x, y]) => ({ x, y }));
export const ODD_SLIP: Slip = { x: 13, y: 1 };
export const mistakesOf = (list: readonly Slip[], cut: number) => list.filter((s) => (s.x < cut ? 1 : 0) !== s.y).length;
/** The first cut from 1 to 25 with the fewest mistakes. */
export function learnCut(list: readonly Slip[]) {
  let best = 1;
  for (let cut = 2; cut <= 25; cut++) if (mistakesOf(list, cut) < mistakesOf(list, best)) best = cut;
  return best;
}
const INK_GOALS = [["hand", "Move the cut to 12, the number a person guessed, and find its mistake."], ["zero", "Find a cut without mistakes by hand."], ["learn", "Let the program find the cut."], ["odd", "Add the thick 1, let the program learn again, and see that a mistake stays."]] as const;
export function InkRuleLabCai() {
  const [cut, setCut] = useState(5);
  const [odd, setOdd] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const list = odd ? [...SLIPS, ODD_SLIP] : SLIPS;
  const wrong = mistakesOf(list, cut);
  const move = (c: number) => { setCut(c); add(setWon, [c === 12 && !odd && "hand", mistakesOf(list, c) === 0 && "zero"]); };
  const learn = () => { setCut(learnCut(list)); add(setWon, ["learn", odd && "odd"]); };
  return (
    <section className="box turn lab" aria-label="Ink rule lab">
      <div className="head"><span>Find the cut</span>{count(won, INK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Below the cut, the rule says 1. From the cut on, it says 0. Slips where the rule is wrong are marked.</p>
        <label>Cut <input type="range" min={1} max={16} value={cut} aria-valuetext={`cut ${cut}, ${wrong} wrong`} onChange={(e) => move(Number(e.target.value))} style={{ width: "min(60vw, 18rem)" }} /> <strong>{cut}</strong></label>
        <ul style={{ listStyle: "none", margin: "0.9rem 0", padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }} aria-label="Slips">
          {list.map((s, i) => {
            const p = s.x < cut ? 1 : 0, bad = p !== s.y;
            return (
              <li key={i} style={{ margin: 0, padding: "0.4rem 0.6rem", borderRadius: 4, border: `2px solid var(${bad ? "--bad" : "--line"})`, background: `var(${bad ? "--bad-wash" : "--good-wash"})`, color: "var(--ink)" }}>
                <strong>{s.x} dark</strong><br />is a {s.y}<br />rule: {p} {bad ? "(wrong)" : ""}
              </li>
            );
          })}
        </ul>
        <div className="row">
          <button type="button" className="btn main" onClick={learn}>Learn from the examples</button>
          <button type="button" className="btn" aria-pressed={odd} onClick={() => setOdd(!odd)}>{odd ? "Remove the thick 1" : "Add a thick 1 with 13 dark squares"}</button>
        </div>
        <p className="lab-says" aria-live="polite">Cut {cut}: {wrong} of {list.length} wrong. {odd && wrong === mistakesOf(list, learnCut(list)) ? "This is the best that a single cut can do here. The rule has only one number, and these examples need more." : wrong === 0 ? "This cut fits all the examples." : "Try another cut."}</p>
        <Goals items={INK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 2: what a float holds ---------- */
/** The 32 bits of a float: sign, exponent and fraction. */
export function floatParts(v: number) {
  const view = new DataView(new ArrayBuffer(4));
  view.setFloat32(0, v);
  const all = view.getUint32(0).toString(2).padStart(32, "0");
  return { sign: all[0], exponent: all.slice(1, 9), fraction: all.slice(9) };
}
/** How far the next larger float is away from |v|. */
export function gapAfter(v: number) {
  const view = new DataView(new ArrayBuffer(4));
  view.setFloat32(0, Math.abs(v));
  const start = view.getFloat32(0);
  view.setUint32(0, view.getUint32(0) + 1);
  return view.getFloat32(0) - start;
}
export const addF = (a: number, b: number) => f32(f32(a) + f32(b));
const plain = (v: number) => {
  const s = v.toFixed(20);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s;
};
const FLOATS = [["0.5", 0.5], ["0.1", 0.1], ["0.625", 0.625], ["1000", 1000], ["16777214", 16777214]] as const;
const FLOAT_GOALS = [["exact", "Find a number that is stored exactly."], ["near", "Find a number that is only stored nearly."], ["stuck", "Add 1 to a number, and see that nothing changes."], ["sign", "Change the sign, and see which bits change."]] as const;
export function FloatLabCai() {
  const [typed, setTyped] = useState<{ text: string; value: number } | null>({ text: "1000", value: 1000 });
  const [v, setV] = useState(1000);
  const [say, setSay] = useState("Choose a number.");
  const [won, setWon] = useState(new Set<string>());
  const choose = (text: string, value: number) => {
    const s = f32(value), same = s === value;
    setTyped({ text, value }); setV(s);
    setSay(same ? `${text} fits exactly.` : `${text} does not fit. This is the nearest number that does.`);
    add(setWon, [same ? "exact" : "near"]);
  };
  const plus = (step: number, name: string) => {
    const next = addF(v, step), stuck = next === v;
    setTyped(null); setV(next);
    setSay(stuck ? `Added ${name}, and nothing changed. The next float is further away than that.` : `Added ${name}, and rounded to the nearest float.`);
    add(setWon, [stuck && step === 1 && "stuck"]);
  };
  const turn = () => { setTyped(null); setV(-v); setSay("Only the sign bit changed. All the other bits are the same."); add(setWon, ["sign"]); };
  const b = floatParts(v);
  const part = (name: string, bits: string, color: string) => (
    <div style={{ marginBottom: "0.5rem" }}>
      <span>{name}</span><br />
      <span className="mono" style={{ background: `var(${color})`, color: "var(--ink)", padding: "0.15rem 0.4rem", borderRadius: 3, overflowWrap: "anywhere" }}>{bits}</span>
    </div>
  );
  return (
    <section className="box turn lab" aria-label="Float lab">
      <div className="head"><span>What does the float really hold?</span>{count(won, FLOAT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Number">
          {FLOATS.map(([t, n]) => <button key={t} type="button" className={`btn mono ${typed?.text === t ? "main" : ""}`} aria-pressed={typed?.text === t} onClick={() => choose(t, n)}>{t}</button>)}
        </div>
        <div className="row" role="group" aria-label="Calculate" style={{ marginTop: "0.6rem" }}>
          <button type="button" className="btn" onClick={() => plus(1, "1")}>Add 1</button>
          <button type="button" className="btn" onClick={() => plus(0.1, "0.1")}>Add 0.1</button>
          <button type="button" className="btn" onClick={turn}>Change the sign</button>
        </div>
        <pre tabIndex={0} className="out" role="region" aria-label="Stored value" style={{ margin: "0.9rem 0" }}>{`stored:                 ${plain(v)}\ngap to the next float:   ${plain(gapAfter(v))}`}</pre>
        {part("sign, 1 bit", b.sign, "--now-wash")}
        {part("exponent, 8 bits", b.exponent, "--good-wash")}
        {part("fraction, 23 bits", b.fraction, "--sunk")}
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={FLOAT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 3: paint the weights ---------- */
/** The sum of each input times its weight, in float like the C program. */
export function weightedSum(weights: readonly number[], x: readonly number[], bias = 0) {
  let z = f32(bias);
  for (let j = 0; j < x.length; j++) z = f32(z + f32(f32(weights[j]) * f32(x[j])));
  return z;
}
export const fromPicture = (rows: readonly string[]) => pixels(rows).map((v) => (v ? 1 : -1));
const GRID_GOALS = [["one", "Paint weights that give the 1 the highest score."], ["minus", "Give the 0 a score below zero."], ["copy", "Copy a picture into the weights, and look at the three scores."], ["seven", "Make the 7 win with only one weight that is not 0."]] as const;
export function WeightGridLabCai() {
  const [w, setW] = useState<number[]>(Array(25).fill(0));
  const [won, setWon] = useState(new Set<string>());
  const xs = DIGITS.map((d) => pixels(d.rows));
  const scores = xs.map((x) => weightedSum(w, x));
  const wins = (s: number[], k: number) => s.every((v, i) => i === k || v < s[k]);
  const change = (next: number[], copied = false) => {
    setW(next);
    const s = xs.map((x) => weightedSum(next, x));
    add(setWon, [wins(s, 1) && !copied && "one", s[0] < 0 && "minus", copied && "copy", wins(s, 2) && next.filter((v) => v !== 0).length === 1 && "seven"]);
  };
  return (
    <section className="box turn lab" aria-label="Weights lab">
      <div className="head"><span>Paint the weights</span>{count(won, GRID_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Press a square to change its weight: 0, then +1, then -1. The score of a picture is the sum of the weights under its ink.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.4rem", alignItems: "flex-start" }}>
          <div role="group" aria-label="The 25 weights" style={{ display: "grid", gridTemplateColumns: "repeat(5, 2.5rem)", gap: 3 }}>
            {w.map((v, i) => (
              <button key={i} type="button" className="mono" aria-label={`Weight in row ${Math.floor(i / 5) + 1}, column ${i % 5 + 1}: ${v}`} onClick={() => change(w.map((o, j) => (j === i ? (o === 0 ? 1 : o === 1 ? -1 : 0) : o)))}
                style={{ width: "2.5rem", height: "2.5rem", padding: 0, borderRadius: 3, cursor: "pointer", border: "1.5px solid var(--soft)", color: "var(--ink)", background: `var(${v > 0 ? "--good-wash" : v < 0 ? "--bad-wash" : "--panel"})` }}>{v > 0 ? "+1" : v}</button>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {DIGITS.map((d, k) => (
              <div key={d.label}>
                <pre className="mono" role="img" aria-label={`Picture of a ${d.label}`} style={{ margin: 0, padding: "0.5rem", lineHeight: 1.15, background: "var(--sunk)", color: "var(--ink)", borderRadius: 4 }}>{d.rows.join("\n")}</pre>
                <span>a {d.label}: <strong>{scores[k]}</strong></span>
              </div>
            ))}
          </div>
        </div>
        <div className="row" style={{ marginTop: "0.9rem" }}>
          {DIGITS.map((d) => <button key={d.label} type="button" className="btn" onClick={() => change(fromPicture(d.rows), true)}>Copy the {d.label}</button>)}
          <button type="button" className="btn" onClick={() => change(Array(25).fill(0))}>All to 0</button>
        </div>
        <p className="lab-says" aria-live="polite">{scores.some((_, k) => wins(scores, k)) ? `The ${DIGITS[scores.findIndex((_, k) => wins(scores, k))].label} has the highest score.` : "No picture is ahead of the others."} Scores: {scores.join(", ")}.</p>
        <Goals items={GRID_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 4: rows meet columns ---------- */
export type Table = readonly (readonly number[])[];
export const PRICES: Table = [[1, 2, 0], [0, 1, 3]];
export const AMOUNTS: Table = [[1, 2], [0, 1], [2, 1]];
/** a times b, or null if the sizes do not fit. */
export function multiply(a: Table, b: Table): number[][] | null {
  if (a[0].length !== b.length) return null;
  return a.map((row) => b[0].map((_, k) => row.reduce((sum, v, j) => sum + v * b[j][k], 0)));
}
const MATRIX_GOALS = [["one", "Finish one cell, step by step."], ["all", "Finish all four cells of weights times pictures."], ["swap", "Exchange the tables, and finish a cell there."], ["size", "Try the first table times itself."]] as const;
type MatrixMode = "ab" | "ba" | "aa";
export function MatrixLabCai() {
  const [mode, setMode] = useState<MatrixMode>("ab");
  const [cell, setCell] = useState<{ i: number; k: number; j: number } | null>(null);
  const [done, setDone] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const a = mode === "ba" ? AMOUNTS : PRICES, b = mode === "ab" ? AMOUNTS : PRICES;
  const result = multiply(a, b);
  const middle = b.length;
  const change = (m: MatrixMode) => { setMode(m); setCell(null); setDone(new Set()); add(setWon, [m === "aa" && "size"]); };
  const step = () => {
    if (!cell || cell.j >= middle) return;
    const j = cell.j + 1;
    setCell({ ...cell, j });
    if (j < middle) return;
    const d = new Set(done).add(`${cell.i}${cell.k}`);
    setDone(d);
    add(setWon, [mode === "ab" ? "one" : "swap", mode === "ab" && d.size === 4 && "all"]);
  };
  const terms = cell ? Array.from({ length: cell.j }, (_, j) => [a[cell.i][j], b[j][cell.k]]) : [];
  const sum = terms.reduce((s, [p, q]) => s + p * q, 0);
  const show = (t: Table, name: string, lit: (i: number, j: number) => boolean, now: (i: number, j: number) => boolean) => (
    <div>
      <span>{name} ({t.length} by {t[0].length})</span>
      <div role="img" aria-label={`${name}: ${t.map((r) => r.join(" ")).join(", ")}`} className="mono" style={{ display: "grid", gridTemplateColumns: `repeat(${t[0].length}, 2.4rem)`, gap: 3, marginTop: 4 }}>
        {t.flatMap((r, i) => r.map((v, j) => <span key={`${i}${j}`} style={{ textAlign: "center", lineHeight: "2.4rem", borderRadius: 3, color: "var(--ink)", border: `2px solid var(${now(i, j) ? "--now" : "--line"})`, background: `var(${lit(i, j) ? "--now-wash" : "--panel"})` }}>{v}</span>))}
      </div>
    </div>
  );
  return (
    <section className="box turn lab" aria-label="Matrix lab">
      <div className="head"><span>One row meets one column</span>{count(won, MATRIX_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Which tables">
          {([["ab", "Weights times pictures"], ["ba", "Pictures times weights"], ["aa", "Weights times weights"]] as const).map(([m, t]) => <button key={m} type="button" className={`btn ${mode === m ? "main" : ""}`} aria-pressed={mode === m} onClick={() => change(m)}>{t}</button>)}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.4rem", margin: "1rem 0" }}>
          {show(a, "First table", (i) => i === cell?.i, (i, j) => i === cell?.i && j === cell.j - 1)}
          {show(b, "Second table", (_, k) => k === cell?.k, (j, k) => k === cell?.k && j === cell.j - 1)}
          {result && (
            <div>
              <span>Result ({result.length} by {result[0].length}): choose a cell</span>
              <div role="group" aria-label="Cells of the result" style={{ display: "grid", gridTemplateColumns: `repeat(${result[0].length}, 2.8rem)`, gap: 3, marginTop: 4 }}>
                {result.flatMap((r, i) => r.map((v, k) => {
                  const ready = done.has(`${i}${k}`), here = cell?.i === i && cell.k === k;
                  return <button key={`${i}${k}`} type="button" className="mono" aria-pressed={here} aria-label={`Row ${i}, column ${k}: ${ready ? v : "not calculated"}`} onClick={() => setCell({ i, k, j: 0 })}
                    style={{ height: "2.8rem", padding: 0, borderRadius: 3, cursor: "pointer", color: "var(--ink)", border: `2px solid var(${here ? "--now" : "--soft"})`, background: `var(${ready ? "--good-wash" : "--panel"})` }}>{ready ? v : "?"}</button>;
                }))}
              </div>
            </div>
          )}
        </div>
        {result && <div className="row"><button type="button" className="btn main" disabled={!cell || cell.j >= middle} onClick={step}>Next multiplication</button></div>}
        <p className="lab-says" aria-live="polite">{!result ? `Does not fit: the first table has ${a[0].length} columns, but the second has ${b.length} rows.`
          : !cell ? "Choose a cell of the result."
          : cell.j === 0 ? `Row ${cell.i} meets column ${cell.k}. The sum is 0.`
          : `${terms.map(([p, q]) => `${p} * ${q}`).join(" + ")} = ${sum}${cell.j === middle ? ". The cell is finished." : ""}`}</p>
        <Goals items={MATRIX_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 5: one neuron ---------- */
export const sigmoid = (z: number) => f32(1 / f32(1 + f32(Math.exp(-z))));
export const CASES = [[0, 0], [0, 1], [1, 0], [1, 1]] as const;
export const RULES = { and: [0, 0, 0, 1], or: [0, 1, 1, 1], xor: [0, 1, 1, 0] } as const;
export type RuleName = keyof typeof RULES;
/** How many of the four cases the neuron answers as the rule wants. */
export const casesRight = (w0: number, w1: number, bias: number, rule: RuleName) =>
  CASES.filter((x, i) => (weightedSum([w0, w1], x, bias) > 0 ? 1 : 0) === RULES[rule][i]).length;
const RULE_TEXT: Record<RuleName, string> = { and: "both inputs", or: "at least one input", xor: "exactly one input" };
const NEURON_GOALS = [["and", "Say yes only for both inputs (4 of 4)."], ["or", "Say yes for at least one input (4 of 4)."], ["half", "Make one case exactly undecided, p = 0.500."], ["xor", "Exactly one input: reach 3 of 4. Can you get 4?"]] as const;
export function NeuronLabCai() {
  const [n, setN] = useState({ w0: 1, w1: 1, bias: 1, rule: "and" as RuleName });
  const [won, setWon] = useState(new Set<string>());
  const change = (c: Partial<typeof n>) => {
    const s = { ...n, ...c };
    setN(s);
    const right = casesRight(s.w0, s.w1, s.bias, s.rule);
    add(setWon, [s.rule !== "xor" && right === 4 && s.rule, s.rule === "xor" && right === 3 && "xor", CASES.some((x) => weightedSum([s.w0, s.w1], x, s.bias) === 0) && "half"]);
  };
  const zs = CASES.map((x) => weightedSum([n.w0, n.w1], x, n.bias));
  const right = casesRight(n.w0, n.w1, n.bias, n.rule);
  const X = (z: number) => 20 + (Math.max(-8, Math.min(8, z)) + 8) * 17.5, Y = (p: number) => 110 - p * 90;
  const curve = Array.from({ length: 65 }, (_, i) => -8 + i / 4).map((z) => `${X(z)},${Y(sigmoid(z))}`).join(" ");
  const slide = (key: "w0" | "w1" | "bias", name: string) => (
    <label style={{ display: "flex", flexWrap: "wrap", marginBottom: "0.4rem" }}><span style={{ minWidth: "8rem" }}>{name}</span>
      <input type="range" min={-4} max={4} step={0.5} value={n[key]} onChange={(e) => change({ [key]: Number(e.target.value) })} style={{ width: "min(50vw, 14rem)" }} /> <strong className="mono">{n[key].toFixed(1)}</strong></label>
  );
  return (
    <section className="box turn lab" aria-label="Neuron lab">
      <div className="head"><span>Two weights and a bias</span>{count(won, NEURON_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="The neuron should say yes for" style={{ marginBottom: "0.8rem" }}>
          {(Object.keys(RULES) as RuleName[]).map((r) => <button key={r} type="button" className={`btn ${n.rule === r ? "main" : ""}`} aria-pressed={n.rule === r} onClick={() => change({ rule: r })}>Yes for {RULE_TEXT[r]}</button>)}
        </div>
        {slide("w0", "First weight")}{slide("w1", "Second weight")}{slide("bias", "Bias")}
        <svg viewBox="0 0 320 130" role="img" aria-label="The sigmoid curve with the four cases on it" style={{ width: "100%", maxWidth: "28rem", display: "block", margin: "0.8rem 0" }}>
          <line x1="20" x2="300" y1={Y(0.5)} y2={Y(0.5)} stroke="var(--line)" strokeDasharray="4 4" />
          <line x1={X(0)} x2={X(0)} y1="15" y2="112" stroke="var(--line)" strokeDasharray="4 4" />
          <polyline points={curve} fill="none" stroke="var(--soft)" strokeWidth="2.5" />
          {zs.map((z, i) => <circle key={i} cx={X(z)} cy={Y(sigmoid(z))} r="5" fill="var(--now)" stroke="var(--ink)" />)}
          <text x={X(0)} y="126" textAnchor="middle" fontSize="11" fill="var(--ink)">z = 0</text>
          <text x="22" y={Y(0.5) - 4} fontSize="11" fill="var(--ink)">p = 0.5</text>
        </svg>
        <div className="table" role="group" aria-label="The four cases" tabIndex={0}>
          <table>
            <thead><tr><th>Inputs</th><th>z</th><th>p</th><th>Answer</th><th>Wanted</th></tr></thead>
            <tbody>{CASES.map((x, i) => {
              const yes = zs[i] > 0, want = RULES[n.rule][i] === 1;
              return <tr key={i}><td>{x.join(" ")}</td><td>{zs[i].toFixed(1)}</td><td>{sigmoid(zs[i]).toFixed(3)}</td><td>{yes ? "yes" : "no"}</td><td style={{ background: `var(${yes === want ? "--good-wash" : "--bad-wash"})`, color: "var(--ink)" }}>{want ? "yes" : "no"}{yes === want ? "" : " (wrong)"}</td></tr>;
            })}</tbody>
          </table>
        </div>
        <p className="lab-says" aria-live="polite">{right} of 4 cases are right.{n.rule === "xor" && right === 3 ? " More is not possible with one neuron." : ""}</p>
        <Goals items={NEURON_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 6: the small network ---------- */
/** The same numbers as in example.c of a-small-network. */
export const NET = {
  hidden: [
    [-1, 0, 0, 0, -1, 1, 0, 0, 0, 0, 1, 0, 0, -1, 1, 1, 0, -1, 0, 1, 0, 1, 0, 1, 0],
    [-1, -1, 0, -1, -1, 0, 1, 1, 0, -1, 0, 0, 1, -1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
  ],
  hiddenBias: [-3, 0],
  output: [[7, -2], [-1, 7], [-6, -6]],
  outputBias: [-3, -4, 3],
} as const;
export function forward(x: readonly number[]) {
  const hidden = NET.hidden.map((w, i) => sigmoid(weightedSum(w, x, NET.hiddenBias[i])));
  const p = NET.output.map((w, i) => sigmoid(weightedSum(w, hidden, NET.outputBias[i])));
  return { hidden, p, best: p.indexOf(Math.max(...p)) };
}
const DRAW_GOALS = [["flip", "Load a digit and change some of its pixels. The answer stays right."], ["white", "Clear the paper. Which answer does it give for nothing?"], ["fool", "Draw a 0 in another place or size, and press \"I drew a 0\". Is it read as something else?"], ["sure", "Find a drawing where no output is above 0.5."]] as const;
export function DrawDigitLabCai() {
  const [x, setX] = useState<number[]>(pixels(DIGITS[0].rows));
  const [from, setFrom] = useState<number | null>(0);
  const [note, setNote] = useState("");
  const [won, setWon] = useState(new Set<string>());
  const net = forward(x);
  const put = (next: number[], start: number | null) => {
    setX(next); setFrom(start); setNote("");
    const r = forward(next);
    const changed = start === null ? 0 : pixels(DIGITS[start].rows).filter((v, i) => v !== next[i]).length;
    add(setWon, [changed > 0 && r.best === start && "flip", next.every((v) => v === 0) && "white", r.p.every((v) => v < 0.5) && "sure"]);
  };
  const claim = () => {
    const ok = net.best === 0;
    setNote(ok ? "Then the network is right this time. Try a smaller 0, or one at the side." : "Then the network is wrong. It has never seen a 0 like this.");
    add(setWon, [!ok && x.filter((v) => v).length >= 7 && "fool"]);
  };
  const bar = (name: string, v: number, strong: boolean) => (
    <div key={name} style={{ display: "grid", gridTemplateColumns: "6.5rem 1fr 3rem", gap: "0.5rem", alignItems: "center", marginBottom: 4 }}>
      <span>{name}</span>
      <span aria-hidden="true" style={{ height: "1rem", background: "var(--sunk)", borderRadius: 3, overflow: "hidden" }}><span style={{ display: "block", height: "100%", width: `${v * 100}%`, background: `var(${strong ? "--now" : "--soft"})` }} /></span>
      <span className="mono">{v.toFixed(2)}</span>
    </div>
  );
  return (
    <section className="box turn lab" aria-label="Digit network lab">
      <div className="head"><span>Draw for the network</span>{count(won, DRAW_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Press the squares to draw. The network answers at once.</p>
        <div className="row" style={{ marginBottom: "0.9rem" }}>
          {DIGITS.map((d, i) => <button key={d.label} type="button" className="btn" onClick={() => put(pixels(d.rows), i)}>Load the {d.label}</button>)}
          <button type="button" className="btn" onClick={() => put(Array(25).fill(0), null)}>Clear</button>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.4rem", alignItems: "flex-start" }}>
          <Pixels x={x} label="Your drawing" onPress={(i) => put(x.map((v, j) => (j === i ? 1 - v : v)), from)} />
          <div style={{ flex: "1 1 15rem" }}>
            {net.hidden.map((v, i) => bar(`Hidden ${i}`, v, false))}
            <div style={{ borderTop: "1px solid var(--line)", margin: "0.5rem 0" }} />
            {net.p.map((v, i) => bar(`It is a ${DIGITS[i].label}`, v, i === net.best))}
          </div>
        </div>
        <div className="row" style={{ marginTop: "0.9rem" }}><button type="button" className="btn" onClick={claim}>I drew a 0</button></div>
        <p className="lab-says" aria-live="polite">The network says {DIGITS[net.best].label}, with {net.p[net.best].toFixed(2)}. {note}</p>
        <Goals items={DRAW_GOALS} won={won} />
      </div>
    </section>
  );
}
