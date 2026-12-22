"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Repetition". The rules are exported, so they can be tested against real Python. */

const add = (won: Set<string>, ids: readonly (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);
const Pick = <T extends string | number>({ label, value, all, onPick, show, wide }: { label: string; value: T; all: readonly T[]; onPick: (v: T) => void; show?: (v: T) => string; wide?: boolean }) => (
  <select aria-label={label} className={wide ? "word" : ""} style={wide ? { width: "auto", maxWidth: "100%" } : undefined} value={value} onChange={(e) => onPick(all.find((x) => String(x) === e.target.value)!)}>
    {all.map((x) => <option key={x} value={x}>{show ? show(x) : x}</option>)}
  </select>
);
const Tiles = ({ list }: { list: readonly (string | number)[] }) => <div className="paid-notes" aria-hidden style={{ marginTop: "1rem" }}>{list.map((x, i) => <Flap key={i} text={String(x)} />)}{!list.length && <span className="muted">nothing is printed</span>}</div>;

/* ---------- while: start, condition and change, and what is left afterwards ---------- */
export const SIGNS = ["<", "<=", ">", "!="] as const;
export const STEPS_PY = ["+ 1", "+ 2", "- 1", "+ 0"] as const;
export interface WhileSet { start: number; sign: (typeof SIGNS)[number]; limit: number; step: (typeof STEPS_PY)[number] }
/** Runs the loop of the lab. after is null when the loop never ends. */
export function runWhile({ start, sign, limit, step }: WhileSet) {
  const by = Number(step.replace(" ", ""));
  const printed: number[] = [];
  let n = start;
  while (sign === "<" ? n < limit : sign === "<=" ? n <= limit : sign === ">" ? n > limit : n !== limit) {
    if (printed.length === 50) return { printed, after: null };
    printed.push(n);
    n += by;
  }
  return { printed, after: n as number | null };
}
const WHILE_GOALS = [["three", "Print exactly 1, 2 and 3."], ["down", "Count down: print 5, 4, 3, 2 and 1."], ["none", "Make a loop whose block never runs."], ["past", "Let n be larger than the number in the condition when the loop has ended."], ["miss", "Use != so that n jumps over its goal and the loop never ends."]] as const;
export function WhileLabPy() {
  const [s, setS] = useState<WhileSet>({ start: 1, sign: "<", limit: 7, step: "+ 1" });
  const [won, setWon] = useState(new Set<string>());
  const r = runWhile(s);
  const change = (part: Partial<WhileSet>) => {
    const next = { ...s, ...part }, x = runWhile(next), p = x.after === null ? "" : x.printed.join("");
    setS(next);
    setWon((w) => add(w, [p === "123" && "three", p === "54321" && "down", !x.printed.length && "none", x.after !== null && x.printed.length > 0 && x.after > next.limit && "past", x.after === null && next.sign === "!=" && next.step !== "+ 0" && (next.step === "- 1" ? next.start > next.limit : next.start < next.limit) && "miss"]));
  };
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <section className="box turn lab" aria-label="Build a while loop">
      <div className="head"><span>Build a while loop</span>{count(won, WHILE_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>n =</span><Pick label="First value of n" value={s.start} all={digits} onPick={(start) => change({ start })} /></div>
        <div className="line"><span>while n</span><Pick label="Comparison" value={s.sign} all={SIGNS} onPick={(sign) => change({ sign })} /><Pick label="Number in the condition" value={s.limit} all={digits} onPick={(limit) => change({ limit })} /><span>:</span></div>
        <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;print(n)</span></div>
        <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;n = n</span><Pick label="Change of n" value={s.step} all={STEPS_PY} onPick={(step) => change({ step })} /></div>
        <Tiles list={r.after === null ? [...r.printed.slice(0, 8), "..."] : r.printed} />
        <p className="lab-says" aria-live="polite">
          {r.after === null ? (s.step === "+ 0" ? `n stays ${s.start}, so the answer to the condition stays True. This loop never ends.` : `n is ${r.printed.slice(0, 4).join(", ")} and so on. It moves away, and the condition stays True. This loop never ends.`)
            : !r.printed.length ? `The first test is already False: ${s.start} ${s.sign} ${s.limit}. The block never runs, and n is still ${s.start}.`
            : `The block ran ${r.printed.length} ${r.printed.length === 1 ? "time" : "times"}. After the loop, n is ${r.after}, because ${r.after} ${s.sign} ${s.limit} is False.`}
        </p>
        <Goals items={WHILE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- range: which numbers come out? ---------- */
export function rangeValues(start: number, stop: number, step: number) {
  const all: number[] = [];
  for (let n = start; step > 0 ? n < stop : n > stop; n += step) all.push(n);
  return all;
}
const LINE = Array.from({ length: 15 }, (_, i) => i - 2);
const RANGE_GOALS = [["six", "Get the numbers 1 to 6. The 6 must be there."], ["even", "Get all even numbers from 2 to 10."], ["down", "Count down from 5 to 1."], ["four", "Begin at 0, and get exactly four numbers, one after another."], ["empty", "Get no number at all."]] as const;
export function RangeLabPy() {
  const [s, setS] = useState({ start: 1, stop: 4, step: 1 });
  const [won, setWon] = useState(new Set<string>());
  const got = rangeValues(s.start, s.stop, s.step);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part }, p = rangeValues(next.start, next.stop, next.step).join(" ");
    setS(next);
    setWon((w) => add(w, [p === "1 2 3 4 5 6" && "six", p === "2 4 6 8 10" && "even", p === "5 4 3 2 1" && "down", p === "0 1 2 3" && "four", p === "" && "empty"]));
  };
  const short = s.step !== 1 ? "" : s.start ? `range(${s.start}, ${s.stop})` : `range(${s.stop})`;
  return (
    <section className="box turn lab" aria-label="Range lab">
      <div className="head"><span>Range lab</span>{count(won, RANGE_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>range(</span><Pick label="Start" value={s.start} all={LINE} onPick={(start) => change({ start })} /><span>,</span><Pick label="Stop" value={s.stop} all={LINE} onPick={(stop) => change({ stop })} /><span>,</span><Pick label="Step" value={s.step} all={[1, 2, 3, -1, -2]} onPick={(step) => change({ step })} /><span>)</span></div>
        <p className="small muted" style={{ margin: "1rem 0 0.4rem" }}>Green: the number comes out. Dashed line: the stop.</p>
        <div className="paid-notes" aria-hidden>{LINE.map((n) => <Flap key={n} text={String(n)} className={n === s.stop ? "skipped" : got.includes(n) ? "" : "never"} />)}</div>
        <p className="lab-says" aria-live="polite">
          {got.length ? <>In this order: <b>{got.join(", ")}</b>. That is {got.length} {got.length === 1 ? "round" : "rounds"}. The stop, {s.stop}, is not one of them.</>
            : s.start === s.stop ? "Start and stop are the same number, and the stop never comes out. So nothing comes out."
            : `Nothing comes out. The step ${s.step} goes ${s.step > 0 ? "up" : "down"}, but ${s.stop} is ${s.stop > s.start ? "larger" : "smaller"} than ${s.start}.`}
          {short && <><br />You can leave out what is usual: <code>{short}</code> gives the same numbers.</>}
        </p>
        <Goals items={RANGE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- break and continue: one day at the hire desk ---------- */
export const TYPED = [20, 0, 40, -1, 15] as const;
export type Word = "break" | "continue";
export interface DaySet { zero: Word; end: Word; first: boolean }
/** The program of the lab, with what happens to every typed number. */
export const dayCode = ({ zero, end, first }: DaySet) => `count = 0\ntotal = 0\nwhile True:\n    minutes = int(input())\n${first ? "    count += 1\n" : ""}    if minutes == 0:\n        ${zero}\n    if minutes == -1:\n        ${end}\n    total += minutes\n${first ? "" : "    count += 1\n"}print(count, total)\n`;
export function runDay({ zero, end, first }: DaySet) {
  let n = 0, total = 0;
  const did: ("added" | "skipped" | "left")[] = [];
  for (const m of TYPED) {
    if (first) n++;
    const word = m === 0 ? zero : m === -1 ? end : null;
    if (word === "break") return { did: [...did, "left" as const], count: n, total, over: true };
    if (word === "continue") { did.push("skipped"); continue; }
    total += m; did.push("added");
    if (!first) n++;
  }
  return { did, count: n, total, over: false };
}
const DAY_GOALS = [["right", "Get the true result of the day: 2 trips, 60 minutes."], ["many", "Get the right minutes, but too many trips."], ["early", "Lose the trip of 40 minutes."], ["more", "Make the program ask for a sixth number that nobody types."]] as const;
export function DayLabPy() {
  const [s, setS] = useState<DaySet>({ zero: "break", end: "break", first: true });
  const [won, setWon] = useState(new Set<string>());
  const r = runDay(s);
  const change = (part: Partial<DaySet>) => {
    const next = { ...s, ...part }, x = runDay(next);
    setS(next);
    setWon((w) => add(w, [x.over && x.total === 60 && (x.count === 2 ? "right" : "many"), x.over && x.total === 20 && "early", !x.over && "more"]));
  };
  const words = ["break", "continue"] as const;
  const counter = <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;count += 1</span></div>;
  const say = { added: "added", skipped: "skipped", left: "loop ends" };
  return (
    <section className="box turn lab" aria-label="One day at the desk">
      <div className="head"><span>One day at the desk</span>{count(won, DAY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Sam types 20, 0, 40, -1 and 15. A 0 is a cancelled trip. -1 means: the day is over. The 15 already belongs to the next day.</p>
        <div className="line"><span>while True:</span></div>
        <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;minutes = int(input())</span></div>
        {s.first && counter}
        <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;if minutes == 0:</span></div>
        <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span><Pick wide label="What to do with 0" value={s.zero} all={words} onPick={(zero) => change({ zero })} /></div>
        <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;if minutes == -1:</span></div>
        <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span><Pick wide label="What to do with -1" value={s.end} all={words} onPick={(end) => change({ end })} /></div>
        <div className="line"><span>&nbsp;&nbsp;&nbsp;&nbsp;total += minutes</span></div>
        {!s.first && counter}
        <div className="row" style={{ marginTop: "0.8rem" }}><button type="button" className="btn" onClick={() => change({ first: !s.first })}>Move count += 1 {s.first ? "to the end" : "to the top"}</button></div>
        <ul className="py-typed" aria-label="What happens to each number">{TYPED.map((m, i) => <li key={m}><Flap text={String(m)} className={r.did[i] === "added" ? "" : r.did[i] ? "skipped" : "never"} /><span>{r.did[i] ? say[r.did[i]] : "never read"}</span></li>)}</ul>
        <p className="lab-says" aria-live="polite">{r.over ? `After the loop: count is ${r.count}, and total is ${r.total}. ${r.count ? `The average would be ${Math.round((r.total / r.count) * 100) / 100}.` : ""}` : "All five numbers are used, and nothing has left the loop. The program asks for number six. At the desk it would wait. In a test without more input, it stops with an EOFError."}</p>
        <Goals items={DAY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Loops inside loops: where does the empty print() stand? ---------- */
export const INNER = ["3", "5", "row", "5 - row"] as const;
export const PLACES = { inner: "in the inner loop", outer: "in the outer loop", after: "after both loops" } as const;
export interface PatternSet { rows: number; inner: (typeof INNER)[number]; place: keyof typeof PLACES }
export const patternCode = ({ rows, inner, place }: PatternSet) => `for row in range(1, ${rows + 1}):\n    for place in range(${inner}):\n        print("#", end="")\n${{ inner: "        ", outer: "    ", after: "" }[place]}print()`;
export function patternText({ rows, inner, place }: PatternSet) {
  let text = "", rounds = 0;
  for (let row = 1; row <= rows; row++) {
    const n = inner === "row" ? row : inner === "5 - row" ? 5 - row : Number(inner);
    for (let k = 0; k < n; k++) { text += place === "inner" ? "#\n" : "#"; rounds++; }
    if (place === "outer") text += "\n";
  }
  return { text: place === "after" ? text + "\n" : text, rounds };
}
const PATTERN_GOALS = [["block", "Print 4 rows with 5 signs each."], ["up", "Print stairs: every row is one sign longer."], ["down", "Print stairs upside down: 4, 3, 2, 1."], ["one", "Print everything in one single line."], ["fifteen", "Print 15 signs, each on a line of its own."]] as const;
export function PatternLabPy() {
  const [s, setS] = useState<PatternSet>({ rows: 2, inner: "3", place: "outer" });
  const [won, setWon] = useState(new Set<string>());
  const r = patternText(s);
  const change = (part: Partial<PatternSet>) => {
    const next = { ...s, ...part }, x = patternText(next), long = next.rows > 2;
    setS(next);
    setWon((w) => add(w, [next.place === "outer" && next.rows === 4 && next.inner === "5" && "block", next.place === "outer" && long && next.inner === "row" && "up", next.place === "outer" && next.rows === 4 && next.inner === "5 - row" && "down", next.place === "after" && next.rows > 1 && "one", next.place === "inner" && x.rounds === 15 && "fifteen"]));
  };
  const places = Object.keys(PLACES) as (keyof typeof PLACES)[];
  return (
    <section className="box turn lab" aria-label="Pattern lab">
      <div className="head"><span>Pattern lab</span>{count(won, PATTERN_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>Rows <Pick label="Rows" value={s.rows} all={[1, 2, 3, 4, 5]} onPick={(rows) => change({ rows })} /></label>
          <label>range of the inner loop <Pick label="range of the inner loop" value={s.inner} all={INNER} onPick={(inner) => change({ inner })} show={(x) => `range(${x})`} /></label>
          <label>The empty print() stands <Pick label="The empty print() stands" value={s.place} all={places} onPick={(place) => change({ place })} show={(x) => PLACES[x]} /></label>
        </div>
        <pre tabIndex={0} className="codeview" style={{ marginTop: "1rem", paddingLeft: "1rem" }}><code>{patternCode(s)}</code></pre>
        <pre tabIndex={0} className="out" role="group" aria-label="Screen">{r.text}</pre>
        <p className="lab-says" aria-live="polite">The outer block ran {s.rows} {s.rows === 1 ? "time" : "times"}. The inner block ran {r.rounds} {r.rounds === 1 ? "time" : "times"} in total. {s.place === "outer" ? "After every row, print() goes to a new line once." : s.place === "inner" ? "print() runs after every single sign." : "print() runs only once, at the very end."}</p>
        <Goals items={PATTERN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Tracing: a table that the student fills in, one row for each round ---------- */
export const SHEETS_PY = [
  { name: "Adding", cols: ["n", "total"], code: "total = 0\nfor n in range(2, 5):\n    total = total + n * 2", rows: [["2", "4"], ["3", "10"], ["4", "18"]] },
  { name: "Cutting in half", cols: ["bikes", "rounds"], code: "bikes = 17\nrounds = 0\nwhile bikes > 2:\n    bikes = bikes // 2\n    rounds = rounds + 1", rows: [["8", "1"], ["4", "2"], ["2", "3"]] },
  { name: "Finding the best", cols: ["points", "best"], code: "best = 0\nfor n in range(1, 5):\n    points = n * (6 - n)\n    if points > best:\n        best = points", rows: [["5", "5"], ["8", "8"], ["9", "9"], ["8", "9"]] },
] as const;
const SHEET_ROWS = 5;
/** Marks every cell. Rows that are not needed must stay empty. */
export const checkCells = (mine: readonly (readonly string[])[], real: readonly (readonly string[])[]) => mine.map((r, i) => r.map((v, c) => v.trim() === (real[i]?.[c] ?? "")));
export function TraceSheetPy() {
  const blank = () => Array.from({ length: SHEET_ROWS }, () => ["", ""]);
  const [n, setN] = useState(0);
  const [rows, setRows] = useState(blank);
  const [marks, setMarks] = useState<boolean[][] | null>(null);
  const [solved, setSolved] = useState(new Set<number>());
  const s = SHEETS_PY[n];
  const choose = (i: number) => { setN(i); setRows(blank()); setMarks(null); };
  const put = (i: number, c: number, v: string) => { setRows(rows.map((r, k) => (k === i ? r.map((x, j) => (j === c ? v : x)) : r))); setMarks(null); };
  const check = () => { const m = checkCells(rows, s.rows); setMarks(m); if (m.flat().every(Boolean)) setSolved((x) => new Set(x).add(n)); };
  const wrong = marks?.flatMap((r, i) => r.flatMap((good, c) => (good ? [] : [`round ${i + 1}, ${s.cols[c]}`]))) ?? [];
  return (
    <section className="box turn lab" aria-label="Your trace table">
      <div className="head"><span>Your trace table</span><small className="muted">{solved.size} of {SHEETS_PY.length} tables done</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{SHEETS_PY.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{x.name}</button>)}</div>
        <pre tabIndex={0} className="codeview" style={{ paddingLeft: "1rem" }}><code>{s.code}</code></pre>
        <p>One row for each round. Write the values that the names have <b>at the end</b> of the round. Leave the rows empty that you do not need.</p>
        <div className="table"><table className="sheet">
          <thead><tr><th scope="col">Round</th>{s.cols.map((c) => <th key={c} scope="col"><code>{c}</code></th>)}</tr></thead>
          <tbody>{rows.map((r, i) => <tr key={i}><th scope="row">{i + 1}</th>{r.map((v, c) => <td key={c}><input type="text" inputMode="numeric" maxLength={6} autoComplete="off" aria-label={`Round ${i + 1}, ${s.cols[c]}`} value={v} className={marks ? (marks[i][c] ? "ok" : "no") : ""} aria-invalid={marks ? !marks[i][c] : undefined} onChange={(e) => put(i, c, e.target.value)} /></td>)}</tr>)}</tbody>
        </table></div>
        <div className="row" style={{ marginTop: "1rem" }}><button type="button" className="btn main" onClick={check}>Check my table</button><button type="button" className="btn quiet" onClick={() => choose(n)}>Empty the table</button></div>
        <div aria-live="polite">{marks && <div className={`result${wrong.length ? "" : " good"}`}><b>{wrong.length ? `${wrong.length} ${wrong.length === 1 ? "cell is" : "cells are"} not right yet.` : "Every cell is right."}</b><p>{wrong.length ? `Begin with the first one: ${wrong[0]}. One wrong cell often makes the cells below it wrong too.` : `The block ran ${s.rows.length} times. At the end, ${s.cols[1]} is ${s.rows[s.rows.length - 1][1]}.`}</p></div>}</div>
      </div>
    </section>
  );
}

/* ---------- Tracing: put a print into the loop, read it, and name the line with the bug ---------- */
export const SPOTS = { top: "at the start of the block", end: "at the end of the block", after: "after the loop" } as const;
export type Spot = keyof typeof SPOTS;
export const CASES = [
  { name: "A", should: "150 (10 + 20 + 30 + 40 + 50)", does: "100", lines: ["total = 0", "for day in range(1, 5):", "    total += day * 10", "print(total)"], block: [2, 3], probe: "print(day, total)", bug: 2,
    out: { top: "1 0\n2 10\n3 30\n4 60", end: "1 10\n2 30\n3 60\n4 100", after: "4 100" }, say: "Every line of the probe is right, but day 5 never comes. range(1, 5) stops before 5. It must be range(1, 6)." },
  { name: "B", should: "12 (2 + 4 + 6)", does: "6", lines: ["for week in range(1, 4):", "    total = 0", "    total += week * 2", "print(total)"], block: [1, 3], probe: "print(week, total)", bug: 2,
    out: { top: "NameError: name 'total' is not defined", end: "1 2\n2 4\n3 6", after: "3 6" }, say: "In round 2, total should be 6, and it is 4. The 2 from the first round is gone, because total = 0 runs in every round. It belongs above the loop." },
  { name: "C", should: "800 (100, doubled three times)", does: "0", lines: ["price = 0", "for year in range(3):", "    price = price * 2", "print(price)"], block: [2, 3], probe: "print(year, price)", bug: 1,
    out: { top: "0 0\n1 0\n2 0", end: "0 0\n1 0\n2 0", after: "2 0" }, say: "There are three rounds, as there should be. But price is wrong before the first change: 0 times 2 stays 0. The start must be 100." },
  { name: "D", should: "4 (hours until the battery has 80)", does: "0", lines: ["charge = 20", "hours = 0", "while charge >= 80:", "    charge += 15", "    hours += 1", "print(hours)"], block: [3, 5], probe: "print(charge, hours)", bug: 3,
    out: { top: "", end: "", after: "20 0" }, say: "A probe in the block prints nothing at all. So the block never ran, and the first test was False. The condition says when to go on, so it must be charge < 80." },
  { name: "E", should: "2 (trips over 30 minutes: 40 and 50)", does: "3", lines: ["over = 0", "for minutes in range(10, 60, 10):", "    if minutes >= 30:", "        over += 1", "print(over)"], block: [2, 4], probe: "print(minutes, over)", bug: 3,
    out: { top: "10 0\n20 0\n30 0\n40 1\n50 2", end: "10 0\n20 0\n30 1\n40 2\n50 3", after: "50 3" }, say: "The rounds are right. But over grows already at 30, and 30 is not over 30. The line must say minutes > 30." },
] as const;
/** The program with the probe put in. block holds the places (line numbers from 0) where the block starts and ends. */
export function withProbe(c: (typeof CASES)[number], spot: Spot) {
  const lines: string[] = [...c.lines], at = spot === "top" ? c.block[0] : c.block[1];
  lines.splice(at, 0, (spot === "after" ? "" : "    ") + c.probe);
  return { lines, at };
}
export function ProbeLabPy() {
  const [n, setN] = useState(0);
  const [spot, setSpot] = useState<Spot | null>(null);
  const [guess, setGuess] = useState<number | null>(null);
  const [found, setFound] = useState(new Set<number>());
  const c = CASES[n], right = guess === c.bug;
  const shown = spot ? withProbe(c, spot) : { lines: [...c.lines] as string[], at: -1 };
  const choose = (i: number) => { setN(i); setSpot(null); setGuess(null); };
  const pick = (line: number) => { setGuess(line); if (line === c.bug) setFound((x) => new Set(x).add(n)); };
  let no = 0;
  return (
    <section className="box turn lab" aria-label="Probe lab">
      <div className="head"><span>Probe lab</span><small className="muted">{found.size} of {CASES.length} bugs found</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{CASES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => choose(i)}>Program {x.name}{found.has(i) && <span className="sr"> (found)</span>}</button>)}</div>
        <p className="lead-in"><b>It should print:</b> {c.should}.<br /><b>It prints:</b> {c.does}.</p>
        <p>1. Put the probe <code>{c.probe}</code> into the program:</p>
        <div className="row" role="group" aria-label="Place of the probe">{(Object.keys(SPOTS) as Spot[]).map((k) => <button key={k} type="button" className="btn" aria-pressed={spot === k} onClick={() => setSpot(k)}>{SPOTS[k]}</button>)}</div>
        {spot && <><p className="small muted" style={{ margin: "0.9rem 0 0.3rem" }}>What the probe prints:</p><pre tabIndex={0} className="out" aria-live="polite">{c.out[spot] || <span className="none">nothing at all</span>}</pre></>}
        <p style={{ marginTop: "1rem" }}>2. Choose the line with the bug:</p>
        <div className="codeview" role="group" aria-label="Lines of the program">{shown.lines.map((l, i) => {
          if (i === shown.at) return <span key="probe" className="ln on"><code>{`     ${l}`}</code></span>;
          const line = ++no;
          return <button key={line} type="button" className={`ln${guess === line ? " on" : ""}`} disabled={right} aria-pressed={guess === line} onClick={() => pick(line)}><span className="no">{line}</span><code>{l}</code></button>;
        })}</div>
        <div aria-live="polite">{guess !== null && <div className={`result${right ? " good" : ""}`}><b>{right ? "Found." : `Line ${guess} does its work.`}</b><p>{right ? c.say : spot ? "Work out by hand what each line of the probe should show. Which is the first one that differs? Or is a line missing?" : "Do not guess. Put the probe in first, and compare it with what you expect."}</p></div>}</div>
      </div>
    </section>
  );
}
