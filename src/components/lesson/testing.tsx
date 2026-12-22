"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Testing". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Lesson 1: run checks against a version of fee_for ---------- */
export type Edge = "lt" | "le";
/** The fee of the lesson. Up to and including 100: 2. Above: a twentieth. `lt` is the version with the mistake. */
export const feeFor = (edge: Edge, amount: number) => ((edge === "lt" ? amount < 100 : amount <= 100) ? 2 : Math.trunc(amount / 20));
/** [amount, expected]. The last one has a wrong expectation. */
export const LAB_CHECKS: readonly (readonly [number, number])[] = [[50, 2], [100, 2], [101, 5], [200, 10], [200, 8]];
/** The line of the first check in main, as in the example of the lesson. */
export const FIRST_LINE = 23;

/** What the program of the lesson prints: failures on stderr, the summary on stdout. `on` holds the numbers of the checks that are written in main. */
export function runChecks(edge: Edge, on: ReadonlySet<number>) {
  const list = LAB_CHECKS.map((c, i) => [c, i] as const).filter(([, i]) => on.has(i));
  const fails = list.flatMap(([[a, e]], n) => (feeFor(edge, a) === e ? [] : [`FAIL line ${FIRST_LINE + n}: fee_for(${a}): expected ${e}, got ${feeFor(edge, a)}`]));
  return { fails, summary: `${list.length} checks, ${fails.length} failed` };
}
const CHECK_GOALS = [["green", "Make every check pass."], ["red", "Make a check fail because the code is wrong."], ["blind", "Find checks that all pass although the code is wrong."], ["bad", "Make a check fail although the code is right."], ["empty", "Switch off every check, and see what the summary says."]] as const;

export function CheckLab() {
  const [edge, setEdge] = useState<Edge>("lt");
  const [on, setOn] = useState<ReadonlySet<number>>(new Set([0, 1, 2, 3]));
  const [won, setWon] = useState(new Set<string>());
  const look = (e: Edge, o: ReadonlySet<number>) => {
    const r = runChecks(e, o), wrong = LAB_CHECKS.some(([a, x], i) => o.has(i) && x !== feeFor("le", a));
    add(setWon, [o.size > 0 && r.fails.length === 0 && e === "le" && !wrong && "green", e === "lt" && r.fails.some((f) => !f.includes("expected 8")) && "red", e === "lt" && o.size > 0 && r.fails.length === 0 && "blind", e === "le" && wrong && "bad", o.size === 0 && "empty"]);
  };
  const flip = (i: number) => { const n = new Set(on); if (!n.delete(i)) n.add(i); setOn(n); look(edge, n); };
  const r = runChecks(edge, on);
  return (
    <section className="box turn lab" aria-label="Check lab">
      <div className="head"><span>Check lab</span>{count(won, CHECK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the version of <code>fee_for</code> and the checks that are written in <code>main</code>. Then read what the program prints.</p>
        <div className="row">
          <button type="button" className="btn" aria-pressed={edge === "lt"} onClick={() => { setEdge("lt"); look("lt", on); }}>if (amount &lt; 100)</button>
          <button type="button" className="btn" aria-pressed={edge === "le"} onClick={() => { setEdge("le"); look("le", on); }}>if (amount &lt;= 100)</button>
        </div>
        <div className="row" role="group" aria-label="Checks in main">
          {LAB_CHECKS.map(([a, e], i) => <button key={i} type="button" className="btn" aria-pressed={on.has(i)} onClick={() => flip(i)}>CHECK_INT({e}, fee_for({a}))</button>)}
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="What the program prints">{[...r.fails, r.summary].join("\n")}</pre>
        <p className="lab-says" aria-live="polite">
          {on.size === 0 ? "No check ran, and nothing failed. A green summary can mean: nobody looked."
            : r.fails.length === 0 ? (edge === "lt" ? "All checks pass, but the code is wrong for 100. The checks never asked." : "All checks pass, and the code is right for these amounts.")
            : r.fails.some((f) => f.includes("expected 8")) && edge === "le" ? "The code is right here. The check expects 8, but the rule says 200 / 20 = 10. A check can be wrong, too."
            : "A check found the difference between the rule and the code. The line number says which check."}
        </p>
        <Goals items={CHECK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 2: which bad versions do my inputs catch? ---------- */
export const BUG_INPUTS = [-5, 0, 1, 50, 100, 101, 200, 1000, 1100, 2000] as const;
export const BUGS = ["amount < 100 instead of amount <= 100", "no upper limit of 50", "amount < 0 instead of amount <= 0", "amount / 25 instead of amount / 20", "no check for invalid amounts"] as const;
/** The right fee: invalid amounts -1, up to 100 it is 2, above a twentieth with a limit of 50. */
export const goodFee = (a: number) => (a <= 0 ? -1 : a <= 100 ? 2 : Math.min(Math.trunc(a / 20), 50));
/** The five wrong versions. Each has exactly one mistake. */
export function buggyFee(bug: number, a: number) {
  const cap = (f: number) => Math.min(f, 50);
  switch (bug) {
    case 0: return a <= 0 ? -1 : a < 100 ? 2 : cap(Math.trunc(a / 20));
    case 1: return a <= 0 ? -1 : a <= 100 ? 2 : Math.trunc(a / 20);
    case 2: return a < 0 ? -1 : a <= 100 ? 2 : cap(Math.trunc(a / 20));
    case 3: return a <= 0 ? -1 : a <= 100 ? 2 : cap(Math.trunc(a / 25));
    default: return a <= 100 ? 2 : cap(Math.trunc(a / 20));
  }
}
/** Which of the five wrong versions are caught by at least one of the chosen inputs. */
export const caught = (inputs: readonly number[]) => BUGS.map((_, b) => inputs.some((a) => buggyFee(b, a) !== goodFee(a)));
const BUG_GOALS = [["easy", "Choose only 1, 50 and 200. How many bugs get past?"], ["all", "Catch all five wrong versions."], ["four", "Catch all five with only four inputs."]] as const;

export function BugCatcher() {
  const [chosen, setChosen] = useState<readonly number[]>([1, 50, 200]);
  const [won, setWon] = useState(new Set<string>());
  const flip = (a: number) => {
    const next = chosen.includes(a) ? chosen.filter((x) => x !== a) : [...chosen, a];
    setChosen(next);
    const c = caught(next).filter(Boolean).length;
    add(setWon, [next.length === 3 && [1, 50, 200].every((x) => next.includes(x)) && c < 5 && "easy", c === 5 && "all", c === 5 && next.length <= 4 && "four"]);
  };
  const c = caught(chosen), n = c.filter(Boolean).length;
  return (
    <section className="box turn lab" aria-label="Bug catcher">
      <div className="head"><span>Bug catcher</span>{count(won, BUG_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The rule: an amount of 0 or less is invalid (fee -1). Up to 100 the fee is 2. Above 100 it is amount / 20, but never more than 50. Choose the amounts that your tests use. Each wrong version is checked against the right answer.</p>
        <div className="row" role="group" aria-label="Amounts to test">
          {BUG_INPUTS.map((a) => <button key={a} type="button" className="btn" aria-pressed={chosen.includes(a)} onClick={() => flip(a)}>fee_for({a})</button>)}
        </div>
        <ul className="goals-list" aria-label="The five wrong versions">
          {BUGS.map((b, i) => <li key={b} className={c[i] ? "won" : ""}>{b}: <strong>{c[i] ? "caught" : "not caught"}</strong></li>)}
        </ul>
        <p className="lab-says" aria-live="polite">
          {chosen.length === 0 ? "No test, no bug caught." : `${n} of 5 wrong versions caught with ${chosen.length} input${chosen.length === 1 ? "" : "s"}.`}
        </p>
        <Goals items={BUG_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 3: a clock that the test controls ---------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** Month 0 is January 2026. */
export const monthName = (m: number) => `${MONTHS[m % 12]} ${2026 + Math.floor(m / 12)}`;
/** A card is valid until the end of its last month. `ge` is the version with the mistake. */
export const cardExpired = (version: "gt" | "ge", expiry: number, now: number) => (version === "gt" ? now > expiry : now >= expiry);
export const EXPIRY = 11;
/** The check "a card that ends in December 2026 is valid", with the real clock on a given month, or a fake one. */
export const checkPasses = (version: "gt" | "ge", now: number) => !cardExpired(version, EXPIRY, now);
const CLOCK_GOALS = [["flaky", "Use the real clock, and make the same check pass on one day and fail on another."], ["fake", "Switch to the fake clock: does the day still matter?"], ["edge", "With the fake clock, catch the version with the mistake."]] as const;

export function ClockLab() {
  const [real, setReal] = useState(true);
  const [day, setDay] = useState(10);
  const [fake, setFake] = useState(11);
  const [version, setVersion] = useState<"gt" | "ge">("gt");
  const [won, setWon] = useState(new Set<string>());
  const now = real ? day : fake;
  const ok = checkPasses(version, now);
  const look = (r: boolean, d: number, f: number, v: "gt" | "ge") => {
    const n = r ? d : f;
    add(setWon, [r && v === "gt" && !checkPasses("gt", n) && "flaky", !r && "fake", !r && v === "ge" && f === EXPIRY && !checkPasses("ge", f) && "edge"]);
  };
  return (
    <section className="box turn lab" aria-label="Clock lab">
      <div className="head"><span>Clock lab</span>{count(won, CLOCK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The test asks: is a card that ends in {monthName(EXPIRY)} still valid? The function asks a clock for the month.</p>
        <div className="row">
          <button type="button" className="btn" aria-pressed={real} onClick={() => { setReal(true); look(true, day, fake, version); }}>Real clock</button>
          <button type="button" className="btn" aria-pressed={!real} onClick={() => { setReal(false); look(false, day, fake, version); }}>Fake clock</button>
          <button type="button" className="btn" aria-pressed={version === "ge"} onClick={() => { const v = version === "gt" ? "ge" : "gt"; setVersion(v); look(real, day, fake, v); }}>Code: {version === "gt" ? "now > expiry" : "now >= expiry (mistake)"}</button>
        </div>
        {real
          ? <label className="small">The computer says today is {monthName(day)}
            <input type="range" min={6} max={16} value={day} aria-label="Month of the real clock" onChange={(e) => { const d = Number(e.target.value); setDay(d); look(true, d, fake, version); }} /></label>
          : <label className="small">The test sets the clock to {monthName(fake)}
            <input type="range" min={6} max={16} value={fake} aria-label="Month of the fake clock" onChange={(e) => { const f = Number(e.target.value); setFake(f); look(false, day, f, version); }} /></label>}
        <pre tabIndex={0} className="out" role="group" aria-label="Test result">{ok ? `ok: card valid in ${monthName(now)}` : `FAIL: expected valid, got expired (clock: ${monthName(now)})`}</pre>
        <p className="lab-says" aria-live="polite">
          {real ? (ok ? "It passes today. Come back after December, and the same test fails, although nobody touched the code." : "The same test passed a few months ago. Nobody changed the code: only the clock.")
            : version === "ge" && fake === EXPIRY ? "In the last month the card is still valid. The version with >= says expired, and the test with the fake clock catches it, on any day of the year."
            : "The fake clock says what the test wants. The result is the same today, tomorrow and in a year."}
        </p>
        <Goals items={CLOCK_GOALS} won={won} />
      </div>
    </section>
  );
}
