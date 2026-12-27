"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Testing". The unit test compares every calculation with the C programs of the lessons. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};
const wide = { width: "min(18rem, 100%)" } as const;
const Slide = ({ say, value, min, max, step = 1, onChange }: { say: string; value: number; min: number; max: number; step?: number; onChange: (n: number) => void }) =>
  <p><label style={{ flexWrap: "wrap" }}><span>{say}: <b className="mono">{value}</b></span> <input type="range" style={wide} min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} /></label></p>;

/* ---------- Accuracy: a model against the lazy answer, in 100 minutes ---------- */
export interface Sensor { faults: number; found: number; falseAlarms: number }
/** Right answers out of 100: found faults, and normal minutes without a false alarm. The lazy answer takes the more frequent side. */
export const accuracyOf = (s: Sensor) => ({ model: s.found + (100 - s.faults - s.falseAlarms), lazy: Math.max(s.faults, 100 - s.faults) });
const ACC_GOALS = [["lost", "Make a model that finds all faults and still has a lower accuracy than the lazy answer."], ["same", "Make a model that finds a fault and has the same accuracy as the lazy answer."], ["half", "Make the lazy answer as weak as possible."], ["win", "Let the model beat the lazy answer by at least 10 points."]] as const;

export function AccuracyLabCai() {
  const [s, setS] = useState<Sensor>({ faults: 2, found: 0, falseAlarms: 0 });
  const [won, setWon] = useState(new Set<string>());
  const change = (n: Sensor) => {
    const fair = { faults: n.faults, found: Math.min(n.found, n.faults), falseAlarms: n.falseAlarms };
    setS(fair);
    const a = accuracyOf(fair);
    add(setWon, [fair.found === fair.faults && a.model < a.lazy && "lost", fair.found > 0 && a.model === a.lazy && "same", a.lazy === 50 && "half", a.model >= a.lazy + 10 && "win"]);
  };
  const a = accuracyOf(s);
  return (
    <section className="box turn lab" aria-label="Accuracy lab">
      <div className="head"><span>100 minutes, one model</span>{count(won, ACC_GOALS)}</div>
      <div className="pad">
        <Slide say="Faults in 100 minutes" value={s.faults} min={1} max={50} onChange={(faults) => change({ ...s, faults })} />
        <Slide say="Faults that the model finds" value={s.found} min={0} max={s.faults} onChange={(found) => change({ ...s, found })} />
        <Slide say="False alarms of the model" value={s.falseAlarms} min={0} max={50} onChange={(falseAlarms) => change({ ...s, falseAlarms })} />
        <div className="lab-says" aria-live="polite">
          <p>Accuracy of the model: <b className="mono">{a.model} of 100</b>. It found <b className="mono">{s.found} of {s.faults}</b> faults.</p>
          <p>Accuracy of the lazy answer: <b className="mono">{a.lazy} of 100</b>. It found <b className="mono">0 of {s.faults}</b> faults{s.faults === 50 ? ", or all of them if it always says fault. Both are equally lazy" : ""}.</p>
          <p>{a.model > a.lazy ? "The model beats the lazy answer." : a.model === a.lazy ? "Accuracy cannot tell the two apart." : s.found > 0 ? "Accuracy prefers the lazy answer, although the model finds faults." : "The model is worse than the lazy answer, and it finds nothing."}</p>
        </div>
        <Goals items={ACC_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Precision and recall: move the threshold ---------- */
export const SENSOR_X = [29, 30, 31, 30, 33, 36, 38, 41, 44, 30, 32, 35, 39, 47, 52, 29] as const;
export const SENSOR_Y = [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0] as const;
export function alarmCounts(threshold: number) {
  const c = { right: 0, falseAlarms: 0, missed: 0 };
  SENSOR_X.forEach((x, i) => { if (x > threshold) { if (SENSOR_Y[i]) c.right++; else c.falseAlarms++; } else if (SENSOR_Y[i]) c.missed++; });
  return c;
}
const MINUTES = SENSOR_X.map((x, i) => ({ x, fault: SENSOR_Y[i] === 1, i })).sort((a, b) => a.x - b.x || a.i - b.i);
const TH_GOALS = [["all", "Find all four faults, with a precision of 0.50 or better."], ["trust", "Make every alarm a right one."], ["even", "Make precision and recall equal."], ["none", "Make the model so quiet that its precision has no answer."]] as const;

export function ThresholdLabCai() {
  const [t, setT] = useState(30.5);
  const [won, setWon] = useState(new Set<string>());
  const move = (n: number) => {
    setT(n);
    const c = alarmCounts(n), alarms = c.right + c.falseAlarms;
    add(setWon, [c.missed === 0 && c.right / alarms >= 0.5 && "all", alarms > 0 && c.falseAlarms === 0 && "trust", alarms > 0 && c.falseAlarms === c.missed && "even", alarms === 0 && "none"]);
  };
  const c = alarmCounts(t), alarms = c.right + c.falseAlarms;
  return (
    <section className="box turn lab" aria-label="Threshold lab">
      <div className="head"><span>Move the threshold</span>{count(won, TH_GOALS)}</div>
      <div className="pad">
        <Slide say="Alarm above (degrees)" value={t} min={28.5} max={52.5} onChange={move} />
        <ul aria-label="The sixteen minutes, sorted by temperature" style={{ listStyle: "none", margin: "1rem 0", padding: 0, display: "flex", flexWrap: "wrap", gap: "5px" }}>
          {MINUTES.map((m) => {
            const alarm = m.x > t;
            const say = alarm ? (m.fault ? "right alarm" : "false alarm") : m.fault ? "missed fault" : "quiet";
            return <li key={m.i} style={{ margin: 0, padding: "0.35rem 0.5rem", minWidth: "5.4rem", textAlign: "center", fontSize: "0.9rem", lineHeight: 1.3, color: "var(--ink)", borderRadius: 4, border: `2px ${alarm ? "solid" : "dashed"} ${alarm ? "var(--ink)" : "var(--line)"}`, background: say === "right alarm" ? "var(--good-wash)" : say === "quiet" ? "var(--panel)" : "var(--bad-wash)" }}>
              <b className="mono">{m.x}{m.fault ? " fault" : ""}</b><br />{say}
            </li>;
          })}
        </ul>
        <div className="lab-says" aria-live="polite">
          <p>Precision: {alarms ? <><b className="mono">{c.right} of {alarms} = {(c.right / alarms).toFixed(2)}</b> alarms were right.</> : <><b>no answer</b>, because there was no alarm.</>}</p>
          <p>Recall: <b className="mono">{c.right} of 4 = {(c.right / 4).toFixed(2)}</b> faults were found.</p>
        </div>
        <Goals items={TH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The confusion matrix: put each result into its cell ---------- */
export const DIGITS = [0, 1, 7] as const;
export const MODELS = [".###.#...##...##...#.###.", "..#...##....#....#...###.", "#####....#...#...#....#.."] as const;
/** Nine of the twelve test pictures of the lesson, with their true place. */
export const PICTURES = [
  { y: 1, rows: "..#...##....#....#....#.." }, { y: 0, rows: ".###.#...##...##...#####." }, { y: 1, rows: ".###....#....#...#....#.." },
  { y: 2, rows: "#####....#....#...#....#." }, { y: 0, rows: ".###.....#...#....#..##.." }, { y: 2, rows: "####....#...#....#...#..." },
  { y: 1, rows: "...#...##..#.#....#....#." }, { y: 0, rows: ".##..#..#.#...##...#.###." }, { y: 2, rows: ".####....#...#..###...#.." },
] as const;
export const differentPixels = (a: string, b: string) => [...a].filter((p, i) => p !== b[i]).length;
/** The place of the model picture with the fewest different pixels. The first one wins when two are equal. */
export const readPicture = (rows: string) => MODELS.reduce((best, m, k) => (differentPixels(rows, m) < differentPixels(rows, MODELS[best]) ? k : best), 0);
const CONF_GOALS = [["right", "Put a right answer onto the diagonal."], ["mistake", "Put a mistake into its cell."], ["all", "Sort all nine results."], ["column", "Then press the column that shows which answer is given too often."]] as const;

export function ConfusionLabCai() {
  const [at, setAt] = useState(0);
  const [cells, setCells] = useState<number[]>(Array(9).fill(0));
  const [say, setSay] = useState("Read the true digit and the answer. Then press the cell where this result belongs.");
  const [won, setWon] = useState(new Set<string>());
  const picture = PICTURES[at];
  const p = picture ? readPicture(picture.rows) : 0;
  const press = (row: number, column: number) => {
    if (!picture) return;
    if (row === picture.y && column === p) {
      setCells(cells.map((n, i) => (i === row * 3 + column ? n + 1 : n)));
      setAt(at + 1);
      setSay(`Right: ${row === column ? "the answer was correct, so it lies on the diagonal." : `a ${DIGITS[row]} was read as a ${DIGITS[column]}.`}${at + 1 === PICTURES.length ? " All nine are sorted. Which column is too full?" : ""}`);
      add(setWon, [row === column ? "right" : "mistake", at + 1 === PICTURES.length && "all"]);
    } else setSay(row === p && column === picture.y ? "This is the cell for the opposite case. The row is the truth, and the column is the answer." : row !== picture.y ? "Look at the row first. The row is the digit that is really on the paper." : "The row is right. Now the column: what did the reader answer?");
  };
  const column = (c: number) => {
    const sum = cells[c] + cells[c + 3] + cells[c + 6];
    if (c === 2) { add(setWon, ["column"]); setSay(`Yes. The answer 7 came ${sum} times, but only ${cells[8]} of these pictures show a 7.`); }
    else setSay(`The answer ${DIGITS[c]} came ${sum} times, and it was right every time. Look at another column.`);
  };
  const again = () => { setAt(0); setCells(Array(9).fill(0)); setSay("Read the true digit and the answer. Then press the cell where this result belongs."); };
  const cell = { width: "100%", minWidth: "3.4rem", padding: "0.3rem" } as const;
  return (
    <section className="box turn lab" aria-label="Confusion matrix lab">
      <div className="head"><span>Sort nine results</span>{count(won, CONF_GOALS)}</div>
      <div className="pad">
        {picture ? <div className="row">
          <div role="img" aria-label={`Picture ${at + 1}: a handwritten ${DIGITS[picture.y]}`} style={{ display: "grid", gridTemplateColumns: "repeat(5, 1.3rem)", gap: 2, padding: 4, background: "var(--line)" }}>
            {[...picture.rows].map((x, i) => <span key={i} style={{ height: "1.3rem", background: x === "#" ? "var(--ink)" : "var(--panel)" }} />)}
          </div>
          <p style={{ margin: 0 }}>Picture {at + 1} of {PICTURES.length}<br />True digit: <b className="mono">{DIGITS[picture.y]}</b><br />Answer of the reader: <b className="mono">{DIGITS[p]}</b></p>
        </div> : <button type="button" className="btn" onClick={again}>Start again</button>}
        <table style={{ margin: "1rem 0", maxWidth: "26rem", width: "100%", borderSpacing: 5, borderCollapse: "separate" }}>
          <caption className="sr">Rows are the true digits, columns are the answers</caption>
          <thead><tr><td />{DIGITS.map((d, c) => <th key={d} scope="col">{picture ? <>answer {d}</> : <button type="button" className="btn" style={cell} onClick={() => column(c)}>answer {d}</button>}</th>)}</tr></thead>
          <tbody>{DIGITS.map((d, row) => <tr key={d}><th scope="row">true {d}</th>{DIGITS.map((e, c) => <td key={e}>
            {picture ? <button type="button" className="btn mono" style={cell} aria-label={`true ${d}, answer ${e}: ${cells[row * 3 + c]}`} onClick={() => press(row, c)}>{cells[row * 3 + c]}</button>
              : <span className="mono" style={{ display: "block", textAlign: "center", padding: "0.6rem 0.3rem", borderRadius: 4, color: "var(--ink)", background: row === c ? "var(--good-wash)" : cells[row * 3 + c] ? "var(--bad-wash)" : "var(--wash)" }}>{cells[row * 3 + c]}</span>}
          </td>)}</tr>)}</tbody>
        </table>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={CONF_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- MAE and RMSE: four misses ---------- */
export const missNumbers = (m: readonly number[]) => ({
  mean: m.reduce((s, x) => s + x, 0) / m.length,
  mae: m.reduce((s, x) => s + Math.abs(x), 0) / m.length,
  rmse: Math.sqrt(m.reduce((s, x) => s + x * x, 0) / m.length),
});
const MISS_GOALS = [["equal", "Make MAE and RMSE equal, but not 0."], ["double", "Make RMSE twice as big as MAE."], ["cancel", "Make the mean with signs 0, although the MAE is at least 3."], ["one", "Reach a MAE of 1.00 with an RMSE between 1.2 and 1.9."]] as const;

export function MissLabCai() {
  const [m, setM] = useState([0, -1, 0, 3]);
  const [won, setWon] = useState(new Set<string>());
  const set = (i: number, n: number) => {
    const next = m.map((x, j) => (j === i ? n : x));
    setM(next);
    const r = missNumbers(next);
    add(setWon, [r.mae > 0 && r.rmse - r.mae < 1e-9 && "equal", r.mae > 0 && r.rmse / r.mae > 2 - 1e-9 && "double", r.mean === 0 && r.mae >= 3 && "cancel", r.mae === 1 && r.rmse > 1.2 && r.rmse < 1.9 && "one"]);
  };
  const r = missNumbers(m);
  return (
    <section className="box turn lab" aria-label="Lab for MAE and RMSE">
      <div className="head"><span>Four days, four misses</span>{count(won, MISS_GOALS)}</div>
      <div className="pad">
        {m.map((x, i) => <Slide key={i} say={`Miss of day ${i + 1}, in boxes`} value={x} min={-6} max={6} onChange={(n) => set(i, n)} />)}
        <div className="lab-says" aria-live="polite">
          <p>Squares: <span className="mono">{m.map((x) => x * x).join(" + ")} = {m.reduce((s, x) => s + x * x, 0)}</span></p>
          <p>Mean with signs: <b className="mono">{r.mean.toFixed(2)}</b></p>
          <p>MAE: <b className="mono">{r.mae.toFixed(2)}</b> boxes. RMSE: <b className="mono">{r.rmse.toFixed(2)}</b> boxes.</p>
        </div>
        <Goals items={MISS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Overfitting: the mean of the k nearest days ---------- */
export const TRAIN_X = [1.03, 1.41, 2.12, 2.42, 3.06, 3.68, 4.01, 4.36, 4.93, 5.23, 5.71, 6.12] as const;
export const TRAIN_Y = [3.3, 5.1, 7.6, 4.7, 4.6, 9, 9.5, 10, 10.5, 10.5, 13.7, 13.3] as const;
export const VALID_X = [1.49, 1.92, 2.4, 3.11, 3.44, 3.97, 4.31, 4.74, 5.08, 5.42, 5.78, 6.47] as const;
export const VALID_Y = [5.6, 3.5, 6.7, 6.4, 8.6, 9.5, 8.7, 9.7, 11.9, 11.9, 11.8, 15.2] as const;
/** The mean boxes of the k nearest training days. `use` says which days may be looked at. */
export function nearestMean(x: number, k: number, use: (i: number) => boolean = () => true) {
  const near = TRAIN_X.map((_, i) => i).filter(use).sort((a, b) => Math.abs(TRAIN_X[a] - x) - Math.abs(TRAIN_X[b] - x) || a - b).slice(0, k);
  return near.reduce((s, i) => s + TRAIN_Y[i], 0) / near.length;
}
const lossOn = (xs: readonly number[], ys: readonly number[], k: number) => xs.reduce((s, x, i) => s + (nearestMean(x, k) - ys[i]) ** 2, 0) / xs.length;
export const twoLosses = (k: number) => ({ training: lossOn(TRAIN_X, TRAIN_Y, k), validation: lossOn(VALID_X, VALID_Y, k) });
const LOSSES = Array.from({ length: 12 }, (_, i) => twoLosses(i + 1));
const BEST_K = LOSSES.reduce((b, l, i) => (l.validation < LOSSES[b].validation ? i : b), 0) + 1;
const W = 480, H = 270;
const px = (x: number) => 34 + ((x - 0.5) / 6.5) * (W - 46);
const py = (y: number) => H - 26 - (y / 17) * (H - 38);
const GRID = Array.from({ length: 261 }, (_, i) => 0.5 + i / 40);
const curve = (k: number) => GRID.map((x, i) => `${i ? "L" : "M"}${px(x).toFixed(1)} ${py(nearestMean(x, k)).toFixed(1)}`).join("");
const K_GOALS = [["zero", "Reach a training loss of 0.00."], ["best", "Find the k with the best validation loss."], ["flat", "Make a model that does not care about the customers at all."], ["show", "Show the validation days, and look at them with k = 1."]] as const;

export function NeighbourLabCai() {
  const [k, setK] = useState(8);
  const [rings, setRings] = useState(false);
  const [tried, setTried] = useState(new Set<number>([8]));
  const [won, setWon] = useState(new Set<string>());
  const look = (n: number, r: boolean) => {
    setK(n); setRings(r); setTried(new Set(tried).add(n));
    add(setWon, [n === 1 && "zero", n === BEST_K && "best", n === 12 && "flat", n === 1 && r && "show"]);
  };
  const l = LOSSES[k - 1];
  return (
    <section className="box turn lab" aria-label="Overfitting lab">
      <div className="head"><span>How many near days?</span>{count(won, K_GOALS)}</div>
      <div className="pad">
        <Slide say="k, the number of near days" value={k} min={1} max={12} onChange={(n) => look(n, rings)} />
        <div className="row"><button type="button" className="btn" aria-pressed={rings} onClick={() => look(k, !rings)}>{rings ? "Hide" : "Show"} the validation days</button></div>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`The training days and the answers of the model with k = ${k}`} style={{ display: "block", width: "100%", maxWidth: "36rem", margin: "1rem auto 0" }}>
          <path d={`M${px(0.5)} ${py(17)}V${py(0)}H${px(7)}`} style={{ fill: "none", stroke: "var(--soft)" }} />
          {[0, 5, 10, 15].map((n) => <text key={n} x={px(0.5) - 6} y={py(n) + 4} textAnchor="end" style={{ fill: "var(--ink)", font: "12px var(--mono)" }}>{n}</text>)}
          {[1, 2, 3, 4, 5, 6].map((n) => <text key={n} x={px(n)} y={H - 8} textAnchor="middle" style={{ fill: "var(--ink)", font: "12px var(--mono)" }}>{n}</text>)}
          <path d={curve(k)} style={{ fill: "none", stroke: "var(--now)", strokeWidth: 3 }} />
          {TRAIN_X.map((x, i) => <circle key={x} cx={px(x)} cy={py(TRAIN_Y[i])} r={5} style={{ fill: "var(--ink)" }} />)}
          {rings && VALID_X.map((x, i) => <circle key={x} cx={px(x)} cy={py(VALID_Y[i])} r={5} style={{ fill: "var(--panel)", stroke: "var(--ink)", strokeWidth: 2 }} />)}
        </svg>
        <p className="muted">Across: customers in hundreds. Up: boxes of notes.</p>
        <p className="lab-says" aria-live="polite">With k = {k}: training loss <b className="mono">{l.training.toFixed(2)}</b>, validation loss <b className="mono">{l.validation.toFixed(2)}</b>. {k === 1 ? "The line jumps through every training day." : k === 12 ? "The answer is always the mean of all twelve days." : k <= 4 ? "The line follows the direction of the days, and softens the accidents." : "The line becomes flat at both ends, and loses the pattern there."}</p>
        <details><summary>The values of k that you have tried</summary><ul>{[...tried].sort((a, b) => a - b).map((n) => <li key={n} className="mono">k = {n}: {LOSSES[n - 1].training.toFixed(2)} and {LOSSES[n - 1].validation.toFixed(2)}</li>)}</ul></details>
        <Goals items={K_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Cross-validation: each part is the test once ---------- */
export const PART_COUNTS = [2, 3, 4, 6, 12] as const;
export const partOf = (i: number, parts: number, blocks: boolean) => (blocks ? Math.floor(i / (12 / parts)) : i % parts);
/** The loss of one round, for the model with 3 near days. */
export function roundLoss(part: number, parts: number, blocks: boolean) {
  const mine = TRAIN_X.map((_, i) => i).filter((i) => partOf(i, parts, blocks) === part);
  return mine.reduce((s, i) => s + (nearestMean(TRAIN_X[i], 3, (j) => partOf(j, parts, blocks) !== part) - TRAIN_Y[i]) ** 2, 0) / mine.length;
}
export function meanAndSpread(losses: readonly number[]) {
  const mean = losses.reduce((s, x) => s + x, 0) / losses.length;
  return { mean, spread: Math.sqrt(losses.reduce((s, x) => s + (x - mean) ** 2, 0) / losses.length) };
}
const FOLD_GOALS = [["turns", "Finish all rounds with 4 parts."], ["blocks", "Cut the list into blocks, and get a mean loss above 5."], ["one", "Test every day alone, in twelve rounds."]] as const;

export function FoldLabCai() {
  const [parts, setParts] = useState<number>(4);
  const [blocks, setBlocks] = useState(false);
  const [done, setDone] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const start = (p: number, b: boolean) => { setParts(p); setBlocks(b); setDone(0); };
  const losses = Array.from({ length: done }, (_, i) => roundLoss(i, parts, blocks));
  const run = (upTo: number) => {
    setDone(upTo);
    if (upTo < parts) return;
    const { mean } = meanAndSpread(Array.from({ length: parts }, (_, i) => roundLoss(i, parts, blocks)));
    add(setWon, [parts === 4 && !blocks && "turns", blocks && mean > 5 && "blocks", parts === 12 && "one"]);
  };
  const r = meanAndSpread(losses);
  return (
    <section className="box turn lab" aria-label="Cross-validation lab">
      <div className="head"><span>Every day has its turn</span>{count(won, FOLD_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Number of parts"><span>Parts:</span>{PART_COUNTS.map((p) => <button type="button" key={p} className="btn" aria-pressed={parts === p} onClick={() => start(p, blocks)}>{p}</button>)}</div>
        <div className="row" role="group" aria-label="How the days are divided"><button type="button" className="btn" aria-pressed={!blocks} onClick={() => start(parts, false)}>Deal like cards</button><button type="button" className="btn" aria-pressed={blocks} onClick={() => start(parts, true)}>Cut into blocks</button></div>
        <ol aria-label={done ? `The twelve days in round ${done}` : "The twelve days, before the first round"} style={{ listStyle: "none", margin: "1rem 0", padding: 0, display: "flex", flexWrap: "wrap", gap: 5 }}>
          {TRAIN_X.map((x, i) => {
            const test = done > 0 && partOf(i, parts, blocks) === done - 1;
            return <li key={x} style={{ margin: 0, padding: "0.35rem 0.4rem", minWidth: "4rem", textAlign: "center", fontSize: "0.9rem", lineHeight: 1.3, color: "var(--ink)", borderRadius: 4, border: `2px ${test ? "solid var(--now)" : "dashed var(--line)"}`, background: test ? "var(--now-wash)" : "var(--panel)" }}><b className="mono">{x.toFixed(2)}</b><br />{done === 0 ? `part ${partOf(i, parts, blocks)}` : test ? "test" : "train"}</li>;
          })}
        </ol>
        <div className="row">
          <button type="button" className="btn main" disabled={done >= parts} onClick={() => run(done + 1)}>{done === 0 ? "Run the first round" : "Run the next round"}</button>
          <button type="button" className="btn" disabled={done >= parts} onClick={() => run(parts)}>Run all rounds</button>
          <button type="button" className="btn" disabled={done === 0} onClick={() => setDone(0)}>Start again</button>
        </div>
        <div className="lab-says" aria-live="polite">
          <p>{done === 0 ? "The numbers are customers in hundreds, sorted from quiet to busy days." : <>Losses so far: <span className="mono">{losses.map((x) => x.toFixed(2)).join(", ")}</span></>}</p>
          {done > 0 && <p>Mean: <b className="mono">{r.mean.toFixed(2)}</b>. Spread: <b className="mono">{r.spread.toFixed(2)}</b>. {done < parts ? `${parts - done} ${parts - done === 1 ? "part has" : "parts have"} not been the test yet.` : "Each day was a test day exactly once."}</p>}
        </div>
        <Goals items={FOLD_GOALS} won={won} />
      </div>
    </section>
  );
}
