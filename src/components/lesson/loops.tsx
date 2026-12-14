"use client";
import { useState } from "react";

export function Parts() {
  return (
    <div className="parts">
      <div><code>int i = 1</code><p><b>Start.</b> Runs once, before anything else.</p></div>
      <div><code>i &lt;= 5</code><p><b>Test.</b> Asked before every round. "May I go on?"</p></div>
      <div><code>i++</code><p><b>Change.</b> Runs after every round.</p></div>
    </div>
  );
}

const MAX = 40;
/** Runs the loop described by the controls. Exported so it can be tested. */
export function simulate(start: number, op: string, limit: number, change: number) {
  const test = (i: number) => ({ "<": i < limit, "<=": i <= limit, ">": i > limit, ">=": i >= limit })[op] ?? false;
  const values: number[] = [];
  let i = start;
  while (test(i) && values.length < MAX) { values.push(i); i += change; }
  return { values, endless: test(i), last: i };
}

export function LoopLab() {
  const [start, setStart] = useState("1");
  const [op, setOp] = useState("<=");
  const [limit, setLimit] = useState("5");
  const [change, setChange] = useState("1");
  const numbers = [start, limit, change].map(Number);
  const r = simulate(numbers[0], op, numbers[1], numbers[2]);
  return (
    <section className="box lab" aria-label="Loop lab">
      <div className="head">Loop lab</div>
      <div className="pad">
        <div className="line">
          <span>for (int i =</span>
          <input type="number" aria-label="Start value" value={start} onChange={(e) => setStart(e.target.value)} />
          <span>; i</span>
          <select aria-label="Comparison" value={op} onChange={(e) => setOp(e.target.value)}>{["<", "<=", ">", ">="].map((o) => <option key={o}>{o}</option>)}</select>
          <input type="number" aria-label="Limit" value={limit} onChange={(e) => setLimit(e.target.value)} />
          <span>; i = i +</span>
          <input type="number" aria-label="Change per round" value={change} onChange={(e) => setChange(e.target.value)} />
          <span>)</span>
        </div>
        <div className="lamps" aria-hidden>{r.values.map((v, i) => <span key={i}>{v}</span>)}</div>
        <p aria-live="polite" style={{ margin: "0.8rem 0 0" }}>
          {r.endless ? `The test is still true after ${MAX} flashes. ${numbers[2] === 0 ? "i never changes, so this loop never ends." : "Is i moving towards the limit?"}`
            : r.values.length === 0 ? `No flash. The first test, ${start} ${op} ${limit}, is already false.`
            : `${r.values.length} ${r.values.length === 1 ? "flash" : "flashes"}. The loop ended when i became ${r.last}, because ${r.last} ${op} ${limit} is false.`}
        </p>
      </div>
    </section>
  );
}

const TOUR = [
  { at: "start", say: "Start: i is created and becomes 1. This happens only once." },
  { at: "test", say: "Test: is 1 <= 2? Yes, so the body may run." },
  { at: "body", say: "Body: the lamp flashes for the first time." },
  { at: "change", say: "Change: i becomes 2. Then back to the test, not to the start." },
  { at: "test", say: "Test: is 2 <= 2? Yes." },
  { at: "body", say: "Body: the lamp flashes for the second time." },
  { at: "change", say: "Change: i becomes 3." },
  { at: "test", say: "Test: is 3 <= 2? No." },
  { at: "end", say: "The loop is over. The program goes on with the line after the loop." },
];

export function LoopMap() {
  const [n, setN] = useState(0);
  const on = TOUR[n].at;
  const box = (id: string, x: number, y: number, title: string, sub: string) => (
    <g className={on === id ? "on" : ""}><rect x={x} y={y} width="150" height="58" rx="10" /><text x={x + 75} y={y + 25}>{title}</text><text className="sub" x={x + 75} y={y + 45}>{sub}</text></g>
  );
  return (
    <section className="box loopmap" aria-label="The path through a for loop">
      <div className="head"><code>for (int i = 1; i &lt;= 2; i++)</code></div>
      <div className="pad">
        <svg viewBox="0 0 560 260" role="img" aria-label="Start leads to Test. If true, Body, then Change, then back to Test. If false, the loop ends.">
          <defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style={{ fill: "var(--soft)", stroke: "none" }} /></marker></defs>
          <path d="M160 49H200" markerEnd="url(#tip)" /><path d="M355 49H395" markerEnd="url(#tip)" /><text className="tag" x="375" y="38">true</text>
          <path d="M475 80V124" markerEnd="url(#tip)" /><path d="M400 157H282Q240 157 240 115V84" markerEnd="url(#tip)" />
          <path d="M315 80V194" markerEnd="url(#tip)" /><text className="tag" x="341" y="112">false</text>
          {box("start", 8, 20, "Start", "int i = 1")}{box("test", 202, 20, "Test", "i <= 2")}{box("body", 400, 20, "Body", "flash")}{box("change", 400, 128, "Change", "i++")}{box("end", 240, 198, "After the loop", "go on")}
        </svg>
        <p aria-live="polite" style={{ minHeight: "3.3rem" }}>{TOUR[n].say}</p>
        <div className="row"><button type="button" className="btn" disabled={!n} onClick={() => setN(n - 1)}>Back</button><button type="button" className="btn main" onClick={() => setN((n + 1) % TOUR.length)}>{n === TOUR.length - 1 ? "Start again" : "Next"}</button></div>
      </div>
    </section>
  );
}
