"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the first four Python lessons. The rules are exported, so they can be tested. */

/* ---------- What a program is: a delivery cart that does exactly what is written ---------- */
export type Move = "Forward" | "Turn left" | "Turn right";
export const YARD = { columns: 5, rows: 4, start: { row: 3, column: 0 }, workshop: { row: 1, column: 3 } } as const;
/** 0 is right, 1 is up, 2 is left, 3 is down. A left turn adds one. */
const AHEAD = [[0, 1], [-1, 0], [0, -1], [1, 0]] as const, ARROWS = ["→", "↑", "←", "↓"] as const, SIDES = ["right", "up", "left", "down"] as const;
export function drive(list: readonly Move[]) {
  let { row, column }: { row: number; column: number } = YARD.start;
  let facing = 0, fence = 0;
  const path = [`${row},${column}`];
  for (const [i, m] of list.entries()) {
    if (m === "Turn left") facing = (facing + 1) % 4;
    else if (m === "Turn right") facing = (facing + 3) % 4;
    else {
      const r = row + AHEAD[facing][0], c = column + AHEAD[facing][1];
      if (r < 0 || c < 0 || r >= YARD.rows || c >= YARD.columns) { fence = i + 1; break; }
      row = r; column = c; path.push(`${row},${column}`);
    }
  }
  return { row, column, facing, fence, path, there: !fence && row === YARD.workshop.row && column === YARD.workshop.column };
}
const CART_GOALS = [["there", "Bring the bike to the workshop."], ["fence", "Send the cart into the fence. Does it refuse?"], ["order", "Run the same instructions in two different orders, and end in two different places."]] as const;
const MOST = 10;

export function CartLab() {
  const [list, setList] = useState<Move[]>([]);
  const [ran, setRan] = useState<ReturnType<typeof drive> | null>(null);
  const [ends, setEnds] = useState<Record<string, string>>({});
  const [won, setWon] = useState(new Set<string>());
  const change = (l: Move[]) => { setList(l); setRan(null); };
  const run = () => {
    const r = drive(list), key = [...list].sort().join(), end = `${r.row},${r.column}`;
    const goals = [r.there && "there", r.fence > 0 && "fence", !r.fence && ends[key] && ends[key] !== end && "order"].filter((x): x is string => !!x);
    setRan(r);
    if (!r.fence) setEnds({ ...ends, [key]: end });
    if (goals.length) setWon((w) => new Set([...w, ...goals]));
  };
  const at = ran ?? drive([]);
  const place = (row: number, column: number) => `row ${row + 1}, column ${column + 1}`;
  return (
    <section className="box turn lab" aria-label="The delivery cart">
      <div className="head"><span>The delivery cart</span>{count(won, CART_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A small electric cart carries broken bikes across the yard. It understands three instructions and nothing else. Write its program, then run it. The workshop is the place with the W.</p>
        <div className="cells" role="img" aria-label={`A yard with ${YARD.rows} rows and ${YARD.columns} columns. The cart is in ${place(at.row, at.column)}, and it looks ${SIDES[at.facing]}. The workshop is in ${place(YARD.workshop.row, YARD.workshop.column)}.`}>
          {Array.from({ length: YARD.rows }, (_, r) => <div key={r}>{Array.from({ length: YARD.columns }, (_, c) => {
            const here = at.row === r && at.column === c, goal = YARD.workshop.row === r && YARD.workshop.column === c;
            return <span key={c} className={here ? "now" : at.path.includes(`${r},${c}`) ? "done" : ""}>{here ? ARROWS[at.facing] : goal ? "W" : ""}</span>;
          })}</div>)}
        </div>
        <div className="row" role="group" aria-label="Instructions" style={{ marginTop: "1rem" }}>{(["Forward", "Turn left", "Turn right"] as const).map((m) => <button key={m} type="button" className="btn" disabled={list.length >= MOST} onClick={() => change([...list, m])}>{m}</button>)}</div>
        <p style={{ marginBottom: "0.4rem" }}>Your program. Choose an instruction to take it out again.</p>
        <div className="picked" role="group" aria-label="Your program">
          {!list.length && <span className="muted small">It is empty. Choose an instruction above. There is room for {MOST}.</span>}
          {list.map((m, i) => <button key={i} type="button" className="choice" onClick={() => change(list.filter((_, k) => k !== i))}>{m}</button>)}
        </div>
        <div className="row"><button type="button" className="btn main" disabled={!list.length} onClick={run}>Run the program</button><button type="button" className="btn quiet" disabled={!list.length} onClick={() => change([])}>Start over</button></div>
        <p className="lab-says" aria-live="polite">{!ran ? "The cart waits. It looks to the right."
          : ran.fence ? `Instruction ${ran.fence} sent the cart into the fence, and there the program stopped. The cart did not look ahead, because no instruction says so.`
          : ran.there ? "The bike is at the workshop. You said exactly what you meant."
          : `The program has ended. The cart stands in ${place(ran.row, ran.column)}. It does not know that it is in the wrong place.`}</p>
        <Goals items={CART_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Your first program: what do the quotes do? ---------- */
export const QUOTES = ["", '"', "'"] as const;
export const TEXTS = ["Welcome", "It's nine", 'Say "hello"', "12 + 30"] as const;
/** What Python shows for print(...) with these signs around the text: the output, or the last line of the report. */
export function quoted(quote: string, text: string): { good: boolean; shows: string } {
  const bad = (shows: string) => ({ good: false, shows }), open = "SyntaxError: unterminated string literal (detected at line 1)";
  if (quote && !text.includes(quote)) return { good: true, shows: text };
  if (text.includes("'")) return bad(open);
  if (quote) return bad("SyntaxError: invalid syntax. Perhaps you forgot a comma?");
  if (text.includes('"')) return bad("SyntaxError: invalid syntax");
  return text === "12 + 30" ? { good: true, shows: "42" } : bad(`NameError: name '${text}' is not defined`);
}
const QUOTE_GOALS = [["42", "Make Python calculate."], ["12 + 30", "Show the calculation itself, without the result."], ["It's nine", "Show a text that has an apostrophe in it."], ["cut", "Let a quote inside the text end the text too early."]] as const;
export function QuoteLab() {
  const [s, setS] = useState<{ quote: string; text: string }>({ quote: '"', text: "Welcome" });
  const [won, setWon] = useState(new Set<string>());
  const r = quoted(s.quote, s.text);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part }, x = quoted(next.quote, next.text), goal = x.good ? x.shows : next.quote ? "cut" : "";
    setS(next);
    if (QUOTE_GOALS.some(([id]) => id === goal)) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="Quote lab">
      <div className="head"><span>Quote lab</span>{count(won, QUOTE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Between the quotes:</p>
        <div className="tabs" role="group" aria-label="Choose what stands in the parentheses">{TEXTS.map((t) => <button key={t} type="button" aria-pressed={t === s.text} onClick={() => change({ text: t })}>{t}</button>)}</div>
        <div className="row" role="group" aria-label="Choose the quotes">{QUOTES.map((q) => <button key={q} type="button" className="btn" aria-pressed={q === s.quote} onClick={() => change({ quote: q })}>{q === "" ? "No quotes" : q === "'" ? "Single quotes '" : 'Double quotes "'}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{`  print(${s.quote}${s.text}${s.quote})`}</code></pre>
        <pre tabIndex={0} className="out" role="group" aria-label="Screen" aria-live="polite">{r.shows}</pre>
        <p className="lab-says" aria-live="polite">{!r.good ? (s.quote ? "Python takes the second quote as the end of the text. It cannot make sense of what comes after it."
          : s.text === "Welcome" ? "Without quotes, Python thinks that Welcome is the name of something, and it does not know anything with that name."
          : "Without quotes around all of it, this is not text for Python. It tries to read it as code, and it fails.")
          : s.quote ? "Text in quotes is shown exactly as it is. The outer quotes are not part of the text." : "No quotes, so this is not text. Python calculates first, and print shows the result."}</p>
        <Goals items={QUOTE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- How Python runs code: first read everything, then carry it out ---------- */
export type Fault = "none" | "quote" | "name";
export const MORNING = ["Good morning", "Open until 18", "Bikes: 12", "Have a good ride"] as const;
export const withFault = (fault: Fault, line: number) => MORNING.map((t, i) => i + 1 !== line || fault === "none" ? `print("${t}")` : fault === "quote" ? `print("${t})` : `prnt("${t}")`);
/** How many lines are printed, and what the report says at the end. */
export function twoPasses(fault: Fault, line: number) {
  if (fault === "quote") return { printed: 0, error: `SyntaxError: unterminated string literal (detected at line ${line})` };
  if (fault === "name") return { printed: line - 1, error: "NameError: name 'prnt' is not defined. Did you mean: 'print'?" };
  return { printed: MORNING.length, error: "" };
}
const PASS_GOALS = [["silent", "Put a mistake in the last line, and get nothing at all on the screen."], ["two", "Print exactly two lines, and then an error."], ["three", "Predict three different programs correctly."]] as const;
export function TwoPassLab() {
  const [s, setS] = useState<{ fault: Fault; line: number }>({ fault: "name", line: 2 });
  const [guess, setGuess] = useState<number | null>(null);
  const [right, setRight] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const r = twoPasses(s.fault, s.line);
  const change = (part: Partial<typeof s>) => { setS({ ...s, ...part }); setGuess(null); };
  const pick = (n: number) => {
    setGuess(n);
    const known = n === r.printed ? new Set(right).add(s.fault === "none" ? "none" : `${s.fault}${s.line}`) : right;
    setRight(known);
    const goals = [s.fault === "quote" && s.line === 4 && "silent", s.fault === "name" && s.line === 3 && "two", known.size >= 3 && "three"].filter((x): x is string => !!x);
    if (goals.length) setWon((w) => new Set([...w, ...goals]));
  };
  const state = (first: boolean) => (guess === null ? "" : first ? (s.fault === "quote" ? "stopped" : "passed") : s.fault === "quote" ? "idle" : r.error ? "stopped" : "passed");
  const says = { "": "?", passed: "finished", stopped: "stops here", idle: "never begins" } as const;
  return (
    <section className="box turn lab" aria-label="Read first, then run">
      <div className="head"><span>Read first, then run</span>{count(won, PASS_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Choose the mistake">{([["none", "No mistake"], ["quote", "A quote is missing"], ["name", "prnt instead of print"]] as const).map(([id, say]) => <button key={id} type="button" className="btn" aria-pressed={s.fault === id} onClick={() => change({ fault: id })}>{say}</button>)}</div>
        <div className="row" role="group" aria-label="Choose the line with the mistake" style={{ marginTop: "0.6rem" }}>{MORNING.map((_, i) => <button key={i} type="button" className="btn" disabled={s.fault === "none"} aria-pressed={s.fault !== "none" && s.line === i + 1} onClick={() => change({ line: i + 1 })}>Line {i + 1}</button>)}</div>
        <pre tabIndex={0} className="codeview">{withFault(s.fault, s.line).map((l, i) => <span key={i} className={`ln${s.fault !== "none" && s.line === i + 1 ? " on" : ""}`}><span className="no">{i + 1}</span>{l}</span>)}</pre>
        <p>How many of the four texts will appear on the screen?</p>
        <div className="row" role="group" aria-label="Your prediction">{[0, 1, 2, 3, 4].map((n) => <button key={n} type="button" className="btn" disabled={guess !== null} aria-pressed={guess === n} onClick={() => pick(n)}>{n}</button>)}{guess !== null && <button type="button" className="btn quiet" onClick={() => setGuess(null)}>Predict again</button>}</div>
        <ol className="stations two" aria-label="What Python does">{["Read the whole file", "Carry out line by line"].map((t, i) => <li key={t} className={state(i === 0)}><b>{t}</b><span>{says[state(i === 0)]}</span></li>)}</ol>
        <div aria-live="polite">{guess !== null && <>
          <pre tabIndex={0} className="out" role="group" aria-label="Screen">{[...MORNING.slice(0, r.printed), r.error].filter(Boolean).join("\n")}</pre>
          <div className={`result${guess === r.printed ? " good" : ""}`}><b>{guess === r.printed ? "Right." : `Not quite. The answer is ${r.printed}.`}</b><p>{s.fault === "none" ? "The file can be read, and every line can be carried out."
            : s.fault === "quote" ? "Python could not read the file to its end. So it did not carry out a single line, wherever the mistake stands."
            : `The file can be read: prnt("...") has the right form. Only when Python wants to carry out line ${s.line}, it finds that nothing is called prnt. The lines above it have already run.`}</p></div>
        </>}</div>
        <Goals items={PASS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Reading errors: from the report to the repair ---------- */
export const REPAIRS = [
  { name: "A", code: ['print("Good morning")', 'print("Open until 18)', 'print("Bikes: 12")'], line: 2, error: "SyntaxError: unterminated string literal (detected at line 2)",
    fixes: ["Write a quote after 18", "Remove the quote before Open", "Write another ) at the end"], right: 0, put: 'print("Open until 18")',
    say: "Unterminated means: not ended. A string literal is a text in quotes, written in the code. So the message says: a text begins here, and it does not end." },
  { name: "B", code: ['print("Good morning")', 'print("Open until 18")', 'Print("Bikes: 12")'], line: 3, error: "NameError: name 'Print' is not defined. Did you mean: 'print'?",
    fixes: ["Put quotes around Print", "Write print with a small p", "Remove the quotes around Bikes: 12"], right: 1, put: 'print("Bikes: 12")',
    say: "Python knows print, but not Print. This time, the suggestion at the end of the message is exactly right." },
  { name: "C", code: ['print("Good morning"', 'print("Open until 18")', 'print("Bikes: 12")'], line: 1, error: "SyntaxError: '(' was never closed",
    fixes: ["Remove the ( after print", "Write a comma at the end", "Write a ) at the end"], right: 2, put: 'print("Good morning")',
    say: "The parenthesis was opened and never closed. Every ( needs its partner." },
  { name: "D", code: ['print("Good morning")', "print(Helmets are free)", 'print("Bikes: 12")'], line: 2, error: "SyntaxError: invalid syntax. Perhaps you forgot a comma?",
    fixes: ["Put quotes around Helmets are free", "Write a comma after Helmets", "Write a comma after every word"], right: 0, put: 'print("Helmets are free")',
    say: "The line number was right, but the suggestion was not. Perhaps means that Python is guessing. It cannot know that you wanted to show a text." },
] as const;
export function RepairDesk() {
  const [n, setN] = useState(0);
  const [line, setLine] = useState<number | null>(null);
  const [fix, setFix] = useState<number | null>(null);
  const [done, setDone] = useState(new Set<number>());
  const p = REPAIRS[n], found = line === p.line, repaired = found && fix === p.right;
  const choose = (i: number) => { setN(i); setLine(null); setFix(null); };
  const mend = (i: number) => { setFix(i); if (i === p.right) setDone((d) => new Set(d).add(n)); };
  return (
    <section className="box turn" aria-label="The repair desk">
      <div className="head"><span>The repair desk</span><small className="muted">{done.size} of {REPAIRS.length} programs repaired</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{REPAIRS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => choose(i)}>Program {x.name}{done.has(i) && <span className="sr"> (repaired)</span>}</button>)}</div>
        <pre tabIndex={0} className="codeview">{p.code.map((l, i) => <span key={i} className={`ln${found && i + 1 === p.line ? " on" : ""}`}><span className="no">{i + 1}</span>{repaired && i + 1 === p.line ? p.put : l}</span>)}</pre>
        <p>The last line of the report:</p>
        <pre tabIndex={0} className="out">{p.error}</pre>
        <p>{found ? "Which change repairs it?" : "Which line of the program must be repaired?"}</p>
        {found ? <div className="row" role="group" aria-label="The repair">{p.fixes.map((f, i) => <button key={f} type="button" className="btn" aria-pressed={fix === i} disabled={repaired} onClick={() => mend(i)}>{f}</button>)}</div>
          : <div className="row" role="group" aria-label="The line">{p.code.map((_, i) => <button key={i} type="button" className="btn" aria-pressed={line === i + 1} onClick={() => setLine(i + 1)}>Line {i + 1}</button>)}</div>}
        <div aria-live="polite">{line !== null && !found ? <div className="result"><b>Line {line} is healthy.</b><p>Read the message again. What does it complain about, and in which line do you see that?</p></div>
          : fix !== null && <div className={`result${repaired ? " good" : ""}`}><b>{repaired ? "Repaired." : "That does not help."}</b><p>{repaired ? p.say : "Compare this line with a healthy line, sign by sign. What is different?"}</p></div>}</div>
        {repaired && <div className="row" style={{ marginTop: "1rem" }}><button type="button" className="btn" onClick={() => choose((n + 1) % REPAIRS.length)}>Next program</button></div>}
      </div>
    </section>
  );
}
