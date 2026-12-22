"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ module "Repetition". The rules are exported, so they can be tested against real C++. */

/* ---------- while (std::cin >> kg): the student is the test ---------- */
export const BELTS = [
  { input: ["71", "64", "88"], zero: false }, { input: ["71", "sixty", "88"], zero: false },
  { input: ["71", "0", "64"], zero: false }, { input: ["71", "64", "0", "90"], zero: true },
] as const;
export type Read = "number" | "zero" | "word" | "end";
/** What happens when the test tries to read the piece at this place. */
export function readNext(input: readonly string[], at: number, zero: boolean): { go: boolean; what: Read } {
  if (at >= input.length) return { go: false, what: "end" };
  if (!/^-?\d+$/.test(input[at])) return { go: false, what: "word" };
  return zero && Number(input[at]) === 0 ? { go: false, what: "zero" } : { go: true, what: "number" };
}
const FIRST = "The program is at the test for the first time. It tries to read. What happens?";

export function StopLabCpp() {
  const [n, setN] = useState(0);
  const [s, setS] = useState({ at: 0, total: 0, over: false });
  const [say, setSay] = useState(FIRST);
  const [solved, setSolved] = useState(new Set<number>());
  const { input, zero } = BELTS[n];
  const choose = (i: number) => { setN(i); setS({ at: 0, total: 0, over: false }); setSay(FIRST); };
  const answer = (go: boolean) => {
    const r = readNext(input, s.at, zero), piece = input[s.at];
    if (r.go !== go) return setSay(r.what === "end" ? "Look at the input again. Is anything left to read?" : r.what === "word" ? `The next piece is ${piece}, and kg is an int. Can it take that?` : r.what === "zero" ? "Reading works. But the test has a second half, after &&. Is it true?" : zero ? `The next piece is ${piece}. Check both halves of the test with it.` : `The next piece is ${piece}. The test asks only one thing: did reading a number work?`);
    if (r.go) { setS({ at: s.at + 1, total: s.total + Number(piece), over: false }); return setSay(`Right. kg is ${piece}, and the body adds it: ${s.total} + ${piece} is ${s.total + Number(piece)}. Then the program goes back up to the test.`); }
    setS({ ...s, over: true });
    setSolved((x) => new Set(x).add(n));
    setSay((r.what === "end" ? "Right. The input is over, so reading fails, and the loop ends." : r.what === "word" ? `Right. "${piece}" is not a number, so reading fails, and the loop ends. Everything behind it is never read.` : "Right. The 0 is read, but it is the stop sign. The body does not run, so the 0 is not added either.") + ` The total is ${s.total}.`);
  };
  return (
    <section className="box turn" aria-label="Does the reading work?">
      <div className="head"><span>Does the reading work?</span><small className="muted">{solved.size} of {BELTS.length} inputs done</small></div>
      <div className="pad">
        <p className="lead-in">Four inputs. At every test, you decide where the program goes.</p>
        <div className="tabs" role="group" aria-label="Choose an input">{BELTS.map((b, i) => <button key={i} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{b.input.join(" ")}</button>)}</div>
        <pre className="codeview"><code>{`  int kg = 0;\n  int total = 0;\n  while (std::cin >> kg${zero ? " && kg != 0" : ""}) {\n      total += kg;\n  }`}</code></pre>
        <p style={{ marginTop: "1rem" }}>Still in the input:</p>
        <div className="paid-notes">{input.slice(s.at).map((p, i) => <Flap key={s.at + i} text={p} />)}{s.at >= input.length && <span className="muted">nothing</span>}</div>
        <div className="kept"><span className="mono">total</span><Flap text={String(s.total)} /></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        {s.over ? <button type="button" className="btn" onClick={() => choose(n)}>Play it again</button>
          : <div className="row" role="group" aria-label="Your decision"><button type="button" className="btn" onClick={() => answer(true)}>True: run the body</button><button type="button" className="btn" onClick={() => answer(false)}>False: leave the loop</button></div>}
      </div>
    </section>
  );
}

/* ---------- for over the letters of a text ---------- */
export const WORD = "SUMMIT";
export const STARTS = [0, 1, 5, 6] as const, TESTS = ["i < 6", "i <= 6", "i >= 0"] as const, CHANGES = ["i++", "i += 2", "i--"] as const;
/** The positions that the loop reads. It stops in the lab as soon as a position is outside of the text. */
export function letterRun(start: number, test: (typeof TESTS)[number], change: (typeof CHANGES)[number]) {
  const seen: number[] = [];
  const go = (i: number) => (test === "i < 6" ? i < 6 : test === "i <= 6" ? i <= 6 : i >= 0);
  let i = start;
  while (go(i)) {
    if (i < 0 || i > 6) return { seen, outside: i as number | null };
    seen.push(i);
    i += change === "i++" ? 1 : change === "i--" ? -1 : 2;
  }
  return { seen, outside: null as number | null };
}
const LETTER_GOALS = [["012345", "Print the whole word."], ["12345", "Print it without its first letter."], ["024", "Print every second letter: S, M, I."], ["543210", "Print the word backwards."], ["end", "Make exactly one round too many."]] as const;
export function LetterLabCpp() {
  const [s, setS] = useState({ start: 1 as number, test: "i < 6" as (typeof TESTS)[number], change: "i += 2" as (typeof CHANGES)[number] });
  const [won, setWon] = useState(new Set<string>());
  const r = letterRun(s.start, s.test, s.change);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part }, x = letterRun(next.start, next.test, next.change), key = x.seen.join("");
    setS(next);
    const goal = x.outside !== null ? "" : key === "0123456" ? "end" : key;
    if (LETTER_GOALS.some(([id]) => id === goal)) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="Letter by letter">
      <div className="head"><span>Letter by letter</span>{count(won, LETTER_GOALS)}</div>
      <div className="pad">
        <div className="char" role="img" aria-label="The word SUMMIT. S has position 0, and T has position 5." style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>{[...WORD].map((c, i) => <span key={i} style={{ display: "grid", justifyItems: "center" }}><Flap text={c} className={r.seen.includes(i) ? "" : "end"} /><span className="small mono">{i}</span></span>)}</div>
        <p className="small muted">Below each letter stands its position. An orange letter is not printed.</p>
        <div className="line" style={{ flexWrap: "wrap" }}><span>for (int i =</span><select aria-label="The start" value={s.start} onChange={(e) => change({ start: Number(e.target.value) })}>{STARTS.map((x) => <option key={x}>{x}</option>)}</select><span>;</span><select className="word" aria-label="The test" value={s.test} onChange={(e) => change({ test: e.target.value as typeof s.test })}>{TESTS.map((x) => <option key={x}>{x}</option>)}</select><span>;</span><select className="word" aria-label="The change" value={s.change} onChange={(e) => change({ change: e.target.value as typeof s.change })}>{CHANGES.map((x) => <option key={x}>{x}</option>)}</select><span>) {"{"}</span></div>
        <div className="line"><span>&nbsp;&nbsp;std::cout &lt;&lt; word[i];</span></div>
        <div className="line"><span>{"}"}</span></div>
        <p className="lab-says" aria-live="polite">
          {r.outside !== null ? `After ${r.seen.length} ${r.seen.length === 1 ? "round" : "rounds"}, i is ${r.outside}, and the test still says yes. Position ${r.outside} is outside of the text. C++ does not say what happens now, so this program is wrong.`
            : !r.seen.length ? "The first test is already false. Nothing is printed."
            : `${r.seen.length} ${r.seen.length === 1 ? "round" : "rounds"}: ${r.seen.map((i) => WORD[i] ?? "(no letter)").join(" ")}. ${r.seen.includes(6) ? "Position 6 comes after the last letter. A std::string keeps an invisible end mark there. You see nothing, but it is one round too many." : ""}`}
        </p>
        <Goals items={LETTER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- break and continue with real readings ---------- */
export const WINDS = [12, -1, 25, 70, 30] as const;
export const DOORS = ["continue", "break", "nothing"] as const;
export type Door = (typeof DOORS)[number];
/** Runs the body of the lab for each reading. `first` means: rounds++ stands above the two questions. */
export function windDay(broken: Door, storm: Door, first: boolean) {
  const added: number[] = [];
  let looked = 0, counted = 0;
  for (const wind of WINDS) {
    looked++;
    if (first) counted++;
    const door = wind < 0 ? broken : wind > 60 ? storm : "nothing";
    if (door === "break") break;
    if (door === "continue") continue;
    added.push(wind);
    if (!first) counted++;
  }
  return { added, looked, counted, sum: added.reduce((a, b) => a + b, 0) };
}
const DOOR_GOALS = [["137", "Leave out only the broken sensor: the sum is 137."], ["37", "Leave out the broken sensor, and end the day at the storm: 37."], ["67", "Leave out the sensor and the storm, but go on to the end: 67."], ["5of3", "Add 3 readings, and still let count reach 5."]] as const;
export function DoorLabCpp() {
  const [s, setS] = useState({ broken: "nothing" as Door, storm: "nothing" as Door, first: false });
  const [won, setWon] = useState(new Set<string>());
  const r = windDay(s.broken, s.storm, s.first);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part }, x = windDay(next.broken, next.storm, next.first);
    setS(next);
    const goal = [String(x.sum), x.counted === 5 && x.added.length === 3 ? "5of3" : ""].filter((g) => DOOR_GOALS.some(([id]) => id === g));
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const pick = (label: string, value: Door, set: (d: Door) => void) => <select className="word" aria-label={label} value={value} onChange={(e) => set(e.target.value as Door)}>{DOORS.map((d) => <option key={d} value={d}>{d === "nothing" ? "(no order)" : `${d};`}</option>)}</select>;
  const counter = <div className="line"><span>&nbsp;&nbsp;count++;</span></div>;
  return (
    <section className="box turn lab" aria-label="Two doors">
      <div className="head"><span>Two doors</span>{count(won, DOOR_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The input is <code>12 -1 25 70 30</code>. A sensor that is broken reports -1, and more than 60 is a storm.</p>
        <div className="line"><span>while (std::cin &gt;&gt; wind) {"{"}</span></div>
        {s.first && counter}
        <div className="line"><span>&nbsp;&nbsp;if (wind &lt; 0)</span>{pick("What to do with a broken sensor", s.broken, (broken) => change({ broken }))}</div>
        <div className="line"><span>&nbsp;&nbsp;if (wind &gt; 60)</span>{pick("What to do in a storm", s.storm, (storm) => change({ storm }))}</div>
        <div className="line"><span>&nbsp;&nbsp;sum += wind;</span></div>
        {!s.first && counter}
        <div className="line"><span>{"}"}</span></div>
        <div className="row" style={{ marginTop: "0.8rem" }}><button type="button" className="btn" onClick={() => change({ first: !s.first })}>Move count++ {s.first ? "to the bottom" : "to the top"}</button></div>
        <div className="paid-notes" aria-hidden style={{ marginTop: "1.1rem" }}>{WINDS.map((w, i) => <Flap key={i} text={String(w)} className={i >= r.looked ? "never" : r.added.includes(w) ? "" : "skipped"} />)}</div>
        <p className="lab-says" aria-live="polite">Added: {r.added.join(", ")}. The sum is {r.sum}, and count is {r.counted}. {r.looked < WINDS.length ? `The loop ended in round ${r.looked}, so ${WINDS.slice(r.looked).join(" and ")} ${WINDS.length - r.looked === 1 ? "was" : "were"} never read.` : "All five readings were read."}</p>
        <Goals items={DOOR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Loops inside loops: which picture comes out? ---------- */
export const ENDS = ["4", "row", "5 - row"] as const, RULES = ["true", "seat == row", "(row + seat) % 2 == 0"] as const;
export type End = (typeof ENDS)[number];
export type Rule = (typeof RULES)[number];
/** The lines that the two loops print. */
export function picture(rows: number, end: End, rule: Rule) {
  const lines: string[] = [];
  for (let row = 1; row <= rows; row++) {
    let line = "";
    for (let seat = 1; seat <= (end === "4" ? 4 : end === "row" ? row : 5 - row); seat++) line += rule === "true" || (rule === "seat == row" ? seat === row : (row + seat) % 2 === 0) ? "#" : ".";
    lines.push(line);
  }
  return lines;
}
const PICTURE_GOALS = [["block", "Draw a block of 3 rows with 4 signs each."], ["stairs", "Draw stairs that grow: 1, 2, 3, 4."], ["down", "Turn the stairs round: 4, 3, 2, 1."], ["empty", "Make a row in which the inner body never runs."], ["chess", "Draw a chess board of 4 times 4."]] as const;
export function PatternLabCpp() {
  const [s, setS] = useState({ rows: 2, end: "4" as End, rule: "true" as Rule });
  const [won, setWon] = useState(new Set<string>());
  const lines = picture(s.rows, s.end, s.rule), each = lines.map((l) => l.length), all = each.reduce((a, b) => a + b, 0);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, plain = n.rule === "true";
    setS(n);
    const goal = [plain && n.end === "4" && n.rows === 3 && "block", plain && n.end === "row" && n.rows === 4 && "stairs", plain && n.end === "5 - row" && n.rows === 4 && "down", n.end === "5 - row" && n.rows === 5 && "empty", n.rule === RULES[2] && n.end === "4" && n.rows === 4 && "chess"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Pictures from two loops">
      <div className="head"><span>Pictures from two loops</span>{count(won, PICTURE_GOALS)}</div>
      <div className="pad">
        <div className="line" style={{ flexWrap: "wrap" }}><span>for (int row = 1; row &lt;=</span><select aria-label="Number of rows" value={s.rows} onChange={(e) => change({ rows: Number(e.target.value) })}>{[1, 2, 3, 4, 5].map((i) => <option key={i}>{i}</option>)}</select><span>; row++) {"{"}</span></div>
        <div className="line" style={{ flexWrap: "wrap" }}><span>&nbsp;&nbsp;for (int seat = 1; seat &lt;=</span><select className="word" aria-label="Where the inner loop ends" value={s.end} onChange={(e) => change({ end: e.target.value as End })}>{ENDS.map((x) => <option key={x}>{x}</option>)}</select><span>; seat++) {"{"}</span></div>
        <div className="line" style={{ flexWrap: "wrap" }}><span>&nbsp;&nbsp;&nbsp;&nbsp;if (</span><select style={{ width: "auto", maxWidth: "100%" }} aria-label="When to print the full sign" value={s.rule} onChange={(e) => change({ rule: e.target.value as Rule })}>{RULES.map((x) => <option key={x}>{x}</option>)}</select><span>) print # else print .</span></div>
        <div className="line"><span>&nbsp;&nbsp;{"}"}</span></div>
        <div className="line"><span>&nbsp;&nbsp;std::cout &lt;&lt; "\n";</span></div>
        <div className="line"><span>{"}"}</span></div>
        <pre className="out" style={{ marginTop: "1rem", borderRadius: 4 }} aria-label="Output">{lines.join("\n")}</pre>
        <p className="lab-says" aria-live="polite">The inner body ran {all} {all === 1 ? "time" : "times"}: {each.length > 1 ? `${each.join(" + ")}.` : "one row only."} {each.includes(0) ? "In one row, the first test of the inner loop was already false. Only the line break was printed." : ""}</p>
        <Goals items={PICTURE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Tracing: fill in the next cell, as the program would ---------- */
export const SHEETS_CPP = [
  { name: "Cars", stdin: "", columns: ["left at the test", "left > 8", "left after", "cars after"],
    code: "  int left = 20;\n  int cars = 0;\n  while (left > 8) {\n      left -= 8;\n      cars++;\n  }",
    rows: [["20", "true", "12", "1"], ["12", "true", "4", "2"], ["4", "false", "", ""]], end: "The body ran twice. 4 guests are left, and cars is 2." },
  { name: "Every third day", stdin: "", columns: ["day at the test", "day < 9", "sum after", "day after"],
    code: "  int sum = 0;\n  for (int day = 2; day < 9; day += 3) {\n      sum += day;\n  }",
    rows: [["2", "true", "2", "5"], ["5", "true", "7", "8"], ["8", "true", "15", "11"], ["11", "false", "", ""]], end: "day jumps from 8 to 11. It is never 9, and the loop still ends, because the test asks for less than 9." },
  { name: "The night", stdin: "-7 -3 -5", columns: ["reading works", "temp", "temp > highest", "highest after"],
    code: "  // the input is: -7 -3 -5\n  int highest = 0;\n  int temp = 0;\n  while (std::cin >> temp) {\n      if (temp > highest) {\n          highest = temp;\n      }\n  }",
    rows: [["true", "-7", "false", "0"], ["true", "-3", "false", "0"], ["true", "-5", "false", "0"], ["false", "", "", ""]], end: "highest was never changed. The 0 is still the first value from above the loop, and it was never measured." },
] as const;
/** The cells that must be filled, in the order in which the program reaches them. */
export const cellsOf = (rows: readonly (readonly string[])[]) => rows.flatMap((r, row) => r.flatMap((value, col) => (value ? [{ row, col, value }] : [])));
export function StepSheetCpp() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(0);
  const [text, setText] = useState("");
  const [say, setSay] = useState("Take the first cell. What stands there?");
  const [solved, setSolved] = useState(new Set<number>());
  const s = SHEETS_CPP[n], cells = cellsOf(s.rows), next = cells[done];
  const choose = (i: number) => { setN(i); setDone(0); setText(""); setSay("Take the first cell. What stands there?"); };
  const put = (value: string) => {
    if (!value.trim()) return;
    if (value.trim() !== next.value) return setSay(`Not ${value.trim()}. Read only the line that belongs to "${s.columns[next.col]}", with the values that stand in the table now.`);
    const over = done + 1 === cells.length;
    setDone(done + 1); setText("");
    if (over) setSolved((x) => new Set(x).add(n));
    setSay(over ? `The table is complete. ${s.end}` : `Right. Next: row ${cells[done + 1].row + 1}, "${s.columns[cells[done + 1].col]}".`);
  };
  const yesNo = next && (next.value === "true" || next.value === "false");
  return (
    <section className="box turn lab" aria-label="You are the computer">
      <div className="head"><span>You are the computer</span><small className="muted">{solved.size} of {SHEETS_CPP.length} tables done</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{SHEETS_CPP.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{x.name}</button>)}</div>
        <pre className="codeview"><code>{s.code}</code></pre>
        <div className="table"><table>
          <thead><tr><th scope="col"><span className="sr">Row</span></th>{s.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{s.rows.map((r, row) => (row <= (next?.row ?? s.rows.length)) && <tr key={row}><th scope="row">{row + 1}</th>{r.map((v, col) => { const k = cells.findIndex((c) => c.row === row && c.col === col); return <td key={col} className="mono">{k >= 0 && k < done ? v : k === done ? "?" : ""}</td>; })}</tr>)}</tbody>
        </table></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        {!next ? <button type="button" className="btn" onClick={() => choose(n)}>Empty the table</button>
          : yesNo ? <div className="row" role="group" aria-label={s.columns[next.col]}><button type="button" className="btn" onClick={() => put("true")}>true</button><button type="button" className="btn" onClick={() => put("false")}>false</button></div>
          : <form className="row" onSubmit={(e) => { e.preventDefault(); put(text); }}><label>{s.columns[next.col]} <input type="text" maxLength={6} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} /></label><button type="submit" className="btn main">Fill in</button></form>}
      </div>
    </section>
  );
}
