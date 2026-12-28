"use client";
import { useState, type ReactNode } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the first eight lessons of Python Deep Learning. The unit test compares the calculations with a real Python run. */

export const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

export interface Neuron { w1: number; w2: number; bias: number }
export const zOf = (n: Neuron, x1: number, x2: number) => n.w1 * x1 + n.w2 * x2 + n.bias;

/** The dock: two sensors, three neurons with a hard step. */
export interface Dock { anyBias: number; bothBias: number; bothWeight: number }
export function dock(d: Dock, a: number, b: number) {
  const any = a + b + d.anyBias > 0 ? 1 : 0;
  const both = a + b + d.bothBias > 0 ? 1 : 0;
  return { any, both, alarm: any + d.bothWeight * both - 0.5 > 0 ? 1 : 0 };
}

export const BENDS = { step: (z: number) => (z > 0 ? 1 : 0), sigmoid, tanh: Math.tanh, relu: (z: number) => Math.max(0, z) } as const;
export type Bend = keyof typeof BENDS;

export function softmax(scores: number[]) {
  const top = Math.max(...scores);
  const e = scores.map((s) => Math.exp(s - top));
  const sum = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / sum);
}

/** The tiny chain of the backpropagation lesson: z = w1*x + b1, h = relu(z), p = w2*h + b2. */
export interface Chain { w1: number; b1: number; w2: number; b2: number }
export const CHAIN_X = 2, CHAIN_Y = 5;
export const CHAIN_START: Chain = { w1: 1, b1: -1, w2: 3, b2: 0 };
export function forward(c: Chain) {
  const z = c.w1 * CHAIN_X + c.b1;
  const h = Math.max(0, z);
  const p = c.w2 * h + c.b2;
  return { z, h, p, loss: (p - CHAIN_Y) ** 2 };
}
export function backward(c: Chain): Chain {
  const { z, h, p } = forward(c);
  const dp = 2 * (p - CHAIN_Y);
  const dz = dp * c.w2 * (z > 0 ? 1 : 0);
  return { w2: dp * h, b2: dp, w1: dz * CHAIN_X, b1: dz };
}
export function chainStep(c: Chain, rate: number): Chain {
  const g = backward(c);
  return { w1: c.w1 - rate * g.w1, b1: c.b1 - rate * g.b1, w2: c.w2 - rate * g.w2, b2: c.b2 - rate * g.b2 };
}

/** The shape of A @ B, or null when the inner numbers differ. */
export const matmulShape = (rows: number, inner: number, other: number, cols: number) => (inner === other ? [rows, cols] : null);

/** Weights and biases of 64 inputs, one hidden layer and 10 outputs. No hidden layer when `hidden` is 0. */
export const parameterCount = (hidden: number) => (hidden === 0 ? 64 * 10 + 10 : 64 * hidden + hidden + hidden * 10 + 10);

/** One weight on the shared line with the bias at 0.6, as in PyTorch: the slope is added to `grad` until it is cleared. */
export const lineSlope = (w: number, b = 0.6) => [1, 2, 3, 4].reduce((s, x, i) => s + (2 * (w * x + b - [3, 5, 7, 9][i]) * x) / 4, 0);
export function loopStep(state: { w: number; grad: number }, clear: boolean) {
  const grad = (clear ? 0 : state.grad) + lineSlope(state.w);
  return { w: state.w - 0.05 * grad, grad };
}

/** Real run: 100 training pictures of digits, SGD 0.1, batches of 32, seed 0. */
export const FIT = [
  { epochs: 10, trainLoss: 2.033, valLoss: 2.136, train: 39, val: 73 },
  { epochs: 30, trainLoss: 0.984, valLoss: 1.278, train: 84, val: 195 },
  { epochs: 100, trainLoss: 0.107, valLoss: 0.489, train: 100, val: 249 },
  { epochs: 300, trainLoss: 0.018, valLoss: 0.572, train: 100, val: 252 },
] as const;

/** Never shows "-0.00". */
const show = (n: number, digits = 2) => { const s = n.toFixed(digits); return Number(s) === 0 ? (0).toFixed(digits) : s; };

type Goal = readonly (readonly [string, string])[];
function useGoals() {
  const [won, setWon] = useState(new Set<string>());
  const reach = (...goals: (string | false)[]) => {
    const found = goals.filter((g): g is string => !!g);
    if (found.length) setWon((w) => new Set([...w, ...found]));
  };
  return [won, reach] as const;
}

function Lab({ name, title, goals, won, children }: { name: string; title: string; goals: Goal; won: Set<string>; children: ReactNode }) {
  return (
    <section className="box turn lab" aria-label={name}>
      <div className="head"><span>{title}</span>{count(won, goals)}</div>
      <div className="pad">{children}<Goals items={goals} won={won} /></div>
    </section>
  );
}
function Knob({ name, value, set, by = 0.5, digits = 1 }: { name: string; value: number; set: (n: number) => void; by?: number; digits?: number }) {
  return (
    <div className="row" role="group" aria-label={name}>
      <span className="mono"><b>{name}</b> {show(value, digits)}</span>
      <button type="button" className="btn quiet" onClick={() => set(value - by)}>{name} down</button>
      <button type="button" className="btn quiet" onClick={() => set(value + by)}>{name} up</button>
    </div>
  );
}
function Pick<T extends string | number>({ label, options, value, set }: { label: string; options: readonly T[]; value: T; set: (v: T) => void }) {
  return (
    <div className="row" role="group" aria-label={label}>
      <span>{label}:</span>
      {options.map((o) => <button type="button" key={o} className={value === o ? "btn" : "btn quiet"} aria-pressed={value === o} onClick={() => set(o)}>{o}</button>)}
    </div>
  );
}

/* ---------- One neuron ---------- */
const NEURON_GOALS = [["send", "Make the neuron send the van for 200 customers on an ordinary evening."], ["only", "Make it send only when there are 200 customers and a holiday, of the four evenings."], ["sure", "Get a p above 0.95 for the busiest evening."]] as const;
const EVENINGS = [[0, 0], [0, 1], [2, 0], [2, 1]] as const;
export function neuronGoals(n: Neuron) {
  const yes = EVENINGS.map(([a, b]) => zOf(n, a, b) > 0);
  return [...(yes[2] ? ["send"] : []), ...(yes[3] && !yes[0] && !yes[1] && !yes[2] ? ["only"] : []), ...(sigmoid(zOf(n, 2, 1)) > 0.95 ? ["sure"] : [])];
}
export function NeuronLabDeep() {
  const [n, setN] = useState<Neuron>({ w1: 1, w2: 2, bias: -3.5 });
  const [won, reach] = useGoals();
  const turn = (m: Neuron) => { setN(m); reach(...neuronGoals(m)); };
  return (
    <Lab name="Neuron lab" title="Two weights and a bias" goals={NEURON_GOALS} won={won}>
      <Knob name="customers weight" value={n.w1} set={(w1) => turn({ ...n, w1 })} />
      <Knob name="holiday weight" value={n.w2} set={(w2) => turn({ ...n, w2 })} />
      <Knob name="bias" value={n.bias} set={(bias) => turn({ ...n, bias })} />
      <ul className="lab-says mono" aria-live="polite">
        {EVENINGS.map(([a, b]) => <li key={`${a}${b}`}>{a} hundred, holiday {b}: z {show(zOf(n, a, b), 1)}, p {show(sigmoid(zOf(n, a, b)))}, {zOf(n, a, b) > 0 ? "send" : "wait"}</li>)}
      </ul>
    </Lab>
  );
}

/* ---------- Layers: the dock ---------- */
const DOCK_GOALS = [["alarm", "Make the alarm ring for exactly one sensor, and stay quiet otherwise."], ["or", "Make the alarm ring whenever at least one sensor is on."], ["both", "Make the alarm ring only when both sensors are on."]] as const;
const PAIRS = [[0, 0], [0, 1], [1, 0], [1, 1]] as const;
export function dockGoals(d: Dock) {
  const out = PAIRS.map(([a, b]) => dock(d, a, b).alarm).join("");
  return out === "0110" ? ["alarm"] : out === "0111" ? ["or"] : out === "0001" ? ["both"] : [];
}
export function LayerLabDeep() {
  const [d, setD] = useState<Dock>({ anyBias: -0.5, bothBias: -1.5, bothWeight: 0 });
  const [won, reach] = useGoals();
  const turn = (e: Dock) => { setD(e); reach(...dockGoals(e)); };
  return (
    <Lab name="Dock lab" title="Three neurons, two sensors" goals={DOCK_GOALS} won={won}>
      <Knob name="any bias" value={d.anyBias} by={1} set={(anyBias) => turn({ ...d, anyBias })} />
      <Knob name="both bias" value={d.bothBias} by={1} set={(bothBias) => turn({ ...d, bothBias })} />
      <Knob name="weight of both" value={d.bothWeight} by={1} set={(bothWeight) => turn({ ...d, bothWeight })} />
      <ul className="lab-says mono" aria-live="polite">
        {PAIRS.map(([a, b]) => { const r = dock(d, a, b); return <li key={`${a}${b}`}>sensors {a} {b}: any {r.any}, both {r.both}, alarm {r.alarm}</li>; })}
      </ul>
    </Lab>
  );
}

/* ---------- Activation functions ---------- */
const BEND_GOALS = [["zero", "Find a z and a bend that give exactly 0."], ["neg", "Find an output below 0."], ["big", "Find an output above 2."]] as const;
export function bendGoals(bend: Bend, z: number) {
  const out = BENDS[bend](z);
  return [...(out === 0 ? ["zero"] : []), ...(out < 0 ? ["neg"] : []), ...(out > 2 ? ["big"] : [])];
}
export function BendLabDeep() {
  const [bend, setBend] = useState<Bend>("sigmoid");
  const [z, setZ] = useState(1);
  const [won, reach] = useGoals();
  const go = (b: Bend, v: number) => { setBend(b); setZ(v); reach(...bendGoals(b, v)); };
  return (
    <Lab name="Bend lab" title="One z, four bends" goals={BEND_GOALS} won={won}>
      <Pick label="Bend" options={Object.keys(BENDS) as Bend[]} value={bend} set={(b) => go(b, z)} />
      <Knob name="z" value={z} by={1} digits={0} set={(v) => go(bend, v)} />
      <p className="lab-says mono" aria-live="polite">{bend} of {show(z, 0)} is {show(BENDS[bend](z), 3)}</p>
    </Lab>
  );
}

/* ---------- Backpropagation ---------- */
const BACK_GOALS = [["step", "Take one step and watch the loss fall."], ["low", "Bring the loss below 0.001."], ["over", "Pick a rate that makes the loss grow."]] as const;
export function BackLabDeep() {
  const [c, setC] = useState<Chain>(CHAIN_START);
  const [rate, setRate] = useState(0.01);
  const [won, reach] = useGoals();
  const f = forward(c), g = backward(c);
  const step = () => {
    const next = chainStep(c, rate);
    const loss = forward(next).loss;
    setC(next);
    reach(loss < f.loss && "step", loss < 0.001 && "low", loss > f.loss && "over");
  };
  return (
    <Lab name="Backpropagation lab" title="Forward, backward, step" goals={BACK_GOALS} won={won}>
      <Pick label="Rate" options={[0.01, 0.03, 0.1] as const} value={rate as 0.01} set={setRate} />
      <div className="row"><button type="button" className="btn" onClick={step}>One step</button><button type="button" className="btn quiet" onClick={() => setC(CHAIN_START)}>Start again</button></div>
      <ul className="lab-says mono" aria-live="polite">
        <li>forward: z {show(f.z)}, h {show(f.h)}, p {show(f.p)}, loss {show(f.loss, 4)}</li>
        {(["w1", "b1", "w2", "b2"] as const).map((k) => <li key={k}>{k} {show(c[k])}, slope {show(g[k])}</li>)}
      </ul>
    </Lab>
  );
}

/* ---------- Tensors: shapes ---------- */
const SHAPE_GOALS = [["fit", "Make two shapes that can be multiplied."], ["clash", "Make two shapes that cannot."], ["digits", "Get a result of 4 rows and 10 columns."]] as const;
export function shapeGoals(a: number, b: number, c: number, d: number) {
  const s = matmulShape(a, b, c, d);
  return s ? ["fit", ...(s[0] === 4 && s[1] === 10 ? ["digits"] : [])] : ["clash"];
}
export function MatmulLabDeep() {
  const [s, setS] = useState([4, 2, 3, 1]);
  const [won, reach] = useGoals();
  const sizes = [1, 2, 3, 4, 10, 64] as const;
  const set = (i: number, v: number) => { const next = s.map((old, j) => (i === j ? v : old)); setS(next); reach(...shapeGoals(next[0], next[1], next[2], next[3])); };
  const r = matmulShape(s[0], s[1], s[2], s[3]);
  return (
    <Lab name="Shape lab" title="Which shapes fit together?" goals={SHAPE_GOALS} won={won}>
      {["A rows", "A columns", "B rows", "B columns"].map((label, i) => <Pick key={label} label={label} options={sizes} value={s[i] as 1} set={(v) => set(i, v)} />)}
      <p className="lab-says mono" aria-live="polite">({s[0]}, {s[1]}) @ ({s[2]}, {s[3]}): {r ? `shape (${r[0]}, ${r[1]})` : `error, ${s[1]} and ${s[2]} differ`}</p>
    </Lab>
  );
}

/* ---------- Building a network: count the numbers ---------- */
const COUNT_GOALS = [["none", "Count the network without a hidden layer."], ["lesson", "Find the network of this lesson: 2410 numbers."], ["big", "Find a network with more than 4000 numbers."]] as const;
export const countGoals = (hidden: number) => [...(hidden === 0 ? ["none"] : []), ...(parameterCount(hidden) === 2410 ? ["lesson"] : []), ...(parameterCount(hidden) > 4000 ? ["big"] : [])];
export function CountLabDeep() {
  const [h, setH] = useState(8);
  const [won, reach] = useGoals();
  return (
    <Lab name="Counting lab" title="64 pixels in, 10 scores out" goals={COUNT_GOALS} won={won}>
      <Pick label="Hidden neurons" options={[0, 8, 16, 32, 64] as const} value={h as 8} set={(v) => { setH(v); reach(...countGoals(v)); }} />
      <p className="lab-says mono" aria-live="polite">{h === 0 ? "64 * 10 + 10" : `64 * ${h} + ${h} + ${h} * 10 + 10`} = {parameterCount(h)} numbers to learn</p>
    </Lab>
  );
}

/* ---------- The training loop: clear the slopes or not ---------- */
const LOOP_GOALS = [["clean", "With clearing on, bring w between 1.8 and 2.3."], ["dirty", "Turn clearing off and step until w shoots past 3."], ["back", "With clearing off, watch w move away from the answer and turn back."]] as const;
export function LoopLabDeep() {
  const [clear, setClear] = useState(true);
  const [state, setState] = useState({ w: 0, grad: 0 });
  const [steps, setSteps] = useState(0);
  const [won, reach] = useGoals();
  const step = () => {
    const next = loopStep(state, clear);
    setState(next);
    setSteps(steps + 1);
    reach(clear && next.w > 1.8 && next.w < 2.3 && "clean", !clear && next.w > 3 && "dirty", !clear && next.w < state.w && "back");
  };
  return (
    <Lab name="Training loop lab" title="One weight, with and without zero_grad" goals={LOOP_GOALS} won={won}>
      <div className="row">
        <button type="button" className={clear ? "btn" : "btn quiet"} aria-pressed={clear} onClick={() => { setClear(!clear); setState({ w: 0, grad: 0 }); setSteps(0); }}>clear the slopes: {clear ? "on" : "off"}</button>
        <button type="button" className="btn" onClick={step}>One step</button>
        <button type="button" className="btn quiet" onClick={() => { setState({ w: 0, grad: 0 }); setSteps(0); }}>Start again</button>
      </div>
      <p className="lab-says mono" aria-live="polite">step {steps}: grad used {show(state.grad)}, w {show(state.w)}</p>
    </Lab>
  );
}

/* ---------- Testing: when to stop ---------- */
const FIT_GOALS = [["all", "Find the first number of epochs that gets all 100 training pictures right."], ["best", "Find the number of epochs with the smallest validation loss."], ["over", "Find where the training loss still falls but the validation loss has risen."]] as const;
export const fitGoals = (epochs: number) => (epochs === 100 ? ["all", "best"] : epochs === 300 ? ["over"] : []);
export function FitLabDeep() {
  const [epochs, setEpochs] = useState<number>(10);
  const [won, reach] = useGoals();
  const row = FIT.find((r) => r.epochs === epochs)!;
  return (
    <Lab name="Fitting lab" title="100 training pictures: how long to train?" goals={FIT_GOALS} won={won}>
      <Pick label="Epochs" options={FIT.map((r) => r.epochs)} value={epochs as 10} set={(v) => { setEpochs(v); reach(...fitGoals(v)); }} />
      <ul className="lab-says mono" aria-live="polite">
        <li>training: loss {show(row.trainLoss, 3)}, right {row.train} of 100</li>
        <li>validation: loss {show(row.valLoss, 3)}, right {row.val} of 287</li>
      </ul>
    </Lab>
  );
}
