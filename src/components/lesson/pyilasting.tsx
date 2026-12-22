"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Intermediate module "Code that lasts". The rules are exported, so they can be tested. */

/* ---------- type hints: what Python does, and what mypy says ---------- */
export const HINT_CODE = `def double(minutes: int) -> int:
    return minutes * 2`;
/** For each argument: what print(double(arg)) shows (null: TypeError), and the type mypy complains about (null: no complaint). */
export const HINT_CALLS = [
  { arg: "21", runs: "42", mypy: null },
  { arg: '"21"', runs: "2121", mypy: "str" },
  { arg: "2.5", runs: "5.0", mypy: "float" },
  { arg: "True", runs: "2", mypy: null },
  { arg: "[5]", runs: "[5, 5]", mypy: "list[int]" },
  { arg: "None", runs: null, mypy: "None" },
] as const;
const HINT_GOALS = [["quiet", "Find a wrong value that runs without any error."], ["crash", "Find a call that stops the program."], ["both", "Find a call that is not a number you meant, and that mypy accepts."]] as const;
export function HintLabPy() {
  const [i, setI] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const c = HINT_CALLS[i];
  const choose = (n: number) => {
    const next = HINT_CALLS[n], goal = next.runs === null ? "crash" : next.mypy !== null ? "quiet" : next.arg === "True" ? "both" : "";
    setI(n);
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="Run it, or check it">
      <div className="head"><span>Run it, or check it</span>{count(won, HINT_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="codeview"><code>{`${HINT_CODE}\n\n\nprint(double(${c.arg}))`}</code></pre>
        <div className="row" role="group" aria-label="Choose the argument">{HINT_CALLS.map((x, n) => <button key={x.arg} type="button" className="btn mono" aria-pressed={n === i} onClick={() => choose(n)}>{x.arg}</button>)}</div>
        <div aria-live="polite">
          <p className="lab-says"><b>Python runs it:</b> {c.runs === null ? "TypeError, the program stops." : <>it prints <span className="mono">{c.runs}</span></>}</p>
          <p className="lab-says"><b>mypy reads it:</b> {c.mypy === null ? "no complaint." : <span className="mono">{`Argument 1 to "double" has incompatible type "${c.mypy}"; expected "int"`}</span>}</p>
        </div>
        <Goals items={HINT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- tests: which values catch which broken version? ---------- */
export const TEST_VALUES = [0, 10, 30, 31, 45, 600] as const;
export const RIGHT_FEE = "0 if m <= 30 else min(500, 100 + 10 * (m - 30))";
export const MUTANTS = [
  { name: "Edge moved", code: "0 if m < 30 else min(500, 100 + 10 * (m - 30))", run: (m: number) => (m < 30 ? 0 : Math.min(500, 100 + 10 * (m - 30))) },
  { name: "Free time forgotten", code: "0 if m <= 30 else min(500, 100 + 10 * m)", run: (m: number) => (m <= 30 ? 0 : Math.min(500, 100 + 10 * m)) },
  { name: "No top price", code: "0 if m <= 30 else 100 + 10 * (m - 30)", run: (m: number) => (m <= 30 ? 0 : 100 + 10 * (m - 30)) },
  { name: "Start fee forgotten", code: "0 if m <= 30 else min(500, 10 * (m - 30))", run: (m: number) => (m <= 30 ? 0 : Math.min(500, 10 * (m - 30))) },
] as const;
export const rightFee = (m: number) => (m <= 30 ? 0 : Math.min(500, 100 + 10 * (m - 30)));
/** For every broken version: does at least one of the chosen values give a different result? */
export const caught = (values: readonly number[]) => MUTANTS.map((x) => values.some((v) => x.run(v) !== rightFee(v)));
const MUTANT_GOALS = [["all", "Catch all four broken versions."], ["three", "Catch all four with only three values."], ["blind", "Choose at least three values that catch at most one version."]] as const;
export function MutantLabPy() {
  const [on, setOn] = useState<number[]>([10]);
  const [won, setWon] = useState(new Set<string>());
  const hits = caught(on), n = hits.filter(Boolean).length;
  const toggle = (v: number) => {
    const next = on.includes(v) ? on.filter((x) => x !== v) : [...on, v];
    const c = caught(next).filter(Boolean).length;
    const goals = [c === 4 && "all", c === 4 && next.length <= 3 && "three", c <= 1 && next.length >= 3 && "blind"].filter((x): x is string => !!x);
    setOn(next);
    setWon((w) => new Set([...w, ...goals]));
  };
  return (
    <section className="box turn lab" aria-label="Catch the broken versions">
      <div className="head"><span>Catch the broken versions</span>{count(won, MUTANT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The right rule, for m minutes: <span className="mono">{RIGHT_FEE}</span>. Four versions below are broken. Which minutes will your test try?</p>
        <div className="row" role="group" aria-label="Test values">{TEST_VALUES.map((v) => <button key={v} type="button" className="btn mono" aria-pressed={on.includes(v)} onClick={() => toggle(v)}>{v}</button>)}</div>
        <ul>{MUTANTS.map((x, i) => <li key={x.name}><b>{x.name}</b>: <span className="mono">{x.code}</span> <span>{hits[i] ? "✓ caught" : "✗ survives"}</span></li>)}</ul>
        <p className="lab-says" aria-live="polite">{`${on.length} ${on.length === 1 ? "value" : "values"}, ${n} of ${MUTANTS.length} broken versions caught.`}</p>
        <Goals items={MUTANT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- halving: find the first step after which the value is wrong ---------- */
export const STEPS = 8;
/** low: the last step known to be right. high: the first step known to be wrong. */
export type Span = { low: number; high: number };
export const look = (s: Span, after: number, bad: number): Span => (after >= bad ? { low: s.low, high: Math.min(s.high, after) } : { low: Math.max(s.low, after), high: s.high });
export const found = (s: Span) => s.high - s.low === 1;
const BAD = [6, 2, 7, 4, 1];
export function HalveLabPy() {
  const [game, setGame] = useState(0);
  const [span, setSpan] = useState<Span>({ low: 0, high: STEPS });
  const [looks, setLooks] = useState(0);
  const [say, setSay] = useState("The value is right at the start and wrong after step 8. After which step do you look?");
  const bad = BAD[game % BAD.length];
  const check = (after: number) => {
    const next = look(span, after, bad), n = looks + 1;
    setSpan(next);
    setLooks(n);
    setSay(found(next) ? `Step ${next.high} is the broken one. You needed ${n} ${n === 1 ? "look" : "looks"}. Halving never needs more than 3 here.`
      : `After step ${after} the value is ${after >= bad ? "wrong" : "right"}. The broken step is one of ${next.low + 1} to ${next.high}.`);
  };
  const again = () => { setGame(game + 1); setSpan({ low: 0, high: STEPS }); setLooks(0); setSay("A new bug. After which step do you look?"); };
  return (
    <section className="box turn lab" aria-label="Find the broken step">
      <div className="head"><span>Find the broken step</span><small className="muted">{looks} {looks === 1 ? "look" : "looks"}</small></div>
      <div className="pad">
        <p className="lead-in">Eight steps work on a list, one after the other. One of them is broken.</p>
        <div className="row" role="group" aria-label="Look at the value after step">{Array.from({ length: STEPS }, (_, i) => i + 1).map((i) => <button key={i} type="button" className="btn mono" disabled={found(span) || i <= span.low || i >= span.high} aria-label={`After step ${i}`} onClick={() => check(i)}>{i}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        {found(span) && <button type="button" className="btn" onClick={again}>Another bug</button>}
      </div>
    </section>
  );
}

/* ---------- refactoring: one small step, then the tests ---------- */
export const TIDY_STEPS = [
  { id: "rename", label: "Rename f, l and x", safe: true },
  { id: "constant", label: "Give 30 a name", safe: true },
  { id: "sum", label: "Replace the loop with sum", safe: true },
  { id: "compare", label: "Write the test as minutes >= limit", safe: false },
] as const;
export type Tidy = (typeof TIDY_STEPS)[number]["id"];
/** The program after the chosen steps. The order of the clicks does not matter. */
export function tidyCode(done: readonly Tidy[]) {
  const has = (x: Tidy) => done.includes(x);
  const [fn, list, item] = has("rename") ? ["total_fees", "trips", "minutes"] : ["f", "l", "x"];
  const limit = has("constant") ? "FREE_MINUTES" : "30";
  const test = `${item} ${has("compare") ? ">=" : ">"} ${limit}`, price = `100 + (${item} - ${limit}) * 10`;
  const body = has("sum") ? [`    return sum(${price} for ${item} in ${list} if ${test})`]
    : ["    total = 0", `    for ${item} in ${list}:`, `        if ${test}:`, `            total = total + ${price}`, "    return total"];
  return [...(has("constant") ? ["FREE_MINUTES = 30", "", ""] : []), `def ${fn}(${list}):`, ...body].join("\n");
}
export const TIDY_TESTS = [{ trips: [45], want: 250 }, { trips: [30], want: 0 }, { trips: [31, 10], want: 110 }] as const;
/** What each test gets from the program after these steps. */
export const tidyResults = (done: readonly Tidy[]) => TIDY_TESTS.map((t) => t.trips.reduce((sum, m) => sum + ((done.includes("compare") ? m >= 30 : m > 30) ? 100 + (m - 30) * 10 : 0), 0));
const TIDY_GOALS = [["red", "Take a step that turns the tests red."], ["green", "Take all three safe steps, with the tests green."]] as const;
export function RefactorLabPy() {
  const [done, setDone] = useState<Tidy[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const got = tidyResults(done), green = got.every((g, i) => g === TIDY_TESTS[i].want);
  const fn = done.includes("rename") ? "total_fees" : "f";
  const toggle = (id: Tidy) => {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    const ok = tidyResults(next).every((g, i) => g === TIDY_TESTS[i].want);
    const goal = !ok ? "red" : TIDY_STEPS.every((s) => !s.safe || next.includes(s.id)) ? "green" : "";
    setDone(next);
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="One step, then the tests">
      <div className="head"><span>One step, then the tests</span>{count(won, TIDY_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="codeview"><code>{tidyCode(done)}</code></pre>
        <div className="row" role="group" aria-label="Changes, press again to undo">{TIDY_STEPS.map((s) => <button key={s.id} type="button" className="btn" aria-pressed={done.includes(s.id)} onClick={() => toggle(s.id)}>{s.label}</button>)}</div>
        <ul>{TIDY_TESTS.map((t, i) => <li key={i}><span className="mono">{`${fn}([${t.trips.join(", ")}]) == ${t.want}`}</span> {got[i] === t.want ? "✓ passes" : `✗ fails, got ${got[i]}`}</li>)}</ul>
        <p className="lab-says" aria-live="polite">{green ? "All tests pass. This step may stay." : "A test fails: this change did not only tidy, it changed what the program does. Press it again to undo it."}</p>
        <Goals items={TIDY_GOALS} won={won} />
      </div>
    </section>
  );
}
