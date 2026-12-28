"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python AI & Real Work module "Training". The unit test compares every calculation with a real Python run. */

export const LINE_X = [1, 2, 3, 4] as const;
export const LINE_Y = [3, 5, 7, 9] as const;
export interface Line { weight: number; bias: number }

export const predict = (l: Line, x: number) => l.weight * x + l.bias;
/** The miss of every day: prediction minus right answer. */
export const misses = (l: Line) => LINE_X.map((x, i) => predict(l, x) - LINE_Y[i]);
/** The loss: the mean of the squared misses. */
export const lossOf = (l: Line) => misses(l).reduce((sum, m) => sum + m * m, 0) / LINE_X.length;
/** The two slopes, over the days from `from` up to, but not including, `to`. */
export function slopes(l: Line, from = 0, to: number = LINE_X.length): Line {
  let weight = 0, bias = 0;
  for (let i = from; i < to; i++) {
    const miss = predict(l, LINE_X[i]) - LINE_Y[i];
    weight += (2 * miss * LINE_X[i]) / (to - from);
    bias += (2 * miss) / (to - from);
  }
  return { weight, bias };
}
export function stepLine(l: Line, rate: number, from = 0, to: number = LINE_X.length): Line {
  const s = slopes(l, from, to);
  return { weight: l.weight - rate * s.weight, bias: l.bias - rate * s.bias };
}
/** The ball lab turns only the weight. The bias stays at 1. */
export const ballStep = (weight: number, rate: number) => weight - rate * slopes({ weight, bias: 1 }).weight;

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
/** Never shows "-0.00". */
export const show = (n: number, digits = 2) => { const s = n.toFixed(digits); return Number(s) === 0 ? (0).toFixed(digits) : s; };
const signed = (n: number) => (Number(show(n)) > 0 ? "+" : "") + show(n);

function useGoals() {
  const [won, setWon] = useState(new Set<string>());
  const reach = (...goals: (string | false)[]) => {
    const found = goals.filter((g): g is string => !!g);
    if (found.length) setWon((w) => new Set([...w, ...found]));
  };
  return [won, reach] as const;
}

/* ---------- What a model is: the same shape, other numbers ---------- */
const KNOB_GOALS = [["one", "Turn the knobs until 3 hundred customers give 7 boxes."], ["other", "Find a second setting that also gives 7 for 3 hundred customers."], ["both", "Find a setting that gives 3 boxes for 1 hundred and 7 boxes for 3 hundred."]] as const;
/** What a setting of the two knobs reaches, given the settings that gave 7 before. */
export function knobGoals(l: Line, before: readonly string[]) {
  if (!near(predict(l, 3), 7)) return [];
  const others = before.filter((k) => k !== `${l.weight} ${l.bias}`);
  return ["one", ...(others.length ? ["other"] : []), ...(near(predict(l, 1), 3) ? ["both"] : [])];
}

export function KnobLabAi() {
  const [line, setLine] = useState<Line>({ weight: 0, bias: 0 });
  const [x, setX] = useState(3);
  const [seven, setSeven] = useState<string[]>([]);
  const [won, reach] = useGoals();
  const turn = (l: Line) => {
    setLine(l);
    reach(...knobGoals(l, seven));
    if (near(predict(l, 3), 7)) setSeven((s) => [...s, `${l.weight} ${l.bias}`]);
  };
  const knob = (name: "weight" | "bias") => (
    <div className="row" role="group" aria-label={`The ${name}`}>
      <span className="mono"><b>{name}</b> {show(line[name], 1)}</span>
      <button type="button" className="btn quiet" onClick={() => turn({ ...line, [name]: line[name] - 0.5 })}>{name} down</button>
      <button type="button" className="btn quiet" onClick={() => turn({ ...line, [name]: line[name] + 0.5 })}>{name} up</button>
    </div>
  );
  return (
    <section className="box turn lab" aria-label="Two knobs lab">
      <div className="head"><span>One shape, two knobs</span>{count(won, KNOB_GOALS)}</div>
      <div className="pad">
        {knob("weight")}
        {knob("bias")}
        <div className="row" role="group" aria-label="Customers in hundreds">
          <span>Customers in hundreds:</span>
          {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} className="btn" aria-pressed={x === n} onClick={() => setX(n)}>{n}</button>)}
        </div>
        <p className="lab-says mono" aria-live="polite">p = {show(line.weight, 1)} * {x} + {show(line.bias, 1)} = <b>{show(predict(line, x), 1)}</b> boxes</p>
        <Goals items={KNOB_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- A line, two sliders, the misses and the loss ---------- */
const LINE_GOALS = [["same", "Make all four misses equal, but not 0."], ["cross", "Make a line that is too low on one day and too high on another."], ["all", "Hit all four days."]] as const;
const LOSS_GOALS = [["cancel", "Make the sum of the misses 0 while the loss is above 1."], ["close", "Get the loss below 1 with a line that hits none of the four days."], ["all", "Bring the loss to 0."]] as const;
export function lineGoals(l: Line) {
  const m = misses(l);
  const sum = m.reduce((a, b) => a + b, 0);
  const zero = m.every((v) => near(v, 0));
  return [
    !zero && m.every((v) => near(v, m[0])) && "same",
    m.some((v) => v < -1e-6) && m.some((v) => v > 1e-6) && "cross",
    near(sum, 0) && lossOf(l) > 1 && "cancel",
    lossOf(l) < 1 && m.every((v) => !near(v, 0)) && "close",
    zero && "all",
  ].filter((g): g is string => !!g);
}
const W = 340, H = 230;
const lx = (x: number) => 34 + (x / 5) * (W - 48);
const ly = (y: number) => H - 26 - (y / 12) * (H - 40);

export function LineLabAi({ loss = false }: { loss?: boolean }) {
  const [line, setLine] = useState<Line>({ weight: 0, bias: 0 });
  const [won, reach] = useGoals();
  const goals = loss ? LOSS_GOALS : LINE_GOALS;
  const turn = (l: Line) => { setLine(l); reach(...lineGoals(l).filter((g) => goals.some(([id]) => id === g))); };
  const m = misses(line);
  return (
    <section className="box turn lab" aria-label={loss ? "Loss lab" : "Line lab"}>
      <div className="head"><span>{loss ? "Turn the line, watch the loss" : "Turn the line, watch the misses"}</span>{count(won, goals)}</div>
      <div className="pad">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="The four days as points, the line, and the miss of each day" style={{ display: "block", width: "100%", maxWidth: "36rem", margin: "0 auto" }}>
          <defs><clipPath id={loss ? "ai-loss" : "ai-line"}><rect x={lx(0)} y={ly(12)} width={lx(5) - lx(0)} height={ly(0) - ly(12)} /></clipPath></defs>
          <path d={`M${lx(0)} ${ly(12)}V${ly(0)}H${lx(5)}`} style={{ fill: "none", stroke: "var(--soft)" }} />
          {[0, 3, 6, 9, 12].map((n) => <text key={n} x={lx(0) - 6} y={ly(n) + 4} textAnchor="end" style={{ fill: "var(--ink)", font: "12px var(--mono)" }}>{n}</text>)}
          {[1, 2, 3, 4, 5].map((n) => <text key={n} x={lx(n)} y={H - 8} textAnchor="middle" style={{ fill: "var(--ink)", font: "12px var(--mono)" }}>{n}</text>)}
          <g clipPath={`url(#${loss ? "ai-loss" : "ai-line"})`}>
            {LINE_X.map((x, i) => <line key={x} x1={lx(x)} x2={lx(x)} y1={ly(LINE_Y[i])} y2={ly(predict(line, x))} style={{ stroke: "var(--bad)", strokeWidth: 3, strokeDasharray: "5 3" }} />)}
            <line x1={lx(0)} x2={lx(5)} y1={ly(line.bias)} y2={ly(predict(line, 5))} style={{ stroke: "var(--now)", strokeWidth: 3 }} />
          </g>
          {LINE_X.map((x, i) => <circle key={x} cx={lx(x)} cy={ly(LINE_Y[i])} r={6} style={{ fill: "var(--ink)" }} />)}
        </svg>
        <p className="muted">Across: customers in hundreds. Up: boxes. Points: the real days. Dashed: the miss.</p>
        <div className="row">
          <label>Weight {show(line.weight)} <input type="range" min={0} max={4} step={0.25} value={line.weight} onChange={(e) => turn({ ...line, weight: Number(e.target.value) })} /></label>
          <label>Bias {show(line.bias)} <input type="range" min={0} max={8} step={0.5} value={line.bias} onChange={(e) => turn({ ...line, bias: Number(e.target.value) })} /></label>
        </div>
        <div className="lab-says mono" aria-live="polite">
          <p>Misses: {m.map(signed).join(", ")}</p>
          {loss && <p>Squared: {m.map((v) => show(v * v)).join(", ")}. Sum of the misses: {signed(m.reduce((a, b) => a + b, 0))}. <b>Loss: {show(lossOf(line))}</b></p>}
        </div>
        <Goals items={goals} won={won} />
      </div>
    </section>
  );
}

/* ---------- A ball walks down the loss curve ---------- */
export const BALL_RATES = [0.005, 0.02, 0.06, 0.1, 0.14] as const;
const WALK_GOALS = [["fall", "Take three steps and see the loss fall each time."], ["right", "Start on the right side and see a positive slope move the ball to the left."], ["valley", "Reach a loss below 0.01."]] as const;
const RATE_GOALS = [["slow", "Take 10 steps with a rate that is far too small: the loss is still above 5."], ["fast", "Get below 0.01 in 5 steps or fewer."], ["bounce", "Find a rate that jumps over the valley and still arrives."], ["grow", "Make the loss larger than at the start."]] as const;
/** The goals that a walk has reached. `path` holds every weight from the start on. */
export function ballGoals(path: readonly number[], rate: number) {
  const steps = path.length - 1;
  const l = path.map((weight) => lossOf({ weight, bias: 1 }));
  const now = l[steps];
  const crossed = path.some((w, i) => i > 0 && (w - 2) * (path[i - 1] - 2) < -1e-9);
  return [
    steps >= 3 && l.every((v, i) => i === 0 || v < l[i - 1]) && "fall",
    steps >= 1 && path[0] > 2 && path[1] < path[0] && "right",
    now < 0.01 && "valley",
    steps >= 10 && rate < 0.01 && now > 5 && "slow",
    steps >= 1 && steps <= 5 && now < 0.01 && "fast",
    crossed && now < 0.01 && "bounce",
    steps >= 1 && now > l[0] && "grow",
  ].filter((g): g is string => !!g);
}
const bx = (w: number) => 34 + ((w + 1) / 6) * (W - 48);
const by = (l: number) => H - 26 - (l / 60) * (H - 40);
const CURVE = Array.from({ length: 61 }, (_, i) => -1 + i / 10).map((w, i) => `${i ? "L" : "M"}${bx(w).toFixed(1)} ${by(lossOf({ weight: w, bias: 1 })).toFixed(1)}`).join("");

export function BallLabAi({ rates = false }: { rates?: boolean }) {
  const [rate, setRate] = useState<number>(0.02);
  const [path, setPath] = useState<number[]>([0]);
  const [won, reach] = useGoals();
  const goals = rates ? RATE_GOALS : WALK_GOALS;
  const weight = path[path.length - 1];
  const loss = lossOf({ weight, bias: 1 });
  const slope = slopes({ weight, bias: 1 }).weight;
  const seen = (w: number) => w >= -1 && w <= 5 && lossOf({ weight: w, bias: 1 }) <= 60;
  const step = () => {
    const next = [...path, ballStep(weight, rate)];
    setPath(next);
    reach(...ballGoals(next, rate).filter((g) => goals.some(([id]) => id === g)));
  };
  return (
    <section className="box turn lab" aria-label={rates ? "Learning rate lab" : "Ball lab"}>
      <div className="head"><span>{rates ? "The same valley, other step sizes" : "Down the loss curve, one step at a time"}</span>{count(won, goals)}</div>
      <div className="pad">
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`The loss for every weight. The ball is at weight ${show(weight, 3)}.`} style={{ display: "block", width: "100%", maxWidth: "36rem", margin: "0 auto" }}>
          <path d={`M${bx(-1)} ${by(60)}V${by(0)}H${bx(5)}`} style={{ fill: "none", stroke: "var(--soft)" }} />
          {[0, 20, 40, 60].map((n) => <text key={n} x={bx(-1) - 6} y={by(n) + 4} textAnchor="end" style={{ fill: "var(--ink)", font: "12px var(--mono)" }}>{n}</text>)}
          {[-1, 0, 1, 2, 3, 4, 5].map((n) => <text key={n} x={bx(n)} y={H - 8} textAnchor="middle" style={{ fill: "var(--ink)", font: "12px var(--mono)" }}>{n}</text>)}
          <path d={CURVE} style={{ fill: "none", stroke: "var(--ink)", strokeWidth: 2 }} />
          {path.slice(0, -1).map((w, i) => seen(w) && <circle key={i} cx={bx(w)} cy={by(lossOf({ weight: w, bias: 1 }))} r={4} style={{ fill: "var(--panel)", stroke: "var(--ink)", strokeWidth: 1.5 }} />)}
          {seen(weight) && <circle cx={bx(weight)} cy={by(loss)} r={8} style={{ fill: "var(--now)", stroke: "var(--ink)", strokeWidth: 1.5 }} />}
        </svg>
        <p className="muted">Across: the weight. Up: the loss. The bias stays at 1.</p>
        {rates && <div className="row" role="group" aria-label="Learning rate">
          <span>Rate:</span>
          {BALL_RATES.map((r) => <button type="button" key={r} className="btn quiet" aria-pressed={rate === r} onClick={() => { setRate(r); setPath([path[0]]); }}>{r}</button>)}
        </div>}
        <div className="row">
          <button type="button" className="btn" onClick={step} disabled={path.length > 40}>Take one step</button>
          <button type="button" className="btn quiet" onClick={() => setPath([0])}>Start at weight 0</button>
          <button type="button" className="btn quiet" onClick={() => setPath([4])}>Start at weight 4</button>
        </div>
        <div className="lab-says mono" aria-live="polite">
          <p>Step {path.length - 1}: weight {show(weight, 3)}, slope {show(slope)}, <b>loss {show(loss, 3)}</b></p>
          <p>Next: {show(weight, 3)} - {rate} * ({show(slope)}) = {show(ballStep(weight, rate), 3)}</p>
          {!seen(weight) && <p>The ball has left the picture.</p>}
        </div>
        <Goals items={goals} won={won} />
      </div>
    </section>
  );
}

/* ---------- Epoch, batch and step ---------- */
export const BATCH_RATE = 0.02;
const BATCH_GOALS = [["b4", "Finish one epoch with a batch of 4."], ["b2", "Finish one epoch with a batch of 2."], ["b1", "Finish one epoch with a batch of 1."]] as const;
/** The line after a number of steps, always from weight 0 and bias 0. */
export function batchWalk(size: number, steps: number): Line {
  let line: Line = { weight: 0, bias: 0 };
  for (let s = 0; s < steps; s++) {
    const from = (s * size) % LINE_X.length;
    line = stepLine(line, BATCH_RATE, from, from + size);
  }
  return line;
}

/** The loss over all four days after each finished epoch, for a batch size that divides 4. */
export function epochLosses(size: number, epochs: number): number[] {
  const per = LINE_X.length / size;
  return Array.from({ length: epochs }, (_, e) => lossOf(batchWalk(size, (e + 1) * per)));
}

export function BatchLabAi() {
  const [size, setSize] = useState(4);
  const [steps, setSteps] = useState(0);
  const [won, reach] = useGoals();
  const perEpoch = LINE_X.length / size;
  const go = (to: number) => { setSteps(to); if (to >= perEpoch) reach(`b${size}`); };
  const from = (steps * size) % LINE_X.length;
  const line = batchWalk(size, steps);
  return (
    <section className="box turn lab" aria-label="Batch lab">
      <div className="head"><span>How many steps are in one epoch?</span>{count(won, BATCH_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Batch size">
          <span>Days in one batch:</span>
          {[1, 2, 4].map((n) => <button type="button" key={n} className="btn quiet" aria-pressed={size === n} onClick={() => { setSize(n); setSteps(0); }}>{n}</button>)}
        </div>
        <div className="row" role="group" aria-label="The four days">
          {LINE_X.map((x, i) => {
            const next = i >= from && i < from + size;
            return <span key={x} className="mono" style={{ padding: "0.4rem 0.7rem", border: "2px solid", borderColor: next ? "var(--now)" : "var(--line)", background: next ? "var(--now-wash)" : "var(--panel)", color: "var(--ink)", borderRadius: 4 }}>({x}, {LINE_Y[i]}){next ? " next" : ""}</span>;
          })}
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={() => go(steps + 1)} disabled={steps >= 200}>Take one step</button>
          <button type="button" className="btn" onClick={() => go((Math.floor(steps / perEpoch) + 1) * perEpoch)} disabled={steps >= 200}>Finish the epoch</button>
          <button type="button" className="btn quiet" onClick={() => setSteps(0)}>Start again</button>
        </div>
        <div className="lab-says mono" aria-live="polite">
          <p>Steps: <b>{steps}</b>. Finished epochs: <b>{Math.floor(steps / perEpoch)}</b>.</p>
          <p>Weight {show(line.weight)}, bias {show(line.bias)}, loss over all four days {show(lossOf(line), 3)}</p>
          {steps >= perEpoch && <p>Loss at the end of each epoch: {epochLosses(size, Math.min(5, Math.floor(steps / perEpoch))).map((v) => show(v, 2)).join(", ")}{steps / perEpoch > 5 ? ", ..." : ""}</p>}
        </div>
        <Goals items={BATCH_GOALS} won={won} />
      </div>
    </section>
  );
}
