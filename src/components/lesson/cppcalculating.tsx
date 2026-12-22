"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ module "Calculating". The rules are exported, so they can be compared with real C++. */

type SetWon = (f: (w: Set<string>) => Set<string>) => void;
const add = (set: SetWon, goals: (string | false)[]) => { const g = goals.filter((x): x is string => !!x); if (g.length) set((w) => new Set([...w, ...g])); };
/** Writes a double the way std::cout does without any setting: at most 6 digits that count. For the small numbers of these parts. */
export const coutDouble = (n: number) => (Object.is(n, -0) ? "-0" : String(Number(n.toPrecision(6))));

/* ---------- / and %: people and cabins ---------- */
export interface Boarding { guests: number; seats: number; point: boolean }
export function board({ guests, seats, point }: Boarding) {
  const full = Math.trunc(guests / seats), left = guests % seats;
  return { full, left, shown: point ? coutDouble(guests / seats) : String(full) };
}
export function boardGoals(b: Boarding): (string | false)[] {
  const r = board(b);
  return [b.guests > 0 && r.left === 0 && "even", !b.point && b.guests > 0 && r.full === 0 && "none", b.seats === 12 && r.left === 11 && "most", b.point && r.left > 0 && "point"];
}
const BOARD_GOALS = [["even", "Let every cabin leave full, so that nobody is left on the platform."], ["none", "Let / give 0, although people are waiting."], ["most", "With 12 seats, leave as many people on the platform as possible."], ["point", "Make the division show a number with decimals."]] as const;

export function PlatformLabCpp() {
  const [s, setS] = useState<Boarding>({ guests: 45, seats: 12, point: false });
  const [won, setWon] = useState(new Set<string>());
  const r = board(s), a = `${s.guests}${s.point ? ".0" : ""}`;
  const change = (part: Partial<Boarding>) => { const next = { ...s, ...part }; setS(next); add(setWon, boardGoals(next)); };
  return (
    <section className="box turn lab" aria-label="The platform">
      <div className="head"><span>The platform</span>{count(won, BOARD_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <label>Guests <input type="range" min={0} max={60} value={s.guests} onChange={(e) => change({ guests: Number(e.target.value) })} /></label>
          <label>Seats in a cabin <select value={s.seats} onChange={(e) => change({ seats: Number(e.target.value) })}>{[5, 8, 12].map((x) => <option key={x}>{x}</option>)}</select></label>
          <button type="button" className="btn" aria-pressed={s.point} onClick={() => change({ point: !s.point })}>Write {s.guests}.0</button>
        </div>
        <div className="two-places" style={{ marginTop: "1rem" }}><div><span className="mono">{a} / {s.seats}</span><Flap text={r.shown} /></div><div><span className="mono">{a} % {s.seats}</span><Flap text={s.point ? "error" : String(r.left)} /></div></div>
        <div className="paid-notes" aria-hidden style={{ marginTop: "1rem" }}>{Array.from({ length: r.full }, (_, i) => <Flap key={i} text={String(s.seats)} />)}{r.left > 0 && <Flap text={String(r.left)} className="skipped" />}</div>
        <p className="lab-says" aria-live="polite">
          {s.point ? `One side has a point, so C++ divides with decimals: ${r.shown}. And % refuses to work with ${a}: that program does not compile.`
            : `${s.guests} guests fill ${r.full} ${r.full === 1 ? "cabin" : "cabins"} of ${s.seats}, and ${r.left} ${r.left === 1 ? "person is" : "people are"} left. Check: ${r.full} * ${s.seats} + ${r.left} is ${s.guests}.`}
        </p>
        <Goals items={BOARD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- += and its family: one place, many orders ---------- */
export const STEP_ORDERS = [
  { code: "load += 4;", run: (n: number) => n + 4 }, { code: "load *= 3;", run: (n: number) => n * 3 }, { code: "load /= 2;", run: (n: number) => Math.trunc(n / 2) || 0 },
  { code: "load %= 10;", run: (n: number) => n % 10 || 0 }, { code: "--load;", run: (n: number) => n - 1 },
] as const;
export function stepGoalsCpp(before: number, k: number, steps: number): (string | false)[] {
  const now = STEP_ORDERS[k].run(before);
  return [now === 50 && "fifty", now === 0 && steps <= 3 && "zero", k === 2 && before % 2 !== 0 && "half", now === before && "same"];
}
const STEP_GOALS = [["fifty", "Bring load to exactly 50."], ["half", "Use /= so that a half gets lost."], ["zero", "Bring load from 5 to 0 with three orders."], ["same", "Find an order that leaves the value as it is."]] as const;

export function StepLabCpp() {
  const [past, setPast] = useState<{ code: string; now: number }[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const now = past.at(-1)?.now ?? 5, before = past.at(-2)?.now ?? 5, last = past.at(-1);
  const run = (k: number) => { add(setWon, stepGoalsCpp(now, k, past.length + 1)); setPast([...past, { code: STEP_ORDERS[k].code, now: STEP_ORDERS[k].run(now) }]); };
  return (
    <section className="box turn lab" aria-label="One place, many orders">
      <div className="head"><span>One place, many orders</span>{count(won, STEP_GOALS)}</div>
      <div className="pad">
        <div className="two-places"><div><span className="mono">load</span><Flap text={String(now)} /></div></div>
        <div className="row" role="group" aria-label="Orders" style={{ marginTop: "1rem" }}>{STEP_ORDERS.map((o, k) => <button key={o.code} type="button" className="btn mono" disabled={Math.abs(now) > 1e5} onClick={() => run(k)}>{o.code}</button>)}<button type="button" className="btn quiet" disabled={!past.length} onClick={() => setPast([])}>Back to 5</button></div>
        <p className="lab-says" aria-live="polite">{last ? `${last.code} read ${before} and stored ${last.now}.` : "load holds 5. Say the new value aloud before you choose an order."}</p>
        <pre className="codeview"><code>{["int load = 5;", ...past.slice(-6).map((p) => `${p.code.padEnd(12)} // ${p.now}`)].join("\n")}</code></pre>
        <Goals items={STEP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- static_cast: where does it stand? ---------- */
export const TOTALS = [347, 350, 412] as const;
export const GROUPS = [4, 5, 8] as const;
export const FORMS = ["total / guests", "static_cast<double>(total) / guests", "static_cast<double>(total / guests)"] as const;
export type Place = "int" | "double";
export function castRun(total: number, guests: number, form: number, place: Place) {
  const exact = total / guests, cut = Math.trunc(exact);
  const value = form === 1 ? exact : cut;
  const stored = place === "int" ? Math.trunc(value) : value;
  const steps = form === 1 ? [`total becomes the double ${total}.0.`, `A double and an int: C++ divides with decimals. ${total}.0 / ${guests} is ${coutDouble(exact)}.`]
    : [`Two values of type int: C++ divides whole numbers. ${total} / ${guests} is ${cut}.`, ...(form === 2 ? [`Now the result ${cut} becomes the double ${cut}.0. ${exact === cut ? "Nothing was lost before." : "What was cut off does not come back."}`] : [])];
  steps.push(place === "int" ? (form === 0 ? `The place holds an int, so ${stored} goes in as it is.` : `The place holds an int, so ${stored === value ? "only the point disappears" : "the decimals are cut off"}. ${stored} goes in.`)
    : form === 0 ? `The place holds a double, so ${cut} goes in as ${cut}.0.` : "The place holds a double, so the value goes in as it is.");
  return { stored, steps, shown: coutDouble(stored), goals: [stored !== cut && "exact", form === 2 && exact !== cut && "late", form === 1 && place === "int" && exact !== cut && "place", exact === cut && form === 0 && "whole"] as (string | false)[] };
}
const CAST_GOALS = [["exact", "Get the exact average, with its decimals."], ["late", "Convert too late, when the decimals are already gone."], ["place", "Divide correctly, and lose the decimals in the last step."], ["whole", "Find numbers for which even total / guests is exact."]] as const;

export function CastLabCpp() {
  const [s, setS] = useState({ total: 347, guests: 5, form: 0, place: "double" as Place });
  const [won, setWon] = useState(new Set<string>());
  const r = castRun(s.total, s.guests, s.form, s.place);
  const change = (part: Partial<typeof s>) => { const n = { ...s, ...part }; setS(n); add(setWon, castRun(n.total, n.guests, n.form, n.place).goals); };
  return (
    <section className="box turn lab" aria-label="Where does the conversion stand?">
      <div className="head"><span>Where does the conversion stand?</span>{count(won, CAST_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>int total =</span><select aria-label="Value of total" value={s.total} onChange={(e) => change({ total: Number(e.target.value) })}>{TOTALS.map((x) => <option key={x}>{x}</option>)}</select><span>;</span></div>
        <div className="line"><span>int guests =</span><select aria-label="Value of guests" value={s.guests} onChange={(e) => change({ guests: Number(e.target.value) })}>{GROUPS.map((x) => <option key={x}>{x}</option>)}</select><span>;</span></div>
        <div className="line"><select className="word" aria-label="Type of average" value={s.place} onChange={(e) => change({ place: e.target.value as Place })}><option>double</option><option>int</option></select><span>average =</span></div>
        <div className="row" role="group" aria-label="The right side">{FORMS.map((f, i) => <button key={f} type="button" className="btn mono" style={{ whiteSpace: "normal", overflowWrap: "anywhere", textAlign: "left" }} aria-pressed={i === s.form} onClick={() => change({ form: i })}>{f};</button>)}</div>
        <div className="two-places" style={{ marginTop: "1rem" }}><div><span className="mono">average</span><Flap text={r.shown} /></div></div>
        <div className="lab-says" aria-live="polite"><ol>{r.steps.map((x) => <li key={x}>{x}</li>)}</ol></div>
        <Goals items={CAST_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Brackets: the same numbers, another order ---------- */
const NUMBERS = [900, 150, 4, 100] as const, SIGNS = ["+", "*", "-"] as const;
/** Every way to set one pair of brackets: from number a to number b. null means no brackets. */
export const BRACKETS = [null, [0, 1], [0, 2], [1, 2], [1, 3], [2, 3]] as const;
type Pair = (typeof BRACKETS)[number];
export const bracketText = (p: Pair) => NUMBERS.map((n, i) => `${p?.[0] === i ? "(" : ""}${n}${p?.[1] === i ? ")" : ""}${i < 3 ? ` ${SIGNS[i]} ` : ""}`).join("");
/** Calculates like C++: inside the brackets first, then *, then + and - from left to right. */
export function bracketRun(p: Pair) {
  const steps: string[] = [];
  const work = (nums: number[], signs: string[]) => {
    while (signs.length) {
      const i = signs.includes("*") ? signs.indexOf("*") : 0, [a, b] = [nums[i], nums[i + 1]];
      const v = signs[i] === "*" ? a * b : signs[i] === "+" ? a + b : a - b;
      steps.push(`${a} ${signs[i]} ${b < 0 ? `(${b})` : b} is ${v}`);
      nums.splice(i, 2, v); signs.splice(i, 1);
    }
    return nums[0];
  };
  if (!p) return { value: work([...NUMBERS], [...SIGNS]), steps };
  const [a, b] = p, inner = work(NUMBERS.slice(a, b + 1), SIGNS.slice(a, b));
  return { value: work([...NUMBERS.slice(0, a), inner, ...NUMBERS.slice(b + 1)], [...SIGNS.slice(0, a), ...SIGNS.slice(b)]), steps };
}
export const bracketGoals = (p: Pair): (string | false)[] => { const v = bracketRun(p).value; return [v === 4100 && "each", p !== null && v === bracketRun(null).value && "useless", v < 0 && "minus"]; };
const BRACKET_GOALS = [["each", "Four guests each pay 900 for the ride and 150 for a bike. The group gets 100 off, once. Find the right line."], ["useless", "Find brackets that change nothing."], ["minus", "Find the line in which the cable car pays the guests."]] as const;

export function BracketLabCpp() {
  const [at, setAt] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const r = bracketRun(BRACKETS[at]);
  return (
    <section className="box turn lab" aria-label="Where do the brackets stand?">
      <div className="head"><span>Where do the brackets stand?</span>{count(won, BRACKET_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Six lines with the same numbers. Say the result aloud before you choose a line.</p>
        <div className="row" role="group" aria-label="Choose a line">{BRACKETS.map((p, i) => <button key={i} type="button" className="btn mono" aria-pressed={i === at} onClick={() => { setAt(i); add(setWon, bracketGoals(p)); }}>{bracketText(p)}</button>)}</div>
        <div className="two-places" style={{ marginTop: "1rem" }}><div><span>result</span><Flap text={String(r.value)} /></div></div>
        <div className="lab-says" aria-live="polite"><ol>{r.steps.map((x) => <li key={x}>{x}</li>)}</ol></div>
        <Goals items={BRACKET_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Four ways to a whole number ---------- */
export const ROUNDERS = ["std::floor(t)", "std::ceil(t)", "std::round(t)", "static_cast<int>(t)"] as const;
/** What std::cout prints for each of them. A half is rounded away from zero, and a double keeps a minus in front of 0. */
export function roundAll(t: number) {
  const away = Math.sign(t) * Math.floor(Math.abs(t) + 0.5);
  return [Math.floor(t), Math.ceil(t), t < 0 && away === 0 ? -0 : away, Math.trunc(t) || 0].map(coutDouble);
}
export function roundGoals(t: number): (string | false)[] {
  const [floor, , round, cast] = roundAll(t).map(Number);
  return [new Set(roundAll(t)).size === 1 && "same", floor !== cast && "below", t > 0 && round !== cast && "up", t < 0 && Math.abs(t % 1) === 0.5 && "half"];
}
const ROUND_GOALS = [["same", "Find a temperature for which all four agree."], ["up", "Above zero: let std::round and static_cast<int> disagree."], ["below", "Let std::floor and static_cast<int> disagree. On which side of zero does it happen?"], ["half", "Below zero, stop at a half, such as -1.5. In which direction does std::round go?"]] as const;

export function RoundLabCpp() {
  const [t, setT] = useState(1.25);
  const [won, setWon] = useState(new Set<string>());
  const all = roundAll(t);
  return (
    <section className="box turn lab" aria-label="Four ways to a whole number">
      <div className="head"><span>Four ways to a whole number</span>{count(won, ROUND_GOALS)}</div>
      <div className="pad">
        <label>Temperature at the top station <input type="range" min={-3} max={3} step={0.25} value={t} onChange={(e) => { const n = Number(e.target.value); setT(n); add(setWon, roundGoals(n)); }} /></label>
        <p className="mono">double t = {coutDouble(t || 0)};</p>
        <div className="two-places">{ROUNDERS.map((f, i) => <div key={f}><span className="mono" style={{ overflowWrap: "anywhere" }}>{f}</span><Flap text={all[i]} /></div>)}</div>
        <p className="lab-says" aria-live="polite">{Number.isInteger(t) ? `${t || 0} is whole already, so nothing has to happen.` : `floor goes down to ${all[0]}, ceil goes up to ${all[1]}, round takes the nearest one, and static_cast<int> cuts the decimals off.`}{all.includes("-0") && " The -0 is a zero: a double can keep the minus in front of it."}</p>
        <Goals items={ROUND_GOALS} won={won} />
      </div>
    </section>
  );
}
