"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Repetition". The rules are exported, so they can be tested. */

/* ---------- while: the student is the test ---------- */
export const CUSTOMERS = [{ balance: 100, amount: 40 }, { balance: 30, amount: 40 }, { balance: 80, amount: 40 }, { balance: 100, amount: 0 }] as const;
export type Answer = "in" | "out" | "never";
/** Judges one answer at the test `balance >= amount`. */
export function atTheTest(balance: number, amount: number, answer: Answer) {
  const go = balance >= amount, endless = go && amount <= 0;
  if (answer === "never") return endless ? { right: true, over: true, balance } : { right: false, over: false, balance };
  if ((answer === "in") !== go) return { right: false, over: false, balance };
  return go ? { right: true, over: false, balance: balance - amount } : { right: true, over: true, balance };
}

export function GateGame() {
  const [n, setN] = useState(0);
  const [s, setS] = useState({ balance: CUSTOMERS[0].balance as number, rounds: 0, over: false });
  const [say, setSay] = useState("You are at the test for the first time. What do you do?");
  const [solved, setSolved] = useState(new Set<number>());
  const { balance, amount } = CUSTOMERS[n];
  const choose = (i: number) => { setN(i); setS({ balance: CUSTOMERS[i].balance, rounds: 0, over: false }); setSay("You are at the test for the first time. What do you do?"); };
  const answer = (a: Answer) => {
    const r = atTheTest(s.balance, amount, a);
    if (!r.right) return setSay(a === "never" ? `Look at the body. Every round takes ${amount} away, so the balance does change.` : `Read the test once more, with the numbers of this moment: ${s.balance} >= ${amount}. Is that true?`);
    const rounds = s.rounds + (r.over ? 0 : 1);
    setS({ balance: r.balance, rounds, over: r.over });
    if (r.over) {
      setSolved((x) => new Set(x).add(n));
      setSay(a === "never" ? "Right. A round takes 0 away, so nothing changes, and the test stays true. The program would stay here until somebody stops it."
        : rounds === 0 ? "Right. The first test is already false, so the body never runs. The program goes on below the loop."
        : `Right. The body ran ${rounds} times, and the test was asked ${rounds + 1} times. ${r.balance} is left.`);
    } else setSay(amount === 0 && rounds > 2 ? `${rounds} rounds, and the balance is still ${r.balance}. What does one round change?` : `Right. The body runs: ${s.balance} - ${amount} is ${r.balance}. Then the program goes back up to the test.`);
  };
  return (
    <section className="box turn" aria-label="You are the test">
      <div className="head"><span>You are the test</span><small className="muted">{solved.size} of {CUSTOMERS.length} customers done</small></div>
      <div className="pad">
        <p className="lead-in">How often can a customer take the same amount? Four customers, one loop. At every test, you decide where the program goes.</p>
        <div className="tabs" role="group" aria-label="Choose a customer">{CUSTOMERS.map((c, i) => <button key={i} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{c.balance} and {c.amount}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{`  int balance = ${balance};\n  int amount = ${amount};\n\n  while (balance >= amount) {\n      balance = balance - amount;\n  }`}</code></pre>
        <div className="two-places" style={{ marginTop: "1rem" }}><div><span className="mono">balance</span><Flap text={String(s.balance)} /></div><div><span className="mono">amount</span><Flap text={String(amount)} /></div></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        {s.over ? <button type="button" className="btn" onClick={() => choose(n)}>Play it again</button>
          : <div className="row" role="group" aria-label="Your decision"><button type="button" className="btn" onClick={() => answer("in")}>True: run the body</button><button type="button" className="btn" onClick={() => answer("out")}>False: leave the loop</button><button type="button" className="btn" onClick={() => answer("never")}>This never ends</button></div>}
      </div>
    </section>
  );
}

/* ---------- do-while: the same body, with the test before it or after it ---------- */
/** How many notes does each loop pay, if the body pays one and takes 1 away from left? */
export const bothLoops = (left: number) => ({ testFirst: Math.max(0, left), testLast: Math.max(1, left) });
const BOTH_GOALS = [["same", "Make both loops pay the same number of notes."], ["differ", "Find a number where the machine pays a note that nobody asked for."], ["one", "Make both loops pay exactly one note."]] as const;
export function TwoLoops() {
  const [left, setLeft] = useState(4);
  const [won, setWon] = useState(new Set<string>());
  const r = bothLoops(left);
  const step = (by: number) => {
    const n = left + by, b = bothLoops(n);
    setLeft(n);
    const goal = [b.testFirst === b.testLast && "same", b.testFirst !== b.testLast && "differ", b.testFirst === 1 && "one"].filter((x): x is string => !!x);
    setWon((w) => new Set([...w, ...goal]));
  };
  const side = (title: string, code: string, n: number) => (
    <div><b>{title}</b><pre tabIndex={0} className="codeview"><code>{code}</code></pre><div className="paid-notes" aria-hidden>{Array.from({ length: n }, (_, i) => <Flap key={i} text={String(i + 1)} />)}{!n && <span className="muted">nothing</span>}</div><p className="small">{n} {n === 1 ? "note" : "notes"}</p></div>
  );
  return (
    <section className="box turn lab wide" aria-label="Two loops, one difference">
      <div className="head"><span>Two loops, one difference</span>{count(won, BOTH_GOALS)}</div>
      <div className="pad">
        <div className="row"><button type="button" className="btn" disabled={left <= -2} onClick={() => step(-1)}>One less</button><span className="mono">int left = {left};</span><button type="button" className="btn" disabled={left >= 6} onClick={() => step(1)}>One more</button></div>
        <div className="side-by-side">
          {side("The test comes first", "  while (left > 0) {\n      pay one note\n      left = left - 1;\n  }", r.testFirst)}
          {side("The test comes last", "  do {\n      pay one note\n      left = left - 1;\n  } while (left > 0);", r.testLast)}
        </div>
        <p className="lab-says" aria-live="polite">{`left starts at ${left}. `}{r.testFirst === r.testLast ? `Both loops pay ${r.testFirst}. The first test would have been true anyway, so its place makes no difference.` : "The first test of while is false, so its body never runs. do-while has already paid one note before it asks."}</p>
        <Goals items={BOTH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- break and continue: where does the round go on? ---------- */
export type Jump = "break" | "continue";
/** Runs the loop of the lab: six notes, with `if (i == at) word;` before or after the printing. */
export function playRounds(at: number, word: Jump, first: boolean) {
  const printed: number[] = [];
  let rounds = 0;
  for (let i = 1; i <= 6; i++) {
    rounds++;
    if (first && i === at) { if (word === "break") break; continue; }
    printed.push(i);
    if (!first && i === at) { if (word === "break") break; continue; }
  }
  return { printed, rounds };
}
const JUMP_GOALS = [["12456", "Print every note except number 3."], ["12", "Print only the notes 1 and 2."], ["nothing", "Print no note at all."], ["useless", "Use continue, and still print all six notes."], ["1", "Print only note 1, with the question after the printing."]] as const;
export function RoundLab() {
  const [s, setS] = useState({ at: 5, word: "break" as Jump, first: true });
  const [won, setWon] = useState(new Set<string>());
  const r = playRounds(s.at, s.word, s.first);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part }, p = playRounds(next.at, next.word, next.first).printed.join("");
    setS(next);
    const goal = p === "" ? "nothing" : p === "123456" ? (next.word === "continue" ? "useless" : "") : p === "1" ? (next.first ? "" : "1") : p;
    if (JUMP_GOALS.some(([id]) => id === goal)) setWon((w) => new Set(w).add(goal));
  };
  const ask = (
    <div className="line"><span>&nbsp;&nbsp;if (i ==</span><select aria-label="In which round" value={s.at} onChange={(e) => change({ at: Number(e.target.value) })}>{[1, 2, 3, 4, 5, 6].map((i) => <option key={i}>{i}</option>)}</select><span>)</span><select className="word" aria-label="Which word" value={s.word} onChange={(e) => change({ word: e.target.value as Jump })}><option>break</option><option>continue</option></select><span>;</span></div>
  );
  return (
    <section className="box turn lab" aria-label="Leave or skip">
      <div className="head"><span>Leave or skip</span>{count(won, JUMP_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>for (int i = 1; i &lt;= 6; i++) {"{"}</span></div>
        {s.first && ask}
        <div className="line"><span>&nbsp;&nbsp;printf("Note %d\n", i);</span></div>
        {!s.first && ask}
        <div className="line"><span>{"}"}</span></div>
        <div className="row" style={{ marginTop: "0.8rem" }}><button type="button" className="btn" onClick={() => change({ first: !s.first })}>Move the question {s.first ? "below" : "above"} the printf</button></div>
        <div className="paid-notes" aria-hidden style={{ marginTop: "1.1rem" }}>{[1, 2, 3, 4, 5, 6].map((i) => <Flap key={i} text={r.printed.includes(i) ? String(i) : " "} className={r.printed.includes(i) ? "" : i <= r.rounds ? "skipped" : "never"} />)}</div>
        <p className="lab-says" aria-live="polite">
          {r.printed.length ? `Printed: ${r.printed.join(", ")}. ` : "Nothing is printed. "}
          {s.word === "break" ? `In round ${s.at}, the program leaves the loop. ${s.at < 6 ? "The rounds after it never begin." : "It was the last round anyway."}`
            : s.first ? `In round ${s.at}, the program jumps over the printf, adds 1 to i and goes on.` : `In round ${s.at}, nothing is left to skip below the question, so continue changes nothing.`}
        </p>
        <Goals items={JUMP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Loops inside loops: a grid that fills cell by cell ---------- */
/** All pairs (row, box) in the order in which the program visits them. "row" means: the inner loop ends at row. */
export function gridCells(rows: number, bound: number | "row") {
  const all: { row: number; box: number }[] = [];
  for (let row = 1; row <= rows; row++) for (let box = 1; box <= (bound === "row" ? row : bound); box++) all.push({ row, box });
  return all;
}
const GRID_GOALS = [["again", "Stop at the moment when the inner loop has just begun again."], ["12", "Fill a rectangle of exactly 12 cells."], ["stairs", "Build stairs: every row is one cell longer than the row above it."], ["25", "Reach 25 rounds. How did the number grow so fast?"]] as const;
export function GridLab() {
  const [rows, setRows] = useState(3);
  const [bound, setBound] = useState<number | "row">(2);
  const [n, setN] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const all = gridCells(rows, bound);
  const now = all[n - 1];
  const go = (to: number) => {
    setN(to);
    const c = all[to - 1], over = to === all.length;
    const goal = [c.box === 1 && c.row > 1 && "again", over && bound !== "row" && all.length === 12 && "12", over && bound === "row" && rows > 2 && "stairs", over && all.length === 25 && "25"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const rowEnd = () => { let k = n; const row = all[n].row; while (k < all.length && all[k].row === row) k++; return k; };
  const sizes = [1, 2, 3, 4, 5];
  return (
    <section className="box turn lab" aria-label="Grid lab">
      <div className="head"><span>Grid lab</span>{count(won, GRID_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>for (int row = 1; row &lt;=</span><select aria-label="Number of rows" value={rows} onChange={(e) => { setRows(Number(e.target.value)); setN(0); }}>{sizes.map((i) => <option key={i}>{i}</option>)}</select><span>; row++)</span></div>
        <div className="line"><span>&nbsp;&nbsp;for (int box = 1; box &lt;=</span><select aria-label="Where the inner loop ends" value={bound} onChange={(e) => { setBound(e.target.value === "row" ? "row" : Number(e.target.value)); setN(0); }}>{sizes.map((i) => <option key={i}>{i}</option>)}<option>row</option></select><span>; box++)</span></div>
        <div className="grid-and-now">
          <div className="cells" role="img" aria-label={`${n} of ${all.length} cells are filled.`}>{sizes.slice(0, rows).map((row) => <div key={row}>{all.filter((c) => c.row === row).map((c) => { const k = all.indexOf(c) + 1; return <span key={c.box} className={k === n ? "now" : k < n ? "done" : ""}>{k <= n ? `${c.row},${c.box}` : ""}</span>; })}</div>)}</div>
          <div className="parts-now" aria-hidden><div><span className="mono">row</span><Flap text={now ? String(now.row) : "?"} /></div><div><span className="mono">box</span><Flap text={now ? String(now.box) : "?"} /></div><div><span>rounds</span><Flap text={String(n)} /></div></div>
        </div>
        <p className="lab-says" aria-live="polite">
          {!now ? "Nothing has run yet. Which cell will be filled first? And which one second?"
            : n === all.length ? `Finished. The inner body ran ${n} ${n === 1 ? "time" : "times"}${bound === "row" ? `: ${sizes.slice(0, rows).join(" + ")}.` : `, because ${rows} times ${bound} is ${n}.`}`
            : now.box === 1 && now.row > 1 ? `The inner loop was finished, so row became ${now.row}. The inner loop begins again, with box at 1.`
            : `row is ${now.row} and box is ${now.box}. Only box moves while the inner loop runs.`}
        </p>
        <div className="row"><button type="button" className="btn main" disabled={n === all.length} onClick={() => go(n + 1)}>One round</button><button type="button" className="btn" disabled={n === all.length} onClick={() => go(rowEnd())}>To the end of the row</button><button type="button" className="btn" disabled={!n} onClick={() => setN(0)}>Start again</button></div>
        <Goals items={GRID_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Tracing: a table that the student fills in ---------- */
export interface TraceRow { at: string; test: string; after: string }
export const SHEETS = [
  { name: "Adding up", at: "i", test: "i <= 3", after: "total",
    code: "  int total = 0;\n  int i = 1;\n  while (i <= 3) {\n      total = total + i * 2;\n      i = i + 1;\n  }",
    rows: [{ at: "1", test: "true", after: "2" }, { at: "2", test: "true", after: "6" }, { at: "3", test: "true", after: "12" }, { at: "4", test: "false", after: "" }] },
  { name: "Cutting in half", at: "n", test: "n > 2", after: "cuts",
    code: "  int n = 20;\n  int cuts = 0;\n  while (n > 2) {\n      n = n / 2;\n      cuts = cuts + 1;\n  }",
    rows: [{ at: "20", test: "true", after: "1" }, { at: "10", test: "true", after: "2" }, { at: "5", test: "true", after: "3" }, { at: "2", test: "false", after: "" }] },
] as const;
const ROWS = 5, EMPTY: TraceRow = { at: "", test: "", after: "" };
const CELLS = ["at", "test", "after"] as const;
/** Compares the table with what really happens, cell by cell. Rows that are not needed must stay empty. */
export function checkSheet(rows: readonly TraceRow[], real: readonly TraceRow[]) {
  return rows.map((r, i) => Object.fromEntries(CELLS.map((c) => [c, r[c].trim() === (real[i] ?? EMPTY)[c]])) as Record<(typeof CELLS)[number], boolean>);
}
export function TraceTable() {
  const blank = () => Array.from({ length: ROWS }, () => ({ ...EMPTY }));
  const [n, setN] = useState(0);
  const [rows, setRows] = useState<TraceRow[]>(blank);
  const [marks, setMarks] = useState<ReturnType<typeof checkSheet> | null>(null);
  const [solved, setSolved] = useState(new Set<number>());
  const s = SHEETS[n];
  const choose = (i: number) => { setN(i); setRows(blank()); setMarks(null); };
  const put = (i: number, c: (typeof CELLS)[number], v: string) => { setRows(rows.map((r, k) => (k === i ? { ...r, [c]: v } : r))); setMarks(null); };
  const check = () => { const m = checkSheet(rows, s.rows); setMarks(m); if (m.every((r) => CELLS.every((c) => r[c]))) setSolved((x) => new Set(x).add(n)); };
  const title = { at: `${s.at} at the test`, test: s.test, after: `${s.after} after the round` };
  const wrong = marks?.flatMap((r, i) => CELLS.filter((c) => !r[c]).map((c) => `row ${i + 1}, ${title[c]}`)) ?? [];
  const cell = (i: number, c: (typeof CELLS)[number]) => ({ "aria-label": `Row ${i + 1}, ${title[c]}`, value: rows[i][c], className: marks ? (marks[i][c] ? "ok" : "no") : "", "aria-invalid": marks ? !marks[i][c] : undefined });
  return (
    <section className="box turn lab" aria-label="Your trace table">
      <div className="head"><span>Your trace table</span><small className="muted">{solved.size} of {SHEETS.length} tables done</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{SHEETS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{x.name}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{s.code}</code></pre>
        <p>One row for every time the test is asked. In the last row you need, the test is false, so there is no round and the third cell stays empty. Leave the rows empty that you do not need.</p>
        <div className="table"><table className="sheet">
          <thead><tr><th scope="col"><span className="sr">Row</span></th><th scope="col">{title.at}</th><th scope="col"><code>{title.test}</code></th><th scope="col">{title.after}</th></tr></thead>
          <tbody>{rows.map((_r, i) => <tr key={i}><th scope="row">{i + 1}</th>
            <td><input type="text" inputMode="numeric" maxLength={6} autoComplete="off" {...cell(i, "at")} onChange={(e) => put(i, "at", e.target.value)} /></td>
            <td><select {...cell(i, "test")} onChange={(e) => put(i, "test", e.target.value)}><option value=""></option><option>true</option><option>false</option></select></td>
            <td><input type="text" inputMode="numeric" maxLength={6} autoComplete="off" {...cell(i, "after")} onChange={(e) => put(i, "after", e.target.value)} /></td></tr>)}</tbody>
        </table></div>
        <div className="row" style={{ marginTop: "1rem" }}><button type="button" className="btn main" onClick={check}>Check my table</button><button type="button" className="btn quiet" onClick={() => choose(n)}>Empty the table</button></div>
        <div aria-live="polite">{marks && <div className={`result${wrong.length ? "" : " good"}`}><b>{wrong.length ? `${wrong.length} ${wrong.length === 1 ? "cell is" : "cells are"} not right yet.` : "Every cell is right."}</b><p>{wrong.length ? `Begin with the first one: ${wrong[0]}. One wrong cell often makes the cells below it wrong too.` : `The test was asked ${s.rows.length} times, the body ran ${s.rows.length - 1} times, and at the end ${s.after} holds ${s.rows[s.rows.length - 2].after}.`}</p></div>}</div>
      </div>
    </section>
  );
}

/* ---------- Tracing: name the family of the bug before you repair it ---------- */
export const FAMILIES = ["The start", "The test", "The change", "The place", "A wrong sign"] as const;
export const BUGS = [
  { name: "A", family: 1, should: "Note 1 to Note 5", does: "Note 1 to Note 4", code: '  for (int i = 1; i < 5; i++) {\n      printf("Note %d\\n", i);\n  }', say: "The first number is right, the last one is missing. So look at the end of the counting: i < 5 stops before 5. It must be i <= 5." },
  { name: "B", family: 3, should: "6, the sum of 1, 2 and 3", does: "3", code: '  int total;\n  int i = 1;\n  while (i <= 3) {\n      total = 0;\n      total = total + i;\n      i = i + 1;\n  }\n  printf("%d\\n", total);', say: "The line total = 0; is right, but it stands inside the body. Every round begins with a new 0. It belongs above the loop." },
  { name: "C", family: 4, should: "Note 1, Note 2, Note 3", does: "only Note 4", code: '  int i;\n  for (i = 1; i <= 3; i++);\n  {\n      printf("Note %d\\n", i);\n  }', say: "The counter runs to 4, but the body is printed once. So the block does not belong to the loop: the ; after the ) is the whole body." },
  { name: "D", family: 2, should: "One note, three times", does: "One note, without end", code: '  int left = 3;\n  while (left > 0) {\n      printf("One note\\n");\n  }', say: "The test is right, and it stays true. No line in the body changes left. The line left = left - 1; is missing." },
  { name: "E", family: 0, should: "24, which is 1 * 2 * 3 * 4", does: "0", code: '  int result = 0;\n  for (int i = 1; i <= 4; i++) {\n      result = result * i;\n  }\n  printf("%d\\n", result);', say: "The loop runs four times, as it should. But 0 times anything is 0. When you multiply, you must begin with 1." },
] as const;
export function BugHunt() {
  const [n, setN] = useState(0);
  const [guess, setGuess] = useState<number | null>(null);
  const [found, setFound] = useState(new Set<number>());
  const b = BUGS[n], right = guess === b.family;
  const pick = (i: number) => { setGuess(i); if (i === b.family) setFound((x) => new Set(x).add(n)); };
  return (
    <section className="box turn" aria-label="Bug hunt">
      <div className="head"><span>Bug hunt</span><small className="muted">{found.size} of {BUGS.length} bugs found</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{BUGS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => { setN(i); setGuess(null); }}>Program {x.name}{found.has(i) && <span className="sr"> (found)</span>}</button>)}</div>
        <p className="lead-in"><b>It should print:</b> {b.should}.<br /><b>It prints:</b> {b.does}.</p>
        <pre tabIndex={0} className="codeview"><code>{b.code}</code></pre>
        <p>Where is the mistake?</p>
        <div className="row" role="group" aria-label="Families of bugs">{FAMILIES.map((f, i) => <button key={f} type="button" className="btn" aria-pressed={guess === i} disabled={right} onClick={() => pick(i)}>{f}</button>)}</div>
        <div aria-live="polite">{guess !== null && <div className={`result${right ? " good" : ""}`}><b>{right ? "Found." : `Not "${FAMILIES[guess].toLowerCase()}".`}</b><p>{right ? b.say : "Compare the two outputs once more. How many rounds were there? Which values are right? What is the first wrong one?"}</p></div>}</div>
      </div>
    </section>
  );
}
