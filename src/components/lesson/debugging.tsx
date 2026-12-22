"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Debugging". The rules are exported, so they can be tested against real C and real gdb. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Debugger desk: a small model of gdb for the lesson program ---------- */
export const SOURCE = [
  "#include <stdio.h>", "", "int fee_for(int amount) {", "    int fee = amount / 100;", "    if (amount > 500) {",
  "        fee = fee + 5;", "    }", "    return fee;", "}", "", "int day_total(const int *amounts, int n) {",
  "    int total = 0;", "    for (int i = 0; i < n; i++) {", "        total = total + fee_for(amounts[i]);", "    }",
  "    return total;", "}", "", "int main(void) {", "    int friday[4] = {200, 500, 90, 300};",
  "    int total = day_total(friday, 4);", "    printf(\"Fees: %d\\n\", total);", "    return 0;", "}",
] as const;
export const AMOUNTS = [200, 500, 90, 300] as const;
export type Fn = "main" | "day_total" | "fee_for";
export interface Frame { fn: Fn; line: number; vars: Record<string, string> }
/** stmt: gdb stops before a line. ret: gdb stands in the middle of a call line, after the return (only finish stops there). end: the program is over. */
export interface Stop { kind: "stmt" | "ret" | "end"; stack: Frame[]; out: string; ret?: string }

/** Every place where gdb can stop while the lesson program runs. stack[0] is the innermost frame. */
export function buildStops(amounts: readonly number[] = AMOUNTS): Stop[] {
  const stops: Stop[] = [];
  let out = "";
  const snap = (kind: Stop["kind"], frames: Frame[], ret?: string) =>
    stops.push({ kind, out, ret, stack: frames.map((f) => ({ ...f, vars: { ...f.vars } })) });
  const main: Frame = { fn: "main", line: 20, vars: { friday: `{${amounts.join(", ")}}`, total: "?" } };
  snap("stmt", [main]);
  main.line = 21; snap("stmt", [main]);
  const dt: Frame = { fn: "day_total", line: 12, vars: { amounts: "friday", n: String(amounts.length), total: "?", i: "?" } };
  snap("stmt", [dt, main]);
  dt.line = 13; dt.vars.total = "0"; snap("stmt", [dt, main]);
  let total = 0;
  amounts.forEach((a, k) => {
    dt.line = 14; dt.vars.i = String(k); snap("stmt", [dt, main]);
    const ff: Frame = { fn: "fee_for", line: 4, vars: { amount: String(a), fee: "?" } };
    const frames = [ff, dt, main];
    snap("stmt", frames);
    let fee = Math.trunc(a / 100);
    ff.line = 5; ff.vars.fee = String(fee); snap("stmt", frames);
    if (a > 500) { ff.line = 6; snap("stmt", frames); fee += 5; ff.vars.fee = String(fee); }
    ff.line = 8; snap("stmt", frames);
    ff.line = 9; snap("stmt", frames);
    snap("ret", [dt, main], String(fee));
    total += fee; dt.vars.total = String(total);
    dt.line = 13; snap("stmt", [dt, main]);
  });
  delete dt.vars.i;
  dt.line = 16; snap("stmt", [dt, main]);
  dt.line = 17; snap("stmt", [dt, main]);
  main.line = 21; snap("ret", [main], String(total));
  main.vars.total = String(total);
  main.line = 22; snap("stmt", [main]);
  out = `Fees: ${total}\n`;
  main.line = 23; snap("stmt", [main]);
  main.line = 24; snap("stmt", [main]);
  snap("end", []);
  return stops;
}

export type Cmd = "step" | "next" | "finish" | "continue";
export interface Move { to: number; say: string; watching: boolean; hit?: "break" | "watch" }
const dtTotal = (s: Stop) => s.stack.find((f) => f.fn === "day_total")?.vars.total ?? null;
const shown = (v: string | null) => (v === "?" ? "garbage" : v);

/** What gdb does after a command. `at` is the index of the current stop. */
export function move(stops: readonly Stop[], at: number, cmd: Cmd, breaks: ReadonlySet<number>, watching: boolean): Move {
  const cur = stops[at], depth = cur.stack.length;
  if (cur.kind === "end") return { to: at, say: "The program is not being run. Press Start over.", watching };
  const lineOf = (j: number) => stops[j].stack[0]?.line;
  const stay = (say: string): Move => ({ to: at, say, watching });
  if (cmd === "step" || cmd === "next") {
    let j = at + 1;
    while (stops[j].kind === "ret" || (cmd === "next" && stops[j].stack.length > depth)) j++;
    const d = stops[j].stack.length;
    const skipped = cmd === "next" && stops.slice(at + 1, j).some((s) => s.stack.length > depth);
    let say = skipped ? `next carried out the whole line, with the call, and stopped at line ${lineOf(j)}. gdb did not stop inside the function.`
      : d > depth ? `step went into ${stops[j].stack[0].fn}.`
      : d < depth && stops[j].kind === "stmt" ? `The function returned. gdb is back in ${stops[j].stack[0].fn}, at line ${lineOf(j)}.`
      : stops[j].kind === "end" ? "The program has ended: [Inferior 1 (process) exited normally]"
      : `Line ${lineOf(at)} was carried out. Next is line ${lineOf(j)}.`;
    let w = watching;
    if (watching && dtTotal(stops[j]) === null) { w = false; say += " Watchpoint deleted because the program has left the block in which its expression is valid."; }
    return { to: j, say, watching: w };
  }
  if (cmd === "finish") {
    if (depth <= 1) return stay("\"finish\" is not meaningful in the outermost frame. main has no caller to return to.");
    let j = at + 1;
    while (!(stops[j].kind === "ret" && stops[j].stack.length === depth - 1)) j++;
    let say = `Run till exit from ${cur.stack[0].fn}. gdb stands in the middle of line ${lineOf(j)}, after the call. Value returned is ${stops[j].ret}.`;
    let w = watching;
    if (watching && dtTotal(stops[j]) === null) { w = false; say += " Watchpoint deleted because the program has left the block in which its expression is valid."; }
    return { to: j, say, watching: w };
  }
  let last = dtTotal(cur);
  for (let j = at + 1; j < stops.length; j++) {
    const s = stops[j], w = dtTotal(s);
    if (watching && w === null && dtTotal(stops[j - 1]) !== null) return { to: j, say: "Watchpoint deleted because the program has left the block in which its expression is valid.", watching: false };
    if (s.kind === "end") return { to: j, say: "The program ran to its end: [Inferior 1 (process) exited normally]", watching };
    if (s.kind !== "stmt") continue;
    if (watching && w !== null && w !== last) return { to: j, say: `Hardware watchpoint: total. Old value = ${shown(last)}, new value = ${w}. The line shown is the next one to run, not the line that made the change.`, watching, hit: "watch" };
    if (w !== null) last = w;
    if (breaks.has(lineOf(j))) return { to: j, say: `Breakpoint at line ${lineOf(j)}.`, watching, hit: "break" };
  }
  return stay("Nothing more to run.");
}

const DESK_GOALS = [
  ["five", "Use finish inside fee_for while amount is 500. What value comes back?"],
  ["break", "Set one breakpoint, and reach the call with amount 500 with continue only."],
  ["watch", "Watch total in day_total until it shows the change to 10."],
  ["up", "Stand inside fee_for, and look at the variables of main."],
] as const;
const COMMANDS: Cmd[] = ["step", "next", "finish", "continue"];

export function DebuggerDesk() {
  const [stops] = useState(() => buildStops());
  const [at, setAt] = useState(0);
  const [breaks, setBreaks] = useState<ReadonlySet<number>>(new Set());
  const [watching, setWatching] = useState(false);
  const [frame, setFrame] = useState(0);
  const [say, setSay] = useState("The program is stopped before line 20, the first line of main. Choose a command.");
  const [won, setWon] = useState(new Set<string>());
  const cur = stops[at], f = cur.stack[Math.min(frame, cur.stack.length - 1)];
  const stopLines = new Set(stops.filter((s) => s.kind === "stmt").map((s) => s.stack[0].line));
  const run = (c: Cmd) => {
    const m = move(stops, at, c, breaks, watching);
    const s = stops[m.to];
    setAt(m.to); setFrame(0); setWatching(m.watching); setSay(m.say);
    add(setWon, [
      c === "finish" && cur.stack[0].fn === "fee_for" && cur.stack[0].vars.amount === "500" && s.ret === "5" && "five",
      c === "continue" && m.hit === "break" && s.stack[0].fn === "fee_for" && s.stack[0].vars.amount === "500" && "break",
      m.hit === "watch" && dtTotal(s) === "10" && "watch",
    ]);
  };
  const pick = (i: number) => { setFrame(i); add(setWon, [cur.stack[0].fn === "fee_for" && cur.stack[i]?.fn === "main" && "up"]); };
  const flip = (line: number) => setBreaks((b) => { const n = new Set(b); if (!n.delete(line)) n.add(line); return n; });
  const where = (fr: Frame) => `${fr.fn} (${Object.entries(fr.vars).filter(([k]) => fr.fn !== "main" || k !== "friday").map(([k, v]) => `${k}=${v}`).join(", ")})`;
  const canWatch = f?.fn === "day_total";
  return (
    <section className="box turn lab" aria-label="Debugger desk">
      <div className="head"><span>Debugger desk</span>{count(won, DESK_GOALS)}</div>
      <div className="pad">
        <ol className="dbg-code" aria-label="The program. A button in front of a line sets or removes a breakpoint.">
          {SOURCE.map((text, i) => {
            const n = i + 1, here = f?.line === n;
            return (
              <li key={n} className={here ? "here" : ""} aria-current={here ? "step" : undefined}>
                {stopLines.has(n)
                  ? <button type="button" className={breaks.has(n) ? "on" : ""} aria-pressed={breaks.has(n)} aria-label={`Breakpoint at line ${n}`} onClick={() => flip(n)}>{n}</button>
                  : <span className="no">{n}</span>}
                <code>{text || " "}</code>
              </li>
            );
          })}
        </ol>
        <div className="moves" role="group" aria-label="Commands">
          {COMMANDS.map((c) => <button key={c} type="button" className="btn mono" disabled={cur.kind === "end"} onClick={() => run(c)}>{c}</button>)}
          <button type="button" className="btn mono" aria-pressed={watching} disabled={!canWatch && !watching} onClick={() => { setWatching(!watching); setSay(watching ? "Watchpoint deleted." : "Hardware watchpoint 2: total. This is the total of day_total. main has its own total.") }}>watch total</button>
        </div>
        <p className="lab-says" aria-live="polite">{cur.kind === "end" ? say : `${say} (${cur.kind === "ret" ? "In the middle of line" : "Next line"}: ${cur.stack[0].line}.)`}</p>
        {cur.stack.length > 0 && (
          <div className="dbg-frames">
            <ul aria-label="Stack of calls, backtrace">
              {cur.stack.map((fr, i) => (
                <li key={i}><button type="button" className={i === frame ? "on" : ""} aria-pressed={i === frame} onClick={() => pick(i)}>#{i} {where(fr)} line {fr.line}</button></li>
              ))}
            </ul>
            <p className="small">The buttons are the frames. Choose a frame, and you see its line and its variables, like gdb after <code>up</code>. A <code>?</code> means: no value was stored yet, so the place holds a leftover.</p>
          </div>
        )}
        <pre tabIndex={0} className="out" role="group" aria-label="Output of the program">{cur.out || " "}</pre>
        <Goals items={DESK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Report reader: click the line of a real AddressSanitizer report that answers each question ---------- */
export const REPORT = [
  "main.c:8:36: runtime error: index 10 out of bounds for type 'int [10]'",
  "==ERROR: AddressSanitizer: stack-buffer-overflow on address 0x7ffd64f8d9e8 at pc ...",
  "READ of size 4 at 0x7ffd64f8d9e8 thread T0",
  "    #0 0x61e14d9dc829 in main main.c:8",
  "    #1 0x790339a29d8f in __libc_start_call_main ...",
  "Address 0x7ffd64f8d9e8 is located in stack of thread T0 at offset 152 in frame",
  "    #0 0x61e14d9dc318 in main main.c:3",
  "  This frame has 2 object(s):",
  "    [48, 72) 'hours' (line 5)",
  "    [112, 152) 'customers' (line 4) <== Memory access at offset 152 overflows this variable",
  "SUMMARY: AddressSanitizer: stack-buffer-overflow main.c:8 in main",
] as const;
/** Each question has the index of the one report line that answers it. */
export const REPORT_TASKS = [
  { id: "kind", q: "Which line names the kind of bug, and the part of memory (stack, heap or global)?", line: 1, back: "This line has the words stack and buffer-overflow." },
  { id: "tried", q: "Which line says what the program tried to do with the memory, and how big the piece was?", line: 2, back: "READ of size 4: the program read one int." },
  { id: "where", q: "Which line of the call list shows the place in your own function where the access happened?", line: 3, back: "#0 is the innermost call, in main, at line 8 of main.c." },
  { id: "who", q: "Which line names the variable that was overflowed?", line: 9, back: "The arrow says it: the access at offset 152 lies just behind customers." },
] as const;
export function judgeReport(task: number, line: number): boolean { return REPORT_TASKS[task].line === line; }

export function ReportReader() {
  const [task, setTask] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [done, setDone] = useState(new Set<string>());
  const t = REPORT_TASKS[Math.min(task, REPORT_TASKS.length - 1)];
  const finished = done.size === REPORT_TASKS.length;
  const choose = (i: number) => {
    setPick(i);
    if (judgeReport(task, i)) setDone((d) => new Set([...d, t.id]));
  };
  const ok = pick !== null && judgeReport(task, pick);
  return (
    <section className="box turn lab" aria-label="Report reader">
      <div className="head"><span>Report reader</span><small className="muted">{done.size} of {REPORT_TASKS.length} questions answered</small></div>
      <div className="pad">
        <p><strong>{finished ? "All four answered. The report was easy to read from the top." : `Question ${task + 1}: ${t.q}`}</strong></p>
        <ul className="dbg-report" aria-label="The report. Choose the line that answers the question.">
          {REPORT.map((text, i) => (
            <li key={i}><button type="button" aria-pressed={pick === i} onClick={() => choose(i)}>{text}</button></li>
          ))}
        </ul>
        <p className="lab-says" aria-live="polite">
          {pick === null ? "Choose a line." : ok ? `Yes. ${t.back}` : "Not this one. Read the words of the line again, and try another."}
        </p>
        {ok && !finished && task < REPORT_TASKS.length - 1 && <button type="button" className="btn" onClick={() => { setTask(task + 1); setPick(null); }}>Next question</button>}
      </div>
    </section>
  );
}

/* ---------- Shrink lab: switch numbers off until the smallest input that still shows the bug is left ---------- */
export const CHANGES = [-200, -500, -90, -300, -250, 120] as const;
/** The program of the lesson: best starts at 0, so a day with only losses never beats it. */
export function buggyBest(xs: readonly number[]): number { let best = 0; for (const x of xs) if (x > best) best = x; return best; }
export function rightBest(xs: readonly number[]): number { return xs.reduce((a, b) => (b > a ? b : a)); }
/** A set of switches (true = the number is used). Returns what the program prints, and what is right. */
export function runShrink(on: readonly boolean[]): { used: number[]; printed: number; right: number; fails: boolean } | null {
  const used = CHANGES.filter((_, i) => on[i]);
  if (!used.length) return null;
  const printed = buggyBest(used), right = rightBest(used);
  return { used, printed, right, fails: printed !== right };
}
export const SHRINK_START = [true, true, true, true, true, false];
const SHRINK_GOALS = [
  ["reproduce", "Switch off some numbers, and see that the bug stays with fewer of them."],
  ["shrink", "Leave only one number on, and the bug is still there."],
  ["cure", "Switch on the positive number 120 and watch the bug disappear."],
] as const;

export function ShrinkLab() {
  const [on, setOn] = useState<boolean[]>(SHRINK_START);
  const [won, setWon] = useState(new Set<string>());
  const r = runShrink(on);
  const toggle = (i: number) => {
    const next = on.map((v, k) => (k === i ? !v : v));
    setOn(next);
    const n = runShrink(next);
    add(setWon, [
      !!n?.fails && n.used.length >= 2 && n.used.length <= 4 && "reproduce",
      !!n?.fails && n.used.length === 1 && "shrink",
      !!n && !n.fails && next[5] && n.used.length > 1 && "cure",
    ]);
  };
  return (
    <section className="box turn lab" aria-label="Shrink lab">
      <div className="head"><span>Shrink the input</span>{count(won, SHRINK_GOALS)}</div>
      <div className="pad">
        <p>These are the changes of one Friday, and one deposit of 120. A crossed-out number is switched off. The program is the same as in the lesson.</p>
        <div className="dbg-numbers" role="group" aria-label="The numbers">
          {CHANGES.map((c, i) => (
            <button key={i} type="button" aria-pressed={on[i]} aria-label={`${c}, ${on[i] ? "used" : "switched off"}`} onClick={() => toggle(i)}>{c}</button>
          ))}
        </div>
        <p className="lab-says" aria-live="polite">
          {!r ? "No number is on. There is nothing to run."
            : r.fails ? `The program prints ${r.printed}. The right answer is ${r.right}. The bug is here, with ${r.used.length} number${r.used.length === 1 ? "" : "s"}.`
            : `The program prints ${r.printed}, and that is right. The bug is gone with this input.`}
        </p>
        <Goals items={SHRINK_GOALS} won={won} />
      </div>
    </section>
  );
}
