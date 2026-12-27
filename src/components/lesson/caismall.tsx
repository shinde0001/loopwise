"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the modules "AI on small devices" and "Big models, explained". The unit test compares every calculation with a real C program. */

function useGoals() {
  const [won, setWon] = useState(new Set<string>());
  const reach = (...goals: (string | false)[]) => {
    const found = goals.filter((g): g is string => !!g);
    if (found.length) setWon((w) => new Set([...w, ...found]));
  };
  return [won, reach] as const;
}
/** Never shows "-0.00". */
export const show = (n: number, digits = 2) => { const s = n.toFixed(digits); return Number(s) === 0 ? (0).toFixed(digits) : s; };
/** Rounds as `round` in C does: a half goes away from zero. */
export const roundC = (n: number) => Math.sign(n) * Math.round(Math.abs(n)) + 0;

/** A bar with its value in words next to it, so that nothing depends on the colour. */
function Bar({ name, part, text, strong }: { name: string; part: number; text: string; strong?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "6.5rem 1fr 7rem", gap: "0.6rem", alignItems: "center", margin: "0.35rem 0" }}>
      <span className="mono" style={{ overflowWrap: "anywhere" }}>{strong ? <b>{name}</b> : name}</span>
      <span aria-hidden="true" style={{ height: "0.9rem", background: "var(--sunk)", borderRadius: 2, overflow: "hidden" }}>
        <span style={{ display: "block", height: "100%", width: `${Math.max(0, Math.min(1, part)) * 100}%`, background: strong ? "var(--now)" : "var(--blue)" }} />
      </span>
      <span className="mono small">{text}</span>
    </div>
  );
}

/* ---------- Living with little memory: does the plan fit on the board? ---------- */
export const BOARD = { fixed: 2000, working: 1000 } as const;
export const INPUTS = 25, OUTPUTS = 3;
export interface Plan { hidden: number; bytes: 4 | 1; minutes: number }
/** Weights and biases in the permanent memory; inputs, results and the ring (all float) in the working memory. */
export function planBytes(p: Plan) {
  const numbers = INPUTS * p.hidden + p.hidden * OUTPUTS + p.hidden + OUTPUTS;
  return { numbers, fixed: numbers * p.bytes, working: (INPUTS + p.hidden + OUTPUTS + p.minutes) * 4 };
}
const FIT_GOALS = [["float", "Fit a network with 16 hidden neurons as float."], ["small", "Find a network that fits only with weights of one byte."], ["day", "See why a whole day of readings does not fit."], ["full", "Fit 64 hidden neurons and a ring of 60 minutes together."]] as const;
export function fitGoals(p: Plan) {
  const b = planBytes(p), fits = b.fixed <= BOARD.fixed && b.working <= BOARD.working;
  return [fits && p.bytes === 4 && p.hidden === 16 && "float", fits && p.bytes === 1 && planBytes({ ...p, bytes: 4 }).fixed > BOARD.fixed && "small", p.minutes === 1440 && "day", fits && p.hidden === 64 && p.minutes === 60 && "full"];
}

export function FitLabCai() {
  const [plan, setPlan] = useState<Plan>({ hidden: 8, bytes: 4, minutes: 5 });
  const [won, reach] = useGoals();
  const set = (p: Plan) => { setPlan(p); reach(...fitGoals(p)); };
  const b = planBytes(plan);
  const okFixed = b.fixed <= BOARD.fixed, okWorking = b.working <= BOARD.working;
  return (
    <section className="box turn lab" aria-label="Memory plan lab">
      <div className="head"><span>Does the plan fit on the board?</span>{count(won, FIT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Hidden neurons">
          <span>Hidden neurons:</span>
          {[8, 16, 32, 64].map((h) => <button type="button" key={h} className="btn" aria-pressed={plan.hidden === h} onClick={() => set({ ...plan, hidden: h })}>{h}</button>)}
        </div>
        <div className="row" role="group" aria-label="Type of the weights">
          <span>Weights as:</span>
          {([4, 1] as const).map((n) => <button type="button" key={n} className="btn mono" aria-pressed={plan.bytes === n} onClick={() => set({ ...plan, bytes: n })}>{n === 4 ? "float" : "int8_t"}</button>)}
        </div>
        <div className="row" role="group" aria-label="Minutes in the ring">
          <span>Minutes in the ring:</span>
          {[5, 60, 1440].map((m) => <button type="button" key={m} className="btn" aria-pressed={plan.minutes === m} onClick={() => set({ ...plan, minutes: m })}>{m === 1440 ? "1440 (a day)" : m}</button>)}
        </div>
        <div style={{ marginTop: "1.1rem" }}>
          <Bar name="permanent" part={b.fixed / BOARD.fixed} text={`${b.fixed} of ${BOARD.fixed}`} strong={!okFixed} />
          <Bar name="working" part={b.working / BOARD.working} text={`${b.working} of ${BOARD.working}`} strong={!okWorking} />
        </div>
        <p className="lab-says" aria-live="polite">{b.numbers} weights and biases. {okFixed && okWorking ? "The plan fits." : `It does not fit: ${[!okFixed && `the permanent memory is ${b.fixed - BOARD.fixed} bytes too small`, !okWorking && `the working memory is ${b.working - BOARD.working} bytes too small`].filter(Boolean).join(", and ")}.`}</p>
        <Goals items={FIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Fixed-point numbers: move the point in a 16-bit number ---------- */
export function fixedOf(value: number, bits: number) {
  const one = 2 ** bits, stored = roundC(value * one);
  return { one, stored, back: stored / one, fits: stored >= -32768 && stored <= 32767, largest: 32767 / one };
}
const FIXED_GOALS = [["exact", "Find a value (not 0) that is stored without any error."], ["close", "Store 30.4 with an error below 0.002."], ["full", "Make a value that does not fit into 16 bits."], ["coarse", "Find an error larger than 0.02."]] as const;
export function fixedGoals(value: number, bits: number) {
  const f = fixedOf(value, bits), error = Math.abs(f.back - value);
  return [f.fits && value !== 0 && error < 1e-9 && "exact", f.fits && Math.abs(value - 30.4) < 1e-9 && error < 0.002 && "close", !f.fits && "full", f.fits && error > 0.02 && "coarse"];
}

export function FixedLabCai() {
  const [tenths, setTenths] = useState(12);
  const [bits, setBits] = useState(8);
  const [won, reach] = useGoals();
  const set = (t: number, b: number) => { setTenths(t); setBits(b); reach(...fixedGoals(t / 10, b)); };
  const value = tenths / 10, f = fixedOf(value, bits);
  return (
    <section className="box turn lab" aria-label="Fixed-point lab">
      <div className="head"><span>Where is the point?</span>{count(won, FIXED_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <label>Value <input type="range" min={-400} max={400} value={tenths} style={{ width: "min(16rem, 100%)" }} aria-valuetext={value.toFixed(1)} onChange={(e) => set(Number(e.target.value), bits)} /></label>
          <b className="mono">{value.toFixed(1)}</b>
          <button type="button" className="btn quiet" disabled={tenths <= -400} onClick={() => set(tenths - 1, bits)}>0.1 less</button>
          <button type="button" className="btn quiet" disabled={tenths >= 400} onClick={() => set(tenths + 1, bits)}>0.1 more</button>
        </div>
        <div className="row" role="group" aria-label="Bits behind the point">
          <span>Bits behind the point:</span>
          {[2, 4, 8, 10, 12].map((b) => <button type="button" key={b} className="btn" aria-pressed={bits === b} onClick={() => set(tenths, b)}>{b}</button>)}
        </div>
        <pre tabIndex={0} className="out" role="region" aria-label="The stored number" style={{ marginTop: "1rem" }}>{`one whole   ${f.one} parts\nstored      ${f.fits ? f.stored : `${f.stored} does not fit`}\nread back   ${f.fits ? f.back.toFixed(5) : "nothing useful"}\nerror       ${f.fits ? Math.abs(f.back - value).toFixed(5) : "-"}\nlargest     ${f.largest.toFixed(3)}`}</pre>
        <p className="lab-says" aria-live="polite">{!f.fits ? "The number needs more parts than 16 bits can count. Give the whole part more room." : Math.abs(f.back - value) < 1e-9 ? "This value lies exactly on a step." : "This value lies between two steps and moved to the nearest one."}</p>
        <Goals items={FIXED_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Attention: which earlier word does "bank" listen to? ---------- */
/** The hand-made lists of the lesson: water, money. */
export const LISTS = { the: [0, 0], river: [2, 0], savings: [0, 2], bank: [1, 1] } as const;
export type Word = keyof typeof LISTS;
export const NEXT_WORDS = ["flooded", "opened", "is"] as const;
export const OUT = [[2, 0], [0, 2], [0.8, 0.8]] as const;
const match = (a: readonly number[], b: readonly number[]) => a.reduce((sum, v, k) => sum + v * b[k], 0);
/** Softmax: positive shares that add up to 1. */
export function toShares(scores: readonly number[]) {
  const e = scores.map((s) => Math.exp(s)), total = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / total);
}
/** The last word looks at every word, takes its mix, and gives the chances of the next word. */
export function attend(text: readonly Word[]) {
  const now = LISTS[text[text.length - 1]];
  const scores = text.map((w) => match(now, LISTS[w]));
  const shares = toShares(scores);
  const mix = [0, 1].map((k) => text.reduce((sum, w, i) => sum + shares[i] * LISTS[w][k], 0));
  return { scores, shares, mix, chances: toShares(OUT.map((o) => match(mix, o))) };
}
const ATTEND_GOALS = [["water", "Make \"flooded\" the most likely next word."], ["money", "Make \"opened\" the most likely next word."], ["even", "Use both river and savings: \"bank\" cannot decide."], ["alone", "Give \"bank\" no helpful word at all."]] as const;
export function attendGoals(first: Word, second: Word) {
  const [flooded, opened, is] = attend([first, second, "bank"]).chances;
  const pair = new Set([first, second]);
  return [flooded > opened && flooded > is && "water", opened > flooded && opened > is && "money", pair.has("river") && pair.has("savings") && "even", first === "the" && second === "the" && "alone"];
}

export function AttendLabCai() {
  const [pair, setPair] = useState<[Word, Word]>(["the", "the"]);
  const [won, reach] = useGoals();
  const set = (p: [Word, Word]) => { setPair(p); reach(...attendGoals(...p)); };
  const text: Word[] = [...pair, "bank"];
  const r = attend(text);
  const best = r.chances.indexOf(Math.max(...r.chances));
  const tie = r.chances.filter((c) => Math.abs(c - r.chances[best]) < 1e-9).length > 1;
  return (
    <section className="box turn lab" aria-label="Attention lab">
      <div className="head"><span>What does the word bank listen to?</span>{count(won, ATTEND_GOALS)}</div>
      <div className="pad">
        {([0, 1] as const).map((at) => (
          <div className="row" role="group" aria-label={`Word ${at + 1}`} key={at}>
            <span>Word {at + 1}:</span>
            {(["the", "river", "savings"] as const).map((w) => <button type="button" key={w} className="btn" aria-pressed={pair[at] === w} onClick={() => set(at === 0 ? [w, pair[1]] : [pair[0], w])}>{w}</button>)}
          </div>
        ))}
        <p className="mono" style={{ marginTop: "1rem" }}>{pair.join(" ")} <b>bank</b> ...</p>
        <p className="small muted" style={{ marginBottom: 0 }}>Shares for the word bank</p>
        {text.map((w, i) => <Bar key={i} name={w} part={r.shares[i]} text={`${show(r.shares[i])} (score ${r.scores[i]})`} strong={i === 2} />)}
        <p className="mono">bank was (1.00, 1.00) and is now ({show(r.mix[0])}, {show(r.mix[1])}): water, money</p>
        <p className="small muted" style={{ marginBottom: 0 }}>Chances for the next word</p>
        {NEXT_WORDS.map((w, i) => <Bar key={w} name={w} part={r.chances[i]} text={show(r.chances[i])} strong={!tie && i === best} />)}
        <p className="lab-says" aria-live="polite">{tie ? "Water and money are equally strong, so \"flooded\" and \"opened\" have the same chance." : `The most likely next word is "${NEXT_WORDS[best]}", with ${show(r.chances[best])}.`} All numbers are made by hand.</p>
        <Goals items={ATTEND_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Temperature: draw the next word ---------- */
export const DRAW_SCORES = [3, 1, 2] as const;
export const drawChances = (temperature: number) => toShares(DRAW_SCORES.map((s) => s / temperature));
/** The generator of the course. Gives a number from 0 to just below 1, and the next seed. */
export function nextRandom(seed: number) {
  const s = (Math.imul(seed, 1103515245) + 12345) >>> 0;
  return { seed: s, value: ((s >>> 16) & 0x7fff) / 32768 };
}
/** Draws `n` words. Walks along the chances until the random number is used up. */
export function draw(seed: number, temperature: number, n: number) {
  const chances = drawChances(temperature), counts = [0, 0, 0];
  for (let i = 0; i < n; i++) {
    const r = nextRandom(seed);
    seed = r.seed;
    let at = 0, sum = chances[0];
    while (at < 2 && r.value >= sum) { at++; sum += chances[at]; }
    counts[at]++;
  }
  return { seed, counts };
}
const DRAW_GOALS = [["same", "Get the same word 20 times out of 20."], ["all", "Get each of the three words at least 4 times out of 20."], ["one", "Draw 20 words at temperature 1."]] as const;
export const drawGoals = (temperature: number, counts: readonly number[]) => [Math.max(...counts) === 20 && "same", Math.min(...counts) >= 4 && "all", temperature === 1 && "one"];

export function DrawLabCai() {
  const [temperature, setTemperature] = useState(1);
  const [state, setState] = useState<{ seed: number; counts: number[] | null }>({ seed: 1, counts: null });
  const [won, reach] = useGoals();
  const go = () => { const r = draw(state.seed, temperature, 20); setState(r); reach(...drawGoals(temperature, r.counts)); };
  const chances = drawChances(temperature);
  return (
    <section className="box turn lab" aria-label="Temperature lab">
      <div className="head"><span>Draw the next word</span>{count(won, DRAW_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Temperature">
          <span>Temperature:</span>
          {[0.1, 0.5, 1, 2, 10].map((t) => <button type="button" key={t} className="btn" aria-pressed={temperature === t} onClick={() => { setTemperature(t); setState((s) => ({ ...s, counts: null })); }}>{t}</button>)}
        </div>
        <div style={{ margin: "1rem 0" }}>{NEXT_WORDS.map((w, i) => <Bar key={w} name={w} part={chances[i]} text={show(chances[i])} strong={i === 0} />)}</div>
        <button type="button" className="btn main" onClick={go}>Draw 20 words</button>
        <p className="lab-says" aria-live="polite">{state.counts ? <>In 20 draws: {NEXT_WORDS.map((w, i) => `${w} ${state.counts![i]}`).join(", ")}.</> : "Each word is drawn as often, on average, as its chance says."}</p>
        <Goals items={DRAW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Quantized weights: one scale, or one for each block ---------- */
/** The largest whole number: 127 with 8 bits, 7 with 4 bits, 1 with 2 bits. */
export const largestOf = (bits: number) => 2 ** (bits - 1) - 1;
export function shrink(weights: readonly number[], bits: number, block: number) {
  const out: { scale: number; stored: number; back: number }[] = [];
  for (let from = 0; from < weights.length; from += block) {
    const part = weights.slice(from, from + block);
    const scale = Math.max(...part.map(Math.abs)) / largestOf(bits);
    for (const w of part) { const stored = scale ? roundC(w / scale) : 0; out.push({ scale, stored, back: stored * scale }); }
  }
  return out;
}
export const blockWeights = (big: number) => [0.1, -0.21, 0.35, 0.3, big, -0.12, 0.28, 0.05];
const BLOCK_GOALS = [["lost", "Make the first weight, 0.10, disappear: it is read back as 0.00."], ["saved", "Keep the large weight at 2.80 with 4 bits, and still read 0.10 back as 0.10."], ["eight", "Use one scale for all, but 8 bits: 0.10 is read back as 0.11, and not lost."]] as const;
export function blockGoals(big: number, bits: number, block: number) {
  const first = shrink(blockWeights(big), bits, block)[0].back;
  const good = Math.abs(first - 0.1) < 0.005;
  return [first === 0 && "lost", big === 2.8 && bits === 4 && block === 4 && good && "saved", big === 2.8 && bits === 8 && block === 8 && Math.abs(first - 0.1) < 0.015 && "eight"];
}

export function BlockLabCai() {
  const [s, setS] = useState({ big: 0.4, bits: 4, block: 8 });
  const [won, reach] = useGoals();
  const set = (n: typeof s) => { setS(n); reach(...blockGoals(n.big, n.bits, n.block)); };
  const weights = blockWeights(s.big), rows = shrink(weights, s.bits, s.block);
  const worst = Math.max(...rows.slice(0, 4).map((r, i) => Math.abs(r.back - weights[i])));
  return (
    <section className="box turn lab" aria-label="Block scale lab">
      <div className="head"><span>One large weight and its neighbours</span>{count(won, BLOCK_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="The fifth weight">
          <span>Fifth weight:</span>
          {[0.4, 1.4, 2.8].map((b) => <button type="button" key={b} className="btn" aria-pressed={s.big === b} onClick={() => set({ ...s, big: b })}>{b.toFixed(2)}</button>)}
        </div>
        <div className="row" role="group" aria-label="Bits for each weight">
          <span>Bits:</span>
          {[4, 8].map((b) => <button type="button" key={b} className="btn" aria-pressed={s.bits === b} onClick={() => set({ ...s, bits: b })}>{b}</button>)}
        </div>
        <div className="row" role="group" aria-label="Scales">
          <button type="button" className="btn" aria-pressed={s.block === 8} onClick={() => set({ ...s, block: 8 })}>One scale for all 8</button>
          <button type="button" className="btn" aria-pressed={s.block === 4} onClick={() => set({ ...s, block: 4 })}>One scale for each 4</button>
        </div>
        <pre tabIndex={0} className="out" role="region" aria-label="The weights before and after" style={{ marginTop: "1rem", whiteSpace: "pre", maxHeight: "none" }}>{`weight  stored    back\n${rows.map((r, i) => `${show(weights[i]).padStart(6)}  ${String(r.stored).padStart(6)}  ${show(r.back).padStart(6)}`).join("\n")}`}</pre>
        <p className="lab-says" aria-live="polite">One step is {show(rows[0].scale, 3)} for the first four weights{s.block === 4 && <> and {show(rows[4].scale, 3)} for the last four</>}. The first four are wrong by up to {show(worst, 3)}.</p>
        <Goals items={BLOCK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- One token after another ---------- */
export const TOKENS = ["the", "machine", "counts", "notes", "."] as const;
export const TOKEN_LISTS = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, -1, 0], [0, 0, 0]] as const;
export const TOKEN_WEIGHTS = [[-0.52, -0.48, -0.61], [1.27, -0.35, -0.28], [-0.31, 1.12, -0.22], [0.18, -0.09, 0.94], [-0.88, -0.79, -0.43]] as const;
export const END = 4;
/** The score of every word after `token`, with weights of so many bits and one scale. */
export function tokenScores(token: number, bits: number) {
  const small = shrink(TOKEN_WEIGHTS.flat(), bits, 15);
  return TOKENS.map((_, j) => TOKEN_LISTS[token].reduce<number>((sum, v, k) => sum + small[j * 3 + k].stored * v, 0) * small[0].scale);
}
export function nextToken(token: number, bits: number) {
  const s = tokenScores(token, bits);
  return s.indexOf(Math.max(...s));
}
const TOKEN_GOALS = [["end", "Write from \"the\" to the full stop."], ["other", "Start with another word and reach the full stop."], ["two", "Shrink the weights to 2 bits (only -1, 0 and 1) and write the whole sentence again."]] as const;
export const loopGoals = (text: readonly number[], bits: number) => {
  const done = text.length > 1 && text[text.length - 1] === END;
  return [done && text[0] === 0 && "end", done && text[0] !== 0 && "other", done && text[0] === 0 && bits === 2 && text.length === 5 && "two"];
};

export function LoopLabCai() {
  const [text, setText] = useState([0]);
  const [bits, setBits] = useState(8);
  const [won, reach] = useGoals();
  const now = text[text.length - 1], over = now === END;
  const scores = tokenScores(now, bits), best = nextToken(now, bits);
  const step = () => { const t = [...text, best]; setText(t); reach(...loopGoals(t, bits)); };
  return (
    <section className="box turn lab" aria-label="Token loop lab">
      <div className="head"><span>One token after another</span>{count(won, TOKEN_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Start with">
          <span>Start with:</span>
          {[0, 1, 2, 3].map((t) => <button type="button" key={t} className="btn" aria-pressed={text[0] === t} onClick={() => setText([t])}>{TOKENS[t]}</button>)}
        </div>
        <div className="row" role="group" aria-label="Bits for each weight">
          <span>Bits for each weight:</span>
          {[8, 4, 2].map((b) => <button type="button" key={b} className="btn" aria-pressed={bits === b} onClick={() => { setBits(b); setText([text[0]]); }}>{b}</button>)}
        </div>
        <p className="mono" aria-live="polite" style={{ marginTop: "1rem" }}>{text.map((t) => TOKENS[t]).join(" ")}</p>
        {!over && <pre tabIndex={0} className="out" role="region" aria-label="The scores of all words" style={{ whiteSpace: "pre" }}>{`scores after "${TOKENS[now]}"\n${TOKENS.map((w, j) => `${w.padEnd(8)} ${show(scores[j]).padStart(6)}${j === best ? "  <- highest" : ""}`).join("\n")}`}</pre>}
        <div className="row" style={{ marginTop: "0.9rem" }}>
          <button type="button" className="btn main" disabled={over} onClick={step}>Write the next token</button>
          <button type="button" className="btn quiet" onClick={() => setText([text[0]])}>Start over</button>
        </div>
        <p className="lab-says">{over ? "The end token was picked, so the loop stops." : `Each press multiplies all 15 weights with the list of the last token, "${TOKENS[now]}".`}{bits === 2 && " This toy survives 2 bits, because its scores lie far apart. A real model would suffer."}</p>
        <Goals items={TOKEN_GOALS} won={won} />
      </div>
    </section>
  );
}
