"use client";
import { useMemo, useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Before training". The unit test compares every calculation with a real C program. */

function useGoals() {
  const [won, setWon] = useState(new Set<string>());
  const reach = (goals: (string | false)[]) => {
    const found = goals.filter((g): g is string => !!g);
    if (found.length) setWon((w) => new Set([...w, ...found]));
  };
  return [won, reach] as const;
}
export const DIGITS = [0, 1, 7] as const;

/* ---------- Collecting: who is in the collection, and who is not? ---------- */
export const PLACES = ["city", "village", "by post"] as const;
/** What each source brings: the place, and how many slips with a 0, a 1 and a 7. */
export const SOURCES = [
  { name: "City archive", place: 0, slips: [400, 420, 380] },
  { name: "City volunteers", place: 0, slips: [15, 14, 16] },
  { name: "Village branch", place: 1, slips: [30, 25, 0] },
  { name: "Village, only sevens", place: 1, slips: [0, 0, 20] },
  { name: "Slips by post", place: 2, slips: [20, 15, 12] },
] as const;
export function collect(on: readonly boolean[]) {
  const table = DIGITS.map(() => PLACES.map(() => 0));
  SOURCES.forEach((s, i) => { if (on[i]) s.slips.forEach((n, d) => { table[d][s.place] += n; }); });
  const cells = table.flat();
  return { table, total: cells.reduce((a, b) => a + b, 0), smallest: Math.min(...cells), empty: cells.filter((n) => n === 0).length };
}
const COLLECT_GOALS = [["gap", "Collect more than 1000 slips and still miss a group."], ["full", "Put slips into all nine groups."], ["lean", "Fill all nine groups with fewer than 200 slips."]] as const;
export function collectGoals(on: readonly boolean[]) {
  const c = collect(on);
  return [c.total > 1000 && c.empty > 0 && "gap", c.empty === 0 && "full", c.empty === 0 && c.total < 200 && "lean"];
}
export function CollectLabCai() {
  const [on, setOn] = useState<boolean[]>(SOURCES.map(() => false));
  const [won, reach] = useGoals();
  const flip = (i: number) => { const n = on.map((v, k) => (k === i ? !v : v)); setOn(n); reach(collectGoals(n)); };
  const c = collect(on);
  return (
    <section className="box turn lab" aria-label="Collection lab">
      <div className="head"><span>Who is in your collection?</span>{count(won, COLLECT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Sources">
          {SOURCES.map((s, i) => <button type="button" key={s.name} className="btn" aria-pressed={on[i]} onClick={() => flip(i)}>{s.name}</button>)}
        </div>
        <table style={{ marginTop: "1rem" }}>
          <thead><tr><th scope="col">Digit</th>{PLACES.map((p) => <th scope="col" key={p}>{p}</th>)}</tr></thead>
          <tbody>{c.table.map((row, d) => (
            <tr key={d}><th scope="row">{DIGITS[d]}</th>{row.map((n, p) => <td key={p} className="mono" style={n === 0 ? { background: "var(--bad-wash)", color: "var(--bad)", fontWeight: 700 } : undefined}>{n === 0 ? "0, nobody" : n}</td>)}</tr>
          ))}</tbody>
        </table>
        <p className="lab-says" aria-live="polite">{c.total} slips in all, and {c.smallest} in the smallest group. {c.empty ? `${c.empty} of 9 groups have nobody.` : "Every group has somebody."}</p>
        <Goals items={COLLECT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Cleaning: keep or leave out? ---------- */
export const READINGS = [
  { minute: 1, degrees: 30 }, { minute: 2, degrees: -999 }, { minute: 3, degrees: 32 },
  { minute: 3, degrees: 32 }, { minute: 4, degrees: 304 }, { minute: 5, degrees: 70 },
] as const;
export function cleanMean(keep: readonly boolean[]) {
  const kept = READINGS.filter((_, i) => keep[i]);
  return { kept: kept.length, mean: kept.length ? kept.reduce((a, r) => a + r.degrees, 0) / kept.length : null };
}
export function cleanSays(keep: readonly boolean[]) {
  if (!keep.some(Boolean)) return "Nothing is left. A mean of nothing does not exist.";
  if (keep[1]) return "The code -999 is still in the mean. It is not a temperature.";
  if (keep[4]) return "304 degrees is still in. This sensor ends at 125.";
  if (keep[2] && keep[3]) return "Minute 3 counts twice.";
  if (!keep[5]) return "The mean looks calm, and the only sign of trouble is gone. Can 70 degrees be true?";
  if (!keep[0] || (!keep[2] && !keep[3])) return "A good reading was left out. What was the reason?";
  return "Every reading that is left out has a reason, and the strange 70 is still there. Now ask what happened in minute 5.";
}
const CLEAN_GOALS = [["code", "See what the code -999 does to the mean."], ["calm", "Hide the problem: get a mean of 31.0."], ["honest", "Leave out only what cannot be true or is there twice."]] as const;
export function cleanGoals(keep: readonly boolean[]) {
  const { mean } = cleanMean(keep);
  return [keep[1] && "code", mean === 31 && "calm", keep[0] && !keep[1] && keep[2] !== keep[3] && !keep[4] && keep[5] && "honest"];
}
export function CleanLabCai() {
  const [keep, setKeep] = useState<boolean[]>(READINGS.map(() => true));
  const [won, reach] = useGoals();
  const flip = (i: number) => { const n = keep.map((v, k) => (k === i ? !v : v)); setKeep(n); reach(cleanGoals(n)); };
  const { kept, mean } = cleanMean(keep);
  return (
    <section className="box turn lab" aria-label="Cleaning lab">
      <div className="head"><span>Keep it, or leave it out?</span>{count(won, CLEAN_GOALS)}</div>
      <div className="pad">
        <table>
          <thead><tr><th scope="col">Minute</th><th scope="col">Degrees</th><th scope="col">Decision</th></tr></thead>
          <tbody>{READINGS.map((r, i) => (
            <tr key={i}>
              <td className="mono">{r.minute}</td>
              <td className="mono" style={{ textDecoration: keep[i] ? undefined : "line-through" }}>{r.degrees}</td>
              <td><button type="button" className="btn" aria-pressed={keep[i]} aria-label={`Reading ${i + 1}, minute ${r.minute}, ${r.degrees} degrees: ${keep[i] ? "kept" : "left out"}`} onClick={() => flip(i)}>{keep[i] ? "kept" : "left out"}</button></td>
            </tr>
          ))}</tbody>
        </table>
        <p className="mono" style={{ marginTop: "1rem" }}>6 raw = {kept} kept + {6 - kept} left out. Mean: <b>{mean === null ? "none" : mean.toFixed(1)}</b></p>
        <p className="lab-says" aria-live="polite">{cleanSays(keep)}</p>
        <Goals items={CLEAN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Features: a picture becomes a row ---------- */
export const SHAPES = [".###.#...##...##...#.###.", "..#...##....#....#...###.", "#####....#...#...#....#.."] as const;
export const toX = (shape: string) => [...shape].map((c) => (c === "#" ? 1 : 0));
export const ink = (x: readonly number[]) => x.reduce((a, b) => a + b, 0);
const ROW_GOALS = [["thirteen", "Put ink on feature 13, and on nothing else."], ["row", "Fill exactly the features 10 to 14."], ["same", "Draw something that is not a 0, but has 12 pixels of ink too."]] as const;
export function rowGoals(x: readonly number[]) {
  const n = ink(x);
  return [n === 1 && x[13] === 1 && "thirteen", n === 5 && x.slice(10, 15).every((v) => v === 1) && "row", n === 12 && x.join("") !== toX(SHAPES[0]).join("") && "same"];
}
export function RowLabCai() {
  const [x, setX] = useState<number[]>(toX(SHAPES[2]));
  const [last, setLast] = useState<number | null>(null);
  const [won, reach] = useGoals();
  const set = (n: number[], f: number | null) => { setX(n); setLast(f); reach(rowGoals(n)); };
  return (
    <section className="box turn lab" aria-label="Picture to row lab">
      <div className="head"><span>From a picture to a row</span>{count(won, ROW_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Start with">
          {DIGITS.map((d, i) => <button type="button" key={d} className="btn" onClick={() => set(toX(SHAPES[i]), null)}>Draw a {d}</button>)}
          <button type="button" className="btn" onClick={() => set(Array(25).fill(0), null)}>Empty</button>
        </div>
        <div role="group" aria-label="The picture, five rows of five pixels" style={{ display: "grid", gridTemplateColumns: "repeat(5, 2.75rem)", gap: 3, marginTop: "1rem" }}>
          {x.map((v, f) => (
            <button type="button" key={f} className="mono" aria-pressed={v === 1} aria-label={`Row ${Math.floor(f / 5)}, column ${f % 5}, feature ${f}`} onClick={() => set(x.map((o, k) => (k === f ? 1 - o : o)), f)}
              style={{ height: "2.75rem", border: "1.5px solid var(--soft)", borderRadius: 3, cursor: "pointer", background: v ? "var(--ink)" : "var(--panel)", color: v ? "var(--panel)" : "var(--ink)" }}>{f}</button>
          ))}
        </div>
        <p className="mono" style={{ marginTop: "1rem", overflowWrap: "anywhere" }}>x = {[0, 1, 2, 3, 4].map((r) => x.slice(r * 5, r * 5 + 5).join(" ")).join(" | ")}</p>
        <p className="lab-says" aria-live="polite">{last === null ? "Press a pixel. The number on it is its place in x." : `Row ${Math.floor(last / 5)}, column ${last % 5}: feature ${Math.floor(last / 5)} * 5 + ${last % 5} = ${last} is now ${x[last]}.`} Ink in all: {ink(x)}.</p>
        <Goals items={ROW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Categories: one number, or one input for each? ---------- */
export const KINDS = [{ name: "station", needs: 5 }, { name: "village", needs: 2 }, { name: "airport", needs: 6 }] as const;
/** One number: p = weight * (1, 2 or 3) + bias. One-hot: p = the weight of the category. */
export const byNumber = (weight: number, bias: number) => KINDS.map((_, i) => weight * (i + 1) + bias);
export const byOneHot = (weights: readonly number[]) => KINDS.map((_, i) => KINDS.reduce((p, _k, j) => p + weights[j] * (i === j ? 1 : 0), 0));
export const worst = (p: readonly number[]) => Math.max(...p.map((v, i) => Math.abs(v - KINDS[i].needs)));
const CODE_GOALS = [["try", "With one number: get the worst error down to 2.0."], ["hot", "With one-hot: make all three predictions exactly right."]] as const;
export const codeGoals = (hot: boolean, p: readonly number[]) => [!hot && worst(p) <= 2 && "try", hot && worst(p) === 0 && "hot"];
export function CodeLabCai() {
  const [hot, setHot] = useState(false);
  const [line, setLine] = useState([1, 0]);
  const [weights, setWeights] = useState([1, 1, 1]);
  const [won, reach] = useGoals();
  const predict = (h: boolean, l: number[], w: number[]) => (h ? byOneHot(w) : byNumber(l[0], l[1]));
  const change = (h: boolean, l: number[], w: number[]) => { setHot(h); setLine(l); setWeights(w); reach(codeGoals(h, predict(h, l, w))); };
  const p = predict(hot, line, weights);
  const knobs = hot ? KINDS.map((k) => `weight of ${k.name}`) : ["weight", "bias"];
  const values = hot ? weights : line;
  return (
    <section className="box turn lab" aria-label="Category lab">
      <div className="head"><span>One number, or one input for each?</span>{count(won, CODE_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="How the place is written">
          <button type="button" className="btn" aria-pressed={!hot} onClick={() => change(false, line, weights)}>One number: 1, 2, 3</button>
          <button type="button" className="btn" aria-pressed={hot} onClick={() => change(true, line, weights)}>One-hot: three inputs</button>
        </div>
        <div style={{ margin: "1rem 0" }}>
          {knobs.map((name, i) => (
            <label key={name} style={{ display: "grid", gridTemplateColumns: "minmax(0, 10rem) 1fr 3rem", gap: "0.6rem" }}>
              <span>{name}</span>
              <input type="range" min={-6} max={10} step={0.5} value={values[i]} style={{ width: "100%" }} onChange={(e) => { const n = values.map((v, k) => (k === i ? Number(e.target.value) : v)); if (hot) change(hot, line, n); else change(hot, n, weights); }} />
              <span className="mono">{values[i].toFixed(1)}</span>
            </label>
          ))}
        </div>
        <table>
          <thead><tr><th scope="col">Place</th><th scope="col">Input</th><th scope="col">Needs</th><th scope="col">Predicted</th></tr></thead>
          <tbody>{KINDS.map((k, i) => <tr key={k.name}><td>{k.name}</td><td className="mono">{hot ? KINDS.map((_, j) => (i === j ? 1 : 0)).join(" ") : i + 1}</td><td className="mono">{k.needs}</td><td className="mono">{p[i].toFixed(1)}</td></tr>)}</tbody>
        </table>
        <p className="lab-says" aria-live="polite">The worst prediction is wrong by {worst(p).toFixed(1)} boxes. {hot ? "Each weight moves one place only." : "Both knobs move all three places together, so the village stays in the middle."}</p>
        <Goals items={CODE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Scaling: which machine is it like? ---------- */
export const MACHINE_A = [30, 2000] as const, MACHINE_B = [60, 2050] as const, SPREADS = [2, 1000] as const;
export function likeness(c: readonly [number, number], scaled: boolean) {
  const far = (m: readonly number[]) => Math.abs(c[0] - m[0]) / (scaled ? SPREADS[0] : 1) + Math.abs(c[1] - m[1]) / (scaled ? SPREADS[1] : 1);
  const a = far(MACHINE_A), b = far(MACHINE_B);
  return { a, b, like: a <= b ? "A" : "B" } as const;
}
const SCALE_GOALS = [["wrong", "Without scaling: find a machine below 35 degrees that looks like the hot one."], ["right", "With scaling: let the same machine look healthy."], ["hot", "With scaling: find a temperature at which it looks like the hot one."]] as const;
export function scaleGoals(c: readonly [number, number], scaled: boolean) {
  const { like } = likeness(c, scaled);
  return [!scaled && c[0] < 35 && like === "B" && "wrong", scaled && c[0] < 35 && like === "A" && "right", scaled && like === "B" && "hot"];
}
export function ScaleLabCai() {
  const [c, setC] = useState<[number, number]>([31, 1900]);
  const [scaled, setScaled] = useState(false);
  const [won, reach] = useGoals();
  const set = (n: [number, number], s: boolean) => { setC(n); setScaled(s); reach(scaleGoals(n, s)); };
  const r = likeness(c, scaled);
  return (
    <section className="box turn lab" aria-label="Scaling lab">
      <div className="head"><span>Which machine is it like?</span>{count(won, SCALE_GOALS)}</div>
      <div className="pad">
        <p>A, healthy: 30 degrees, 2000 notes. B, much too hot: 60 degrees, 2050 notes.</p>
        {(["Degrees", "Notes"] as const).map((name, i) => (
          <label key={name} style={{ display: "grid", gridTemplateColumns: "5rem 1fr 3.5rem", gap: "0.6rem" }}>
            <span>{name}</span>
            <input type="range" min={i ? 1000 : 20} max={i ? 3000 : 70} step={i ? 50 : 1} value={c[i]} style={{ width: "100%" }} onChange={(e) => set(i ? [c[0], Number(e.target.value)] : [Number(e.target.value), c[1]], scaled)} />
            <span className="mono">{c[i]}</span>
          </label>
        ))}
        <div className="row" style={{ marginTop: "0.8rem" }}><button type="button" className="btn" aria-pressed={scaled} onClick={() => set(c, !scaled)}>Scaling is {scaled ? "on" : "off"}</button></div>
        <table style={{ marginTop: "1rem" }}>
          <thead><tr><th scope="col">Difference to</th><th scope="col">Degrees</th><th scope="col">Notes</th><th scope="col">Sum</th></tr></thead>
          <tbody>{([["A", MACHINE_A, r.a], ["B", MACHINE_B, r.b]] as const).map(([name, m, sum]) => (
            <tr key={name}><th scope="row">{name}</th>{[0, 1].map((i) => <td key={i} className="mono">{(Math.abs(c[i] - m[i]) / (scaled ? SPREADS[i] : 1)).toFixed(scaled ? 2 : 0)}</td>)}<td className="mono"><b>{sum.toFixed(scaled ? 2 : 0)}</b></td></tr>
          ))}</tbody>
        </table>
        <p className="lab-says" aria-live="polite">{r.a === r.b ? "Both sums are equal." : `The smaller sum belongs to ${r.like}, so the new machine looks ${r.like === "A" ? "healthy" : "much too hot"}.`} {scaled ? "Each column is counted in its own spread: 2 degrees, 1000 notes." : "One degree counts exactly as much as one note."}</p>
        <Goals items={SCALE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Our generator, exactly as in the C programs ---------- */
export class Generator {
  constructor(private seed: number) {}
  below(n: number) { this.seed = (Math.imul(this.seed, 1103515245) + 12345) >>> 0; return ((this.seed >>> 16) & 0x7fff) % n; }
}
export function shuffled(n: number, g: Generator) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = g.below(i + 1); [order[i], order[j]] = [order[j], order[i]]; }
  return order;
}

/* ---------- Three parts: shuffle and cut ---------- */
export const LABELS = [0, 0, 0, 1, 1, 1, 7, 7, 7, 7] as const;
export const PARTS = ["Training", "Validation", "Test"] as const;
export interface Split { shuffle: boolean; seed: number; train: number; validation: number }
export function splitSlips(s: Split) {
  const order = s.shuffle ? shuffled(LABELS.length, new Generator(s.seed)) : LABELS.map((_, i) => i);
  return [order.slice(0, s.train), order.slice(s.train, s.train + s.validation), order.slice(s.train + s.validation)];
}
const SPLIT_GOALS = [["sorted", "Without shuffling: get a training part that has no 7."], ["all", "With shuffling: get all three digits into the training part."], ["fair", "Find a seed with all three digits in training and at least two in each other part."]] as const;
export function splitGoals(s: Split) {
  const kinds = splitSlips(s).map((p) => new Set(p.map((i) => LABELS[i])));
  return [!s.shuffle && !kinds[0].has(7) && "sorted", s.shuffle && kinds[0].size === 3 && "all", s.shuffle && kinds[0].size === 3 && kinds[1].size > 1 && kinds[2].size > 1 && "fair"];
}
export function SplitLabCai() {
  const [s, setS] = useState<Split>({ shuffle: false, seed: 1, train: 7, validation: 1 });
  const [won, reach] = useGoals();
  const set = (n: Split) => { setS(n); reach(splitGoals(n)); };
  const parts = splitSlips(s);
  const step = (name: string, value: number, low: number, high: number, to: (v: number) => Split) => (
    <div className="row" role="group" aria-label={name}>
      <span style={{ minWidth: "9rem" }}>{name}: <b className="mono">{value}</b></span>
      <button type="button" className="btn" aria-label={`${name}: one less`} disabled={value <= low} onClick={() => set(to(value - 1))}>-</button>
      <button type="button" className="btn" aria-label={`${name}: one more`} disabled={value >= high} onClick={() => set(to(value + 1))}>+</button>
    </div>
  );
  return (
    <section className="box turn lab" aria-label="Splitting lab">
      <div className="head"><span>Shuffle, then cut</span>{count(won, SPLIT_GOALS)}</div>
      <div className="pad">
        <div className="row"><button type="button" className="btn" aria-pressed={s.shuffle} onClick={() => set({ ...s, shuffle: !s.shuffle })}>Shuffling is {s.shuffle ? "on" : "off"}</button></div>
        <div style={{ display: "grid", gap: "0.5rem", margin: "0.9rem 0" }}>
          {step("Seed", s.seed, 1, 20, (seed) => ({ ...s, seed }))}
          {step("Training slips", s.train, 4, 8, (train) => ({ ...s, train, validation: Math.min(s.validation, 9 - train) }))}
          {step("Validation slips", s.validation, 1, 9 - s.train, (validation) => ({ ...s, validation }))}
        </div>
        <table>
          <thead><tr><th scope="col">Part</th><th scope="col">Labels</th><th scope="col">0 / 1 / 7</th></tr></thead>
          <tbody>{parts.map((p, i) => (
            <tr key={PARTS[i]}><th scope="row">{PARTS[i]}</th><td className="mono">{p.map((k) => LABELS[k]).join(" ")}</td><td className="mono">{DIGITS.map((d) => p.filter((k) => LABELS[k] === d).length).join(" / ")}</td></tr>
          ))}</tbody>
        </table>
        <p className="lab-says" aria-live="polite">{DIGITS.filter((d) => !parts[0].some((k) => LABELS[k] === d)).map((d) => `The training part has no ${d}: nobody can learn it.`).join(" ") || "The training part has all three digits."} {parts[2].length === 1 ? "The test has a single slip: its result is 0 or 100 percent." : `The test has ${parts[2].length} slips.`}{s.shuffle ? "" : " The seed does nothing while shuffling is off."}</p>
        <Goals items={SPLIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Leakage: the test, and real use ---------- */
const SLIPS = 60, TEST = 40, NEW = 40;
interface Scan { slip: number; label: number; box: number; x: number[] }
/** The program of the lesson: 60 messy slips, scanned twice. After the shuffle, 40 slips of new customers follow. */
export function leakRun(twinsApart: boolean, useBox: boolean) {
  const g = new Generator(1);
  const slip = (s: number, box: number): Scan => ({ slip: s, label: DIGITS[s % 3], box, x: toX(SHAPES[s % 3]).map((v) => (g.below(100) < 30 ? 1 - v : v)) });
  const all: Scan[] = [];
  for (let s = 0; s < SLIPS; s++) {
    const first = slip(s, (s % 3) + 1), spot = g.below(25);
    all.push(first, { ...first, x: first.x.map((v, i) => (i === spot ? 1 - v : v)) });
  }
  const apart = new Set(shuffled(all.length, g).slice(0, TEST));
  const isTest = all.map((r, i) => (twinsApart ? apart.has(i) : r.slip >= SLIPS - TEST / 2));
  const fresh = Array.from({ length: NEW }, (_, s) => slip(s, 0));
  const right = (wanted: Scan) => {
    let smallest = 1000, answer = -1;
    all.forEach((r, i) => {
      if (isTest[i]) return;
      const d = r.x.reduce((n, v, k) => n + (v !== wanted.x[k] ? 1 : 0), 0) + (useBox ? 10 * Math.abs(r.box - wanted.box) : 0);
      if (d < smallest) { smallest = d; answer = r.label; }
    });
    return answer === wanted.label;
  };
  return { test: all.filter((r, i) => isTest[i] && right(r)).length, use: fresh.filter(right).length };
}
const LEAK_GOALS = [["twins", "Open only the door of the twins."], ["box", "Get a perfect test that fails in real use."], ["closed", "Close both doors, and see an honest test."]] as const;
export const leakGoals = (twins: boolean, box: boolean) => [twins && !box && "twins", box && "box", !twins && !box && "closed"];
export function LeakLabCai() {
  const [twins, setTwins] = useState(true);
  const [box, setBox] = useState(true);
  const [won, reach] = useGoals();
  const set = (t: boolean, b: boolean) => { setTwins(t); setBox(b); reach(leakGoals(t, b)); };
  const r = useMemo(() => leakRun(twins, box), [twins, box]);
  return (
    <section className="box turn lab" aria-label="Leakage lab">
      <div className="head"><span>Two doors for the answer</span>{count(won, LEAK_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <button type="button" className="btn" aria-pressed={twins} onClick={() => set(!twins, box)}>Twins: {twins ? "in both parts" : "kept together"}</button>
          <button type="button" className="btn" aria-pressed={box} onClick={() => set(twins, !box)}>Box number: {box ? "used as an input" : "not used"}</button>
        </div>
        <div style={{ margin: "1.1rem 0" }}>
          {([["The test", r.test], ["Real use", r.use]] as const).map(([name, n]) => (
            <div key={name} style={{ display: "grid", gridTemplateColumns: "5.5rem 1fr 5.5rem", gap: "0.6rem", alignItems: "center", margin: "0.5rem 0" }}>
              <span>{name}</span>
              <span aria-hidden="true" style={{ height: "1rem", background: "var(--sunk)", borderRadius: 2, overflow: "hidden" }}><span style={{ display: "block", height: "100%", width: `${(n / 40) * 100}%`, background: name === "The test" ? "var(--blue)" : "var(--now)" }} /></span>
              <b className="mono">{n} of 40</b>
            </div>
          ))}
        </div>
        <p className="lab-says" aria-live="polite">{r.test - r.use > 5 ? `The test promises ${r.test - r.use} right answers too many.` : "The test and the real use are close to each other. That is what a test is for."} {box ? "New slips are not in a box yet, so their box number is 0." : ""}</p>
        <Goals items={LEAK_GOALS} won={won} />
      </div>
    </section>
  );
}
