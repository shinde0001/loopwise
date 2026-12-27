"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "After training" of C AI & Real Work. All sums are done with Math.fround, so that they give what a float in C gives. The unit test compares them with real C runs. */

const f = Math.fround;
type SetWon = (up: (w: Set<string>) => Set<string>) => void;
const add = (set: SetWon, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Tuning: choose the settings with the validation days, open the test once ---------- */
export interface Line { weight: number; bias: number }
type Day = readonly [number, number];
export const TUNE_TRAIN: Day[] = [[1, 3.4], [2, 4.7], [3, 7.3], [4, 8.8]];
export const TUNE_CHECK: Day[] = [[1.5, 4.1], [3.5, 7.9]];
export const TUNE_TEST: Day[] = [[2.5, 6.2], [4.5, 9.8]];
export const TUNE_RATES = [0.001, 0.01, 0.1, 0.2] as const;
export const TUNE_EPOCHS = [5, 20, 200, 2000] as const;
const lineError = (m: Line, [x, y]: Day) => f(f(f(m.weight * f(x)) + m.bias) - f(y));
export function lineLoss(m: Line, days: Day[]) {
  let sum = 0;
  for (const d of days) { const e = lineError(m, d); sum = f(sum + f(e * e)); }
  return f(sum / days.length);
}
export function fitLine(rate: number, epochs: number): Line {
  const m = { weight: 0, bias: 0 };
  const n = TUNE_TRAIN.length;
  for (let e = 0; e < epochs; e++) {
    let w = 0, b = 0;
    for (const d of TUNE_TRAIN) {
      const error = lineError(m, d);
      w = f(w + f(f(f(2 * error) * f(d[0])) / n));
      b = f(b + f(f(2 * error) / n));
    }
    m.weight = f(m.weight - f(f(rate) * w));
    m.bias = f(m.bias - f(f(rate) * b));
  }
  return m;
}
export const showLoss = (v: number) => (v < 1000 ? v.toFixed(3) : "too large");
interface Attempt { rate: number; epochs: number; train: number; check: number }
const TUNE_GOALS = [["explode", "Find a rate that makes the loss explode."], ["short", "Find settings that stop too early: a validation loss above 1, but not exploded."], ["good", "Reach a validation loss below 0.005."], ["once", "Open the test after at least four tries, with your best settings."]] as const;

export function TuneLabCai() {
  const [rate, setRate] = useState<number>(0.01);
  const [epochs, setEpochs] = useState<number>(20);
  const [tries, setTries] = useState<Attempt[]>([]);
  const [opened, setOpened] = useState<{ rate: number; epochs: number; loss: number } | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const best = tries.reduce<Attempt | null>((b, t) => (t.check < (b?.check ?? Infinity) ? t : b), null);
  const last = tries[tries.length - 1];
  const train = () => {
    const m = fitLine(rate, epochs);
    const t = { rate, epochs, train: lineLoss(m, TUNE_TRAIN), check: lineLoss(m, TUNE_CHECK) };
    setTries([...tries.filter((x) => x.rate !== rate || x.epochs !== epochs), t]);
    add(setWon, [!(t.check < 1000) && "explode", t.check > 1 && t.check < 1000 && "short", t.check < 0.005 && "good"]);
  };
  const open = () => {
    if (!best || opened) return;
    setOpened({ rate: best.rate, epochs: best.epochs, loss: lineLoss(fitLine(best.rate, best.epochs), TUNE_TEST) });
    add(setWon, [tries.length >= 4 && "once"]);
  };
  const says = opened ? `The test is open: loss ${showLoss(opened.loss)} for rate ${opened.rate} and ${opened.epochs} epochs. This is the number to report. If you go on tuning now, these two days are no longer a fair test: you know their result.`
    : !last ? "Nothing is trained yet. Choose a rate and a number of epochs, then train."
    : !(last.check < 1000) ? "The steps were so large that every one jumped over the goal and landed further away. No number of epochs repairs this."
    : last.check > 1 ? "The line is still far away. The steps were too small, or there were too few of them."
    : best && last.check > best.check ? `Usable, but rate ${best.rate} with ${best.epochs} epochs did better on the validation days.`
    : "The best validation loss so far. Is there a better one?";
  return (
    <section className="box turn lab" aria-label="Tuning lab">
      <div className="head"><span>Choose the settings, not the weights</span>{count(won, TUNE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">You choose the learning rate and the epochs. The training finds the weight and the bias. The test days stay in a closed envelope.</p>
        <div className="row" role="group" aria-label="Learning rate">
          <span>Rate</span>{TUNE_RATES.map((r) => <button key={r} type="button" className="btn" aria-pressed={rate === r} onClick={() => setRate(r)}>{r}</button>)}
        </div>
        <div className="row" role="group" aria-label="Epochs">
          <span>Epochs</span>{TUNE_EPOCHS.map((e) => <button key={e} type="button" className="btn" aria-pressed={epochs === e} onClick={() => setEpochs(e)}>{e}</button>)}
        </div>
        <div className="row">
          <button type="button" className="btn main" onClick={train}>Train and validate</button>
          <button type="button" className="btn" disabled={!best || !!opened} onClick={open}>{opened ? "The test is open" : "Open the test with the best settings"}</button>
        </div>
        {tries.length > 0 && <div className="table" role="group" aria-label="Your tries" tabIndex={0}>
          <table><thead><tr><th>Rate</th><th>Epochs</th><th>Training loss</th><th>Validation loss</th></tr></thead>
            <tbody>{tries.map((t) => <tr key={`${t.rate}-${t.epochs}`}><td>{t.rate}</td><td>{t.epochs}</td><td>{showLoss(t.train)}</td><td>{t === best ? <b>{showLoss(t.check)} (best)</b> : showLoss(t.check)}</td></tr>)}</tbody></table>
        </div>}
        <p className="lab-says" aria-live="polite">{says}</p>
        <Goals items={TUNE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Saving: what is in the file, and does the loaded model still say the same? ---------- */
export const SAVE_DIGITS = [2, 4, 6, 9] as const;
export type Damage = "none" | "version" | "cut";
export interface SaveChoice { digits: number; scaling: boolean; damage: Damage }
const SAVED = { mean: 250, spread: 100, weight: f(1.98765432), bias: f(6.01234567) };
/** What printf prints for %.<digits>g, for numbers of a normal size. */
export const shortG = (v: number, digits: number) => String(Number(v.toPrecision(digits)));
const boxes = (customers: number, mean: number, spread: number, weight: number, bias: number) => f(f(f(weight * f(customers - mean)) / spread) + bias);
export function savedModel({ digits, scaling, damage }: SaveChoice) {
  const lines = [`boxes-model ${damage === "version" ? 2 : 1}`];
  if (scaling) lines.push(`scaling ${SAVED.mean} ${SAVED.spread}`);
  lines.push(`weight ${shortG(SAVED.weight, digits)}`);
  if (damage !== "cut") lines.push(`bias ${shortG(SAVED.bias, digits)}`);
  const before = boxes(310, SAVED.mean, SAVED.spread, SAVED.weight, SAVED.bias);
  const problem = damage === "version" ? "wrong version" : damage === "cut" ? "the bias is missing" : null;
  const after = problem ? null : boxes(310, scaling ? SAVED.mean : 0, scaling ? SAVED.spread : 1, f(Number(shortG(SAVED.weight, digits))), f(Number(shortG(SAVED.bias, digits))));
  return { file: lines.join("\n") + "\n", before, after, problem };
}
const SAVE_GOALS = [["same", "Save a model that gives exactly the same prediction after loading."], ["round", "Lose a little: the prediction changes by less than 1 box."], ["lost", "Lose a lot, without any error message."], ["refuse", "Make the loader refuse the file in two different ways."]] as const;
const DAMAGE: Record<Damage, string> = { none: "The file is whole", version: "Written by a newer program", cut: "The last line is cut off" };

export function SaveLabCai() {
  const [c, setC] = useState<SaveChoice>({ digits: 4, scaling: true, damage: "none" });
  const [won, setWon] = useState(new Set<string>());
  const [refused, setRefused] = useState(new Set<string>());
  const set = (n: SaveChoice) => {
    setC(n);
    const r = savedModel(n);
    const no = new Set(refused);
    if (r.problem) no.add(r.problem);
    setRefused(no);
    const off = r.after === null ? null : Math.abs(r.after - r.before);
    add(setWon, [off === 0 && "same", off !== null && off > 0 && off < 1 && "round", off !== null && off > 100 && "lost", no.size >= 2 && "refuse"]);
  };
  const r = savedModel(c);
  const off = r.after === null ? 0 : Math.abs(r.after - r.before);
  const says = r.problem ? `The loader says "${r.problem}" and gives back no model. That is a good result: the program knows that it must not predict.`
    : off === 0 ? "Bit for bit the same. The loaded model is the trained model."
    : off > 100 ? "The weight and the bias are fine, but the program puts 310 customers in, where the training used 0.6. No error message appears. Only a comparison before and after shows it."
    : "Digits were cut off, so the loaded weights are neighbours of the trained ones. The prediction is a little different.";
  return (
    <section className="box turn lab" aria-label="Saving lab">
      <div className="head"><span>The same model after loading?</span>{count(won, SAVE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The model was trained in memory. Choose what goes into the file, then look at the prediction for 310 customers.</p>
        <div className="row" role="group" aria-label="Digits for each number">
          <span>Weight and bias with</span>{SAVE_DIGITS.map((d) => <button key={d} type="button" className="btn mono" aria-pressed={c.digits === d} onClick={() => set({ ...c, digits: d })}>%.{d}g</button>)}
        </div>
        <div className="row" role="group" aria-label="Scaling and damage">
          <button type="button" className="btn" aria-pressed={c.scaling} onClick={() => set({ ...c, scaling: !c.scaling })}>{c.scaling ? "The scaling is saved" : "The scaling is not saved"}</button>
          {(Object.keys(DAMAGE) as Damage[]).map((d) => <button key={d} type="button" className="btn" aria-pressed={c.damage === d} onClick={() => set({ ...c, damage: d })}>{DAMAGE[d]}</button>)}
        </div>
        <pre className="out" role="region" aria-label="The file" tabIndex={0}>{r.file}</pre>
        <p className="mono">before: {r.before.toFixed(6)} boxes<br />after: {r.after === null ? "no model" : `${r.after.toFixed(6)} boxes`}</p>
        <p className="lab-says" aria-live="polite">{says}</p>
        <Goals items={SAVE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The digit network of "Epochs and batches": 25 pixels, 6 hidden neurons, 3 outputs ---------- */
export const DIGITS = [0, 1, 7] as const;
const HIDDEN = 6;
export const SHAPES = [".###.#...##...##...#.###.", "..#...##....#....#...###.", "#####....#...#...#....#.."] as const;
/** The six training pictures, with the place of the right output. */
const PICTURES: (readonly [string, number])[] = [[SHAPES[0], 0], [SHAPES[1], 1], [SHAPES[2], 2], [".##..#..#.#..#.#..#..##..", 0], ["..#....#....#....#...###.", 1], ["####....#...#...#....#...", 2]];
interface Neuron { weights: number[]; bias: number }
export interface Reader { hidden: Neuron[]; output: Neuron[] }
export const pixels = (picture: string) => [...picture].map((c) => (c === "#" ? 1 : 0));
const fire = (n: Neuron, x: number[]) => f(1 / f(1 + f(Math.exp(-n.weights.reduce((z, w, i) => f(z + f(w * x[i])), n.bias)))));
const layer = (ns: Neuron[], x: number[]) => ns.map((n) => fire(n, x));
export const outputs = (r: Reader, x: number[]) => layer(r.output, layer(r.hidden, x));
export const biggest = (p: number[]) => p.reduce((b, v, k) => (v > p[b] ? k : b), 0);
/** The random generator of the course, started with 1. */
function generator() {
  let seed = 1;
  return () => { seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return ((seed >>> 16) & 0x7fff) / 32768 - 0.5; };
}
const newLayer = (size: number, inputs: number, random: () => number): Neuron[] => Array.from({ length: size }, () => ({ weights: Array.from({ length: inputs }, random), bias: 0 }));
const newReader = (random: () => number): Reader => ({ hidden: newLayer(HIDDEN, 25, random), output: newLayer(DIGITS.length, HIDDEN, random) });
const move = (n: Neuron, x: number[], step: number) => { n.weights = n.weights.map((w, i) => f(w - f(step * x[i]))); n.bias = f(n.bias - step); };
/** One training step with a rate of 1: all blame first, then all weights move. */
function learn(r: Reader, x: number[], place: number) {
  const h = layer(r.hidden, x);
  const p = layer(r.output, h);
  const outBlame = p.map((v, k) => f(f(f(f(2 * f(v - (k === place ? 1 : 0))) / DIGITS.length) * v) * f(1 - v)));
  const hiddenBlame = h.map((v, i) => f(f(outBlame.reduce((sum, b, k) => f(sum + f(b * r.output[k].weights[i])), 0) * v) * f(1 - v)));
  r.output.forEach((n, k) => move(n, h, outBlame[k]));
  r.hidden.forEach((n, i) => move(n, x, hiddenBlame[i]));
}
/** The network after 200 epochs with the six pictures. */
export function trainReader(): Reader {
  const r = newReader(generator());
  for (let e = 0; e < 200; e++) for (const [s, place] of PICTURES) learn(r, pixels(s), place);
  return r;
}
let ready: Reader | null = null;
const reader = () => (ready ??= trainReader());
const SLIPS = [["A clean 7", SHAPES[2]], ["A clean 1", SHAPES[1]], ["A clean 0", SHAPES[0]], ["A 1 on the left", ".#...##....#....#...###.."], ["A 4", "#..#.#..#.#####...#....#."], ["Only a line", "#####...................."], ["Empty paper", "."]] as const;
const SLIP_GOALS = [["read", "Let the machine read a digit without a person."], ["ask", "Change a clean digit until the machine is not sure."], ["fooled", "Find a picture that is no digit, but is read with a biggest output of 0.80 or more."], ["person", "Move the threshold so high that even a clean 7 goes to a person."]] as const;

export function SlipLabCai() {
  const [picture, setPicture] = useState<string>(SHAPES[2]);
  const [touched, setTouched] = useState(false);
  const [limit, setLimit] = useState(80);
  const [won, setWon] = useState(new Set<string>());
  const p = outputs(reader(), pixels(picture));
  const best = biggest(p);
  const sure = p[best] >= limit / 100;
  const look = (pic: string, t: number, changed: boolean) => {
    const q = outputs(reader(), pixels(pic));
    const top = q[biggest(q)];
    add(setWon, [top >= t / 100 && t >= 50 && (SHAPES as readonly string[]).includes(pic) && "read", changed && top < t / 100 && t <= 90 && "ask", pic === SLIPS[5][1] && top >= 0.8 && t <= 80 && "fooled", pic === SHAPES[2] && top < t / 100 && "person"]);
  };
  const choose = (pic: string) => { const full = pic.padEnd(25, "."); setPicture(full); setTouched(false); look(full, limit, false); };
  const flip = (i: number) => { const n = picture.slice(0, i) + (picture[i] === "#" ? "." : "#") + picture.slice(i + 1); setPicture(n); setTouched(true); look(n, limit, true); };
  return (
    <section className="box turn lab" aria-label="Slip lab">
      <div className="head"><span>Read it, or ask a person?</span>{count(won, SLIP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Press a pixel to add or remove ink. The outputs come from the network that you trained in "Epochs and batches", with six pictures.</p>
        <div className="row" role="group" aria-label="Pictures to start from">
          {SLIPS.map(([name, pic]) => <button key={name} type="button" className="btn" aria-pressed={picture === pic.padEnd(25, ".")} onClick={() => choose(pic)}>{name}</button>)}
        </div>
        <div role="group" aria-label="The picture, 5 by 5 pixels" style={{ display: "grid", gridTemplateColumns: "repeat(5, 2.75rem)", gap: 3, margin: "1.1rem 0" }}>
          {[...picture].map((c, i) => <button key={i} type="button" aria-pressed={c === "#"} aria-label={`Row ${Math.floor(i / 5) + 1}, column ${(i % 5) + 1}, ink`} onClick={() => flip(i)} style={{ height: "2.75rem", padding: 0, cursor: "pointer", border: "1.5px solid var(--soft)", borderRadius: 3, background: c === "#" ? "var(--ink)" : "var(--panel)" }} />)}
        </div>
        {p.map((v, k) => (
          <div key={DIGITS[k]} style={{ display: "grid", gridTemplateColumns: "1.5rem 3.2rem minmax(0, 1fr)", gap: "0.6rem", alignItems: "center", margin: "0.35rem 0" }}>
            <b>{DIGITS[k]}</b><span className="mono">{v.toFixed(2)}</span>
            <span aria-hidden="true" style={{ height: "0.9rem", border: "1px solid var(--soft)", borderRadius: 3, overflow: "hidden" }}><span style={{ display: "block", height: "100%", width: `${v * 100}%`, background: k === best ? "var(--now)" : "var(--soft)" }} /></span>
          </div>
        ))}
        <p><label>Threshold {(limit / 100).toFixed(2)}<br /><input type="range" min={0} max={99} value={limit} style={{ width: "100%", maxWidth: "24rem" }} onChange={(e) => { const t = Number(e.target.value); setLimit(t); look(picture, t, touched); }} /></label></p>
        <p className="lab-says" aria-live="polite"><b>{sure ? `Read as ${DIGITS[best]}.` : "Not sure: a person looks at it."}</b> The biggest output is {p[best].toFixed(2)}, and the threshold is {(limit / 100).toFixed(2)}.</p>
        <Goals items={SLIP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The app: load, prepare, predict, decide, log ---------- */
export type FileState = "good" | "missing" | "newer" | "damaged";
export const APP_FILES: Record<FileState, { name: string; text: string | null }> = {
  good: { name: "A good file", text: "boxes-model 1\n250 100\n2 6\n100 400\n" },
  missing: { name: "No file", text: null },
  newer: { name: "Version 2", text: "boxes-model 2\n250 100\n2 6\n100 400\n" },
  damaged: { name: "A wrong weight", text: "boxes-model 1\n250 100\n200 6\n100 400\n" },
};
export const APP_REQUESTS = ["300", "3OO", "4000", "", "180"] as const;
export interface AppRun { stopped: "load" | "prepare" | "decide" | null; steps: string[]; answer: string; log: string }
export function runApp(file: FileState, text: string): AppRun {
  const person = "A person decides.";
  if (file === "missing" || file === "newer") return { stopped: "load", steps: [file === "missing" ? "the file cannot be opened" : "the version is not 1"], answer: `No model today. ${person}`, log: "" };
  const weight = file === "damaged" ? 200 : 2;
  const steps = ["version 1, seven numbers"];
  const value = /^\d+$/.test(text) ? Number(text) : null;
  if (value === null || value < 100 || value > 400) return { stopped: "prepare", steps: [...steps, value === null ? "this is not a number" : "outside 100 to 400"], answer: person, log: `model 1, input "${text}", refused` };
  const x = f(f(value - 250) / 100);
  const p = f(f(weight * x) + 6);
  steps.push(`x = ${x.toFixed(2)}`, `p = ${p.toFixed(2)} boxes`);
  const fine = p >= 0 && p <= 12;
  steps.push(fine ? "between 0 and 12" : "not between 0 and 12");
  return { stopped: fine ? null : "decide", steps, answer: fine ? `Order ${p.toFixed(0)} boxes.` : person, log: `model 1, input "${text}", p ${p.toFixed(2)}, ${fine ? "order" : "person"}` };
}
const APP_STEPS = ["load", "prepare", "predict", "decide"] as const;
const APP_GOALS = [["order", "Let one request pass all four functions."], ["load", "Stop a run in load."], ["prepare", "Stop two different requests in prepare."], ["decide", "Let a bad prediction pass predict, and see decide stop it."]] as const;

export function AppLabCai() {
  const [file, setFile] = useState<FileState>("good");
  const [text, setText] = useState<string>("300");
  const [won, setWon] = useState(new Set<string>());
  const [bad, setBad] = useState(new Set<string>());
  const go = (nf: FileState, nt: string) => {
    setFile(nf);
    setText(nt);
    const r = runApp(nf, nt);
    const b = new Set(bad);
    if (r.stopped === "prepare") b.add(nt);
    setBad(b);
    add(setWon, [r.stopped === null && "order", r.stopped === "load" && "load", b.size >= 2 && "prepare", r.stopped === "decide" && "decide"]);
  };
  const r = runApp(file, text);
  return (
    <section className="box turn lab" aria-label="App lab">
      <div className="head"><span>The way of one request</span>{count(won, APP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the model file and what somebody typed. Then see which function stops the request.</p>
        <div className="row" role="group" aria-label="Model file">
          {(Object.keys(APP_FILES) as FileState[]).map((k) => <button key={k} type="button" className="btn" aria-pressed={file === k} onClick={() => go(k, text)}>{APP_FILES[k].name}</button>)}
        </div>
        <div className="row" role="group" aria-label="Typed text">
          {APP_REQUESTS.map((q) => <button key={q} type="button" className="btn mono" aria-pressed={text === q} onClick={() => go(file, q)}>{q === "3OO" ? "3OO (letters)" : q || "(nothing)"}</button>)}
        </div>
        <ol style={{ margin: "1.1rem 0", paddingLeft: "1.4rem" }}>
          {APP_STEPS.map((s, i) => <li key={s} style={{ margin: "0.3rem 0", padding: "0.3rem 0.6rem", borderLeft: `5px solid var(${i >= r.steps.length ? "--line" : r.stopped === s ? "--bad" : "--good"})` }}><code>{s}</code>: {i >= r.steps.length ? "not reached" : `${r.steps[i]}${r.stopped === s ? ". It stops here." : ""}`}</li>)}
        </ol>
        <p className="lab-says" aria-live="polite"><b>{r.answer}</b> {r.log ? <>The log gets: <code>{r.log}</code></> : "There is no model, so no request is logged."}</p>
        <Goals items={APP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Drift: a limit and a number of weeks in a row ---------- */
export const DRIFT_USUAL = 250;
export const DRIFT_SPREAD = 20;
export const DRIFT_CASES = [
  { id: "quiet", name: "Quiet weeks", means: [251, 246, 258, 243, 255, 249, 261, 252], begins: null },
  { id: "holiday", name: "One holiday week", means: [251, 246, 258, 310, 255, 249, 261, 252], begins: null },
  { id: "growth", name: "Slow growth", means: [251, 254, 259, 266, 272, 281, 288, 297], begins: 4 },
  { id: "sudden", name: "A new shopping street", means: [251, 246, 258, 243, 312, 308, 315, 310], begins: 5 },
] as const;
export const movedBy = (mean: number) => f(Math.abs(f(mean - DRIFT_USUAL)) / DRIFT_SPREAD);
/** The first week with an alarm, counted from 1, or 0. */
export function alarmWeek(means: readonly number[], limit: number, row: number) {
  let inRow = 0;
  for (let w = 0; w < means.length; w++) {
    inRow = movedBy(means[w]) > f(limit) ? inRow + 1 : 0;
    if (inRow >= row) return w + 1;
  }
  return 0;
}
export function driftVerdict(alarm: number, begins: number | null): "right" | "false alarm" | "too late" {
  if (begins === null) return alarm ? "false alarm" : "right";
  if (alarm && alarm < begins) return "false alarm";
  return alarm && alarm <= begins + 2 ? "right" : "too late";
}
const DRIFT_GOALS = [["false", "Make an alarm that nobody needs, in the quiet weeks."], ["late", "Miss the slow growth, or notice it too late."], ["holiday", "Ignore the holiday week, but notice the new shopping street."], ["all", "Get all four rows right."]] as const;

export function DriftLabCai() {
  const [limit, setLimit] = useState(4);
  const [row, setRow] = useState(1);
  const [won, setWon] = useState(new Set<string>());
  const judge = (l: number, r: number) => DRIFT_CASES.map((c) => { const alarm = alarmWeek(c.means, l / 10, r); return { alarm, verdict: driftVerdict(alarm, c.begins) }; });
  const set = (l: number, r: number) => {
    setLimit(l);
    setRow(r);
    const [quiet, holiday, growth, sudden] = judge(l, r).map((x) => x.verdict);
    add(setWon, [quiet === "false alarm" && "false", growth === "too late" && "late", holiday === "right" && sudden === "right" && "holiday", [quiet, holiday, growth, sudden].every((v) => v === "right") && "all"]);
  };
  const now = judge(limit, row);
  const right = now.filter((x) => x.verdict === "right").length;
  return (
    <section className="box turn lab" aria-label="Drift lab">
      <div className="head"><span>When should the alarm ring?</span>{count(won, DRIFT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Training had a mean of 250 customers a day and a spread of 20. Each cell shows how far a week has moved, in spreads. A week above the limit is marked with a star.</p>
        <p><label>Limit {(limit / 10).toFixed(1)}<br /><input type="range" min={1} max={35} value={limit} style={{ width: "100%", maxWidth: "24rem" }} onChange={(e) => set(Number(e.target.value), row)} /></label></p>
        <div className="row" role="group" aria-label="Weeks in a row before the alarm">
          <span>Weeks in a row</span>{[1, 2, 3].map((r) => <button key={r} type="button" className="btn" aria-pressed={row === r} onClick={() => set(limit, r)}>{r}</button>)}
        </div>
        <div className="table" role="group" aria-label="Eight weeks in four situations" tabIndex={0}>
          <table>
            <thead><tr><th>Situation</th><th>Alarm</th>{DRIFT_CASES[0].means.map((_, w) => <th key={w}>W{w + 1}</th>)}</tr></thead>
            <tbody>{DRIFT_CASES.map((c, i) => (
              <tr key={c.id}><td>{c.name}</td><td><b>{now[i].alarm ? `week ${now[i].alarm}` : "none"}</b><br />{now[i].verdict}</td>
                {c.means.map((m, w) => { const s = movedBy(m) > f(limit / 10); return <td key={w} style={{ background: s ? "var(--now-wash)" : undefined, paddingInline: "0.4rem", whiteSpace: "nowrap" }}>{movedBy(m).toFixed(2)}{s ? " *" : ""}</td>; })}</tr>
            ))}</tbody>
          </table>
        </div>
        <p className="lab-says" aria-live="polite">{right} of 4 situations are handled right. {limit < 7 && row === 1 ? "The limit is so low that normal weeks ring the bell." : limit > 22 ? "The limit is so high that slow changes pass under it." : row === 1 ? "One single strange week is enough for an alarm now." : row === 3 ? "Three weeks are a long time to wait, but a single strange week cannot disturb you." : "Two weeks in a row: a single strange week is ignored."}</p>
        <Goals items={DRIFT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Fairness: one number for all, or one number for each group ---------- */
export const BARRED = "####...#..####...#...#...";
export const BAR_CHOICES = [0, 3, 30, 150] as const;
const messy = (shape: string, random: () => number) => pixels(shape).map((v) => (random() < f(-0.4) ? 1 - v : v));
const measured = new Map<number, [number, number]>();
/** Trains on 300 rounds, of which `barred` show a 7 with a bar. Gives the right answers of 100 test slips without and 100 with a bar. */
export function groupResult(barred: number): [number, number] {
  const known = measured.get(barred);
  if (known) return known;
  const random = generator();
  const r = newReader(random);
  for (let round = 0; round < 300; round++) {
    const bar = barred > 0 && round % (300 / barred) === 0;
    [SHAPES[0], SHAPES[1], bar ? BARRED : SHAPES[2]].forEach((s, place) => learn(r, messy(s, random), place));
  }
  const count = (shape: string) => { let n = 0; for (let s = 0; s < 100; s++) if (biggest(outputs(r, messy(shape, random))) === 2) n++; return n; };
  const plain = count(SHAPES[2]);
  const right: [number, number] = [plain, count(BARRED)];
  measured.set(barred, right);
  return right;
}
/** The average over all customers, when `share` percent of them write the 7 with a bar. */
export const together = ([plain, bar]: [number, number], share: number) => (plain * (100 - share) + bar * share) / 100;
const GROUP_GOALS = [["hide", "Get an average of 95 or more, while one group is below 70."], ["same", "Without training again, make the average fall below 85."], ["few", "Lift the weak group above 80 with only 3 training slips."], ["fair", "Bring both groups to 99 or more."]] as const;

export function GroupLabCai() {
  const [barred, setBarred] = useState<number>(0);
  const [share, setShare] = useState(20);
  const [won, setWon] = useState(new Set<string>());
  const set = (b: number, s: number) => {
    setBarred(b);
    setShare(s);
    const r = groupResult(b);
    const all = together(r, s);
    add(setWon, [all >= 95 && r[1] < 70 && "hide", b === 0 && all < 85 && "same", b === 3 && r[1] > 80 && "few", Math.min(...r) >= 99 && "fair"]);
  };
  const r = groupResult(barred);
  const all = together(r, share);
  const rows = [["All customers together", all], ["7 without a bar", r[0]], ["7 with a bar", r[1]]] as const;
  return (
    <section className="box turn lab" aria-label="Group lab">
      <div className="head"><span>One average, two groups</span>{count(won, GROUP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The reader learns from 300 sevens. You decide how many of them have a bar, and how many customers write that way.</p>
        <div className="row" role="group" aria-label="Training sevens with a bar">
          <span>Training slips with a bar</span>{BAR_CHOICES.map((b) => <button key={b} type="button" className="btn" aria-pressed={barred === b} onClick={() => set(b, share)}>{b}</button>)}
        </div>
        <p><label>Customers who write a bar: {share} of 100<br /><input type="range" min={1} max={60} value={share} style={{ width: "100%", maxWidth: "24rem" }} onChange={(e) => set(barred, Number(e.target.value))} /></label></p>
        {rows.map(([name, v], i) => (
          <div key={name} style={{ margin: "0.6rem 0" }}>
            <span>{name}: <b>{i ? v : v.toFixed(1)} of 100 right</b></span>
            <span aria-hidden="true" style={{ display: "block", height: "0.9rem", border: "1px solid var(--soft)", borderRadius: 3, overflow: "hidden" }}><span style={{ display: "block", height: "100%", width: `${v}%`, background: i ? "var(--now)" : "var(--soft)" }} /></span>
          </div>
        ))}
        <p className="lab-says" aria-live="polite">{r[1] < 70 ? (all >= 95 ? "A report with one number would look good. The customers with a bar would not agree." : "The reader is the same as before. Only the mix of customers has changed, and the average with it.") : r[1] < 99 ? "A few examples helped a lot, but one group still gets more mistakes than the other." : "Both groups get the same service, so the average no longer hides anything here."}</p>
        <Goals items={GROUP_GOALS} won={won} />
      </div>
    </section>
  );
}
