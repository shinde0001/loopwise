"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Functions". The rules are exported, so they can be tested. */

/* ---------- Why functions exist: the student chooses the line that runs next ---------- */
interface Statement { line: number; call?: string; out?: string }
interface Trip { name: string; code: string; functions: Record<string, readonly Statement[]> }
export const TRIPS: readonly Trip[] = [
  { name: "One call",
    code: 'void show_line(void) {\n    printf("--------\\n");\n}\n\nint main(void) {\n    printf("Receipt\\n");\n    show_line();\n    printf("Thank you\\n");\n    return 0;\n}',
    functions: { show_line: [{ line: 2, out: "--------\n" }], main: [{ line: 6, out: "Receipt\n" }, { line: 7, call: "show_line" }, { line: 8, out: "Thank you\n" }, { line: 9 }] } },
  { name: "Two calls",
    code: 'void show_help(void) {\n    printf("Call 4711\\n");\n}\n\nvoid show_line(void) {\n    printf("--------\\n");\n}\n\nint main(void) {\n    show_line();\n    printf("Fee: 2\\n");\n    show_line();\n    return 0;\n}',
    functions: { show_help: [{ line: 2, out: "Call 4711\n" }], show_line: [{ line: 6, out: "--------\n" }], main: [{ line: 10, call: "show_line" }, { line: 11, out: "Fee: 2\n" }, { line: 12, call: "show_line" }, { line: 13 }] } },
  { name: "A call in a call",
    code: 'void show_line(void) {\n    printf("--------\\n");\n}\n\nvoid show_header(void) {\n    printf("MACHINE 7\\n");\n    show_line();\n}\n\nint main(void) {\n    show_header();\n    printf("Fee: 2\\n");\n    return 0;\n}',
    functions: { show_line: [{ line: 2, out: "--------\n" }], show_header: [{ line: 6, out: "MACHINE 7\n" }, { line: 7, call: "show_line" }], main: [{ line: 11, call: "show_header" }, { line: 12, out: "Fee: 2\n" }, { line: 13 }] } },
];
/** The lines in the order in which they run. `notes` are the calls that are still waiting at that moment. */
export function route(t: Trip) {
  const path: { line: number; call?: string; notes: number[]; out: string }[] = [];
  let out = "";
  const run = (name: string, notes: number[]) => {
    for (const s of t.functions[name]) {
      path.push({ line: s.line, call: s.call, notes, out });
      out += s.out ?? "";
      if (s.call) run(s.call, [...notes, s.line]);
    }
  };
  run("main", []);
  return { path, out };
}
export function CallTrip() {
  const [n, setN] = useState(0);
  const [at, setAt] = useState(0);
  const [say, setSay] = useState("Nothing has run yet. Which line runs first? Choose it in the program.");
  const [solved, setSolved] = useState(new Set<number>());
  const t = TRIPS[n], { path, out } = route(t);
  const now = path[at - 1], next = path[at], over = at === path.length;
  const notes = next?.notes ?? [];
  const choose = (i: number) => { setN(i); setAt(0); setSay("Nothing has run yet. Which line runs first? Choose it in the program."); };
  const pick = (line: number) => {
    if (over) return;
    if (line === next.line) {
      setAt(at + 1);
      if (at + 1 === path.length) { setSolved((s) => new Set(s).add(n)); setSay(`Right. The program is finished. It ran ${path.length} lines, and you knew the place of every one.`); }
      else setSay(next.call ? `Right. This line calls ${next.call}. The program leaves a note, so that it finds the way back: go on behind line ${next.line}.` : `Right. Line ${next.line} has run. What comes next?`);
      return;
    }
    const isStatement = Object.values(t.functions).flat().some((s) => s.line === line);
    setSay(!isStatement ? `Line ${line} only shows where a function begins or ends. Choose a line that does something.`
      : !now ? "Not this one. Every C program begins in main, wherever main stands in the file."
      : now.call ? `Line ${now.line} is a call of ${now.call}. First the work of ${now.call} must be done. Where is it written?`
      : notes.length < now.notes.length ? "This function has nothing more to do. Look at the newest note, the one at the end. Where does the program go on? If nothing follows there, take the note before it."
      : "There was no call in the last line, and there is still something below it. Then the program simply goes on there.");
  };
  return (
    <section className="box turn lab" aria-label="Where does the program go?">
      <div className="head"><span>Where does the program go?</span><small className="muted">{solved.size} of {TRIPS.length} programs done</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{TRIPS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{x.name}</button>)}</div>
        <p className="lead-in">You are the computer. Choose the line that runs next, again and again, until the program is finished.</p>
        <CodeView code={t.code} active={now?.line} onLine={pick} label="Program. Choose the line that runs next." />
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="way-back"><span>Notes for the way back</span><div>{notes.map((l, i) => <Flap key={i} text={`behind line ${l}`} />)}{!notes.length && <span className="muted">none, the program is in main</span>}</div></div>
        <pre tabIndex={0} className="out" role="group" aria-label="Screen">{(over ? out : next.out) || " "}</pre>
        <div className="row"><button type="button" className="btn" disabled={!at} onClick={() => choose(n)}>Start again</button></div>
      </div>
    </section>
  );
}

/* ---------- Parameters and return values: returned, printed, or both? ---------- */
export const DOES = {
  prints: { name: "It prints the result", code: 'void twice(int n) {\n    printf("%d\\n", 2 * n);\n}' },
  returns: { name: "It returns the result", code: "int twice(int n) {\n    return 2 * n;\n}" },
  both: { name: "It does both", code: 'int twice(int n) {\n    printf("%d\\n", 2 * n);\n    return 2 * n;\n}' },
} as const;
export type Does = keyof typeof DOES;
export const USES = [
  { code: "twice(5);", uses: false, extra: "", to: "Nobody takes it, so it is lost." },
  { code: "int x = twice(5);", uses: true, extra: "", to: "It is stored in x." },
  { code: 'printf("%d\\n", twice(5));', uses: true, extra: "10\n", to: "printf takes it and shows it." },
  { code: 'printf("%d\\n", twice(5) + 1);', uses: true, extra: "11\n", to: "main adds 1, and printf shows the sum." },
] as const;
/** What happens if a function of this kind is used in this line. */
export function callResult(does: Does, use: number) {
  const u = USES[use];
  if (does === "prints" && u.uses) return { built: false, screen: "", back: "" };
  return { built: true, screen: (does === "returns" ? "" : "10\n") + u.extra, back: does === "prints" ? "" : "10" };
}
const CALL_GOALS = [["silent", "Let the function do its work so that nobody ever sees or keeps the 10."], ["refused", "Build a program that the compiler refuses."], ["11", "Show 11, and nothing else."], ["twice", "Make 10 appear two times."]] as const;
export function ReturnLab() {
  const [does, setDoes] = useState<Does>("prints");
  const [use, setUse] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const r = callResult(does, use);
  const change = (d: Does, u: number) => {
    setDoes(d); setUse(u);
    const x = callResult(d, u);
    const goal = !x.built ? "refused" : x.screen === "11\n" ? "11" : x.screen === "10\n10\n" ? "twice" : !x.screen && u === 0 ? "silent" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab wide" aria-label="Returned or printed?">
      <div className="head"><span>Returned or printed?</span>{count(won, CALL_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>What does the function do? <select value={does} onChange={(e) => change(e.target.value as Does, use)}>{(Object.keys(DOES) as Does[]).map((d) => <option key={d} value={d}>{DOES[d].name}</option>)}</select></label>
          <label>The line in main <select value={use} onChange={(e) => change(does, Number(e.target.value))}>{USES.map((u, i) => <option key={u.code} value={i}>{u.code}</option>)}</select></label>
        </div>
        <div style={{ marginTop: "1.1rem" }}><CodeView code={`${DOES[does].code}\n\nint main(void) {\n    ${USES[use].code}\n    return 0;\n}`} numbers={false} label="Your program" /></div>
        <div className="two-places" style={{ marginTop: "1.1rem" }}><div><span>On the screen</span><Flap text={r.built ? r.screen.trim().replace("\n", ", then ") || "nothing" : "not built"} /></div><div><span>Handed back to main</span><Flap text={r.built ? r.back || "nothing" : "not built"} /></div></div>
        <p className="lab-says" aria-live="polite">{!r.built ? "The compiler stops here. void says that nothing comes back, but this line wants to use a value."
          : does === "prints" ? "The person at the screen sees 10. main gets nothing, so it cannot go on calculating."
          : `main gets the 10. ${USES[use].to}${does === "both" ? " And the function has printed it as well, whether main wanted that or not." : ""}`}</p>
        <Goals items={CALL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Prototypes: the compiler reads from top to bottom ---------- */
export type Announced = "none" | "right" | "wrong";
export type Place = "above" | "below" | "missing";
const PROMISES: Record<Announced, { name: string; code: string }> = { none: { name: "No prototype", code: "" }, right: { name: "double half(double n);", code: "double half(double n);" }, wrong: { name: "int half(int n);", code: "int half(int n);" } };
const PLACES: Record<Place, string> = { above: "Above main", below: "Below main", missing: "Nowhere" };
interface ReadLine { code: string; knows: string; say: string; kind?: "guess" | "stop" }
/** Reads the program like our compiler does, and reports what it knows about half after every line. */
export function readDown(promise: Announced, place: Place) {
  const lines: ReadLine[] = [];
  let knows = "", stopped = false;
  const add = (code: string, say: string, kind?: ReadLine["kind"]) => { lines.push({ code, knows, say, kind: stopped ? undefined : kind }); if (kind === "stop") stopped = true; };
  const definition = () => {
    const clash = knows !== "" && knows !== "double half(double)";
    if (!clash) knows = "double half(double)";
    add("double half(double n) {", clash ? "Here stands something different from what the compiler has noted. It reports conflicting types, and no program is built." : "Here is the function itself. It fits everything that is known, and its first line is also an announcement for all lines below.", clash ? "stop" : undefined);
    add("    return n / 2;", "The body is translated.");
    add("}", "The function is complete.");
  };
  add("#include <stdio.h>", "The text of stdio.h is put in here. Now printf is known, but half is not.");
  if (promise !== "none") { knows = promise === "right" ? "double half(double)" : "int half(int)"; add(PROMISES[promise].code, "A prototype. The compiler notes the name, the types and the order, and goes on. It asks for no body."); }
  if (place === "above") definition();
  add("int main(void) {", "main begins.");
  if (!knows) { knows = "int half(?), a guess"; add('    printf("%.1f\\n", half(5));', "half was never mentioned above this line. Our compiler warns, guesses that it returns an int, and goes on.", "guess"); }
  else add('    printf("%.1f\\n", half(5));', knows === "int half(int)" ? "half is known, with int. The result does not fit the seat %.1f, so there is a warning." : "half is known. The call is checked, and the 5 is converted to 5.0.", knows === "int half(int)" ? "guess" : undefined);
  add("    return 0;", "The end of main comes next.");
  add("}", "main is complete.");
  if (place === "below") definition();
  return { lines, result: stopped ? "compiler" : place === "missing" ? "linker" : "runs" } as { lines: ReadLine[]; result: "compiler" | "linker" | "runs" };
}
const READ_GOALS = [["runs", "Let main stand at the top, and make the program run."], ["guess", "Make the compiler guess."], ["stop", "Give the compiler two descriptions that do not fit together."], ["linker", "Make a promise that nobody keeps, so that the linker complains."]] as const;
export function ReadDown() {
  const [promise, setPromise] = useState<Announced>("none");
  const [place, setPlace] = useState<Place>("above");
  const [at, setAt] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const { lines, result } = readDown(promise, place);
  const stop = lines.findIndex((l) => l.kind === "stop"), last = stop >= 0 ? stop + 1 : lines.length;
  const now = lines[at - 1], over = at === last;
  const go = (to: number) => {
    setAt(to);
    const seen = lines.slice(0, to), done = to === last;
    const goal = [done && result === "runs" && place === "below" && "runs", promise === "none" && seen.some((l) => l.kind === "guess") && "guess", done && promise === "wrong" && result === "compiler" && "stop", done && result === "linker" && promise !== "none" && "linker"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const end = { runs: "No line is left, and everything fits. The linker finds half, and the program prints 2.5.", linker: "No line is left. But now the linker looks for the code of half, and there is none: undefined reference.", compiler: "" }[result];
  return (
    <section className="box turn lab" aria-label="Read like the compiler">
      <div className="head"><span>Read like the compiler</span>{count(won, READ_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The prototype <select value={promise} onChange={(e) => { setPromise(e.target.value as Announced); setAt(0); }}>{(Object.keys(PROMISES) as Announced[]).map((p) => <option key={p} value={p}>{PROMISES[p].name}</option>)}</select></label>
          <label>The function half stands <select value={place} onChange={(e) => { setPlace(e.target.value as Place); setAt(0); }}>{(Object.keys(PLACES) as Place[]).map((p) => <option key={p} value={p}>{PLACES[p]}</option>)}</select></label>
        </div>
        <div style={{ marginTop: "1.1rem" }}><CodeView code={lines.map((l) => l.code).join("\n")} active={at || undefined} label="The program, as the compiler reads it" /></div>
        <div className="kept"><span>What the compiler knows about half</span><Flap text={now?.knows || "nothing"} /></div>
        <p className="lab-says" aria-live="polite">{!now ? "The compiler has not read anything yet. Go through the lines with it." : `${now.say}${over && end ? ` ${end}` : ""}`}</p>
        <div className="row"><button type="button" className="btn main" disabled={over} onClick={() => go(at + 1)}>Read the next line</button><button type="button" className="btn" disabled={over} onClick={() => go(last)}>Read to the end</button><button type="button" className="btn" disabled={!at} onClick={() => setAt(0)}>Start again</button></div>
        <Goals items={READ_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Scope and lifetime: which places exist, and which names are in reach? ---------- */
export const ROOMS = 'const int limit = 500;\n\nvoid show_fee(int amount) {\n    int fee = 2;\n    printf("%d %d\\n", amount, fee);\n}\n\nint main(void) {\n    int balance = 240;\n    if (balance > 100) {\n        int amount = 50;\n        show_fee(amount);\n    }\n    printf("%d\\n", balance);\n    return 0;\n}';
export type Reach = "reach" | "away" | "none";
export const NAMES = [{ name: "limit", of: "global" }, { name: "balance", of: "main" }, { name: "amount", of: "the if block in main" }, { name: "amount", of: "show_fee" }, { name: "fee", of: "show_fee" }] as const;
/** For the moment right after a line has run: the state of every place in NAMES. */
const MOMENTS: Record<number, readonly Reach[]> = {
  4: ["reach", "away", "away", "reach", "reach"], 5: ["reach", "away", "away", "reach", "reach"],
  9: ["reach", "reach", "none", "none", "none"], 10: ["reach", "reach", "none", "none", "none"],
  11: ["reach", "reach", "reach", "none", "none"], 12: ["reach", "reach", "reach", "none", "none"],
  14: ["reach", "reach", "none", "none", "none"],
};
export const moment = (line: number): readonly Reach[] | undefined => MOMENTS[line];
const REACH_WORDS = { reach: "in reach", away: "exists, but out of reach", none: "does not exist" } as const;
const ROOM_GOALS = [["two", "Find a moment when there are two places called amount."], ["away", "Find a moment when balance exists, but its name is not known."], ["gone", "Find a moment after the call, when fee no longer exists."], ["block", "Find the moment when the amount of main is gone, but balance is still there."]] as const;
export function ReachLab() {
  const [line, setLine] = useState<number>();
  const [won, setWon] = useState(new Set<string>());
  const m = line ? moment(line) : undefined;
  const pick = (l: number) => {
    setLine(l);
    const goal = { 4: ["two", "away"], 5: ["two", "away"], 12: ["gone"], 14: ["gone", "block"] }[l];
    if (goal) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Who can see what?">
      <div className="head"><span>Who can see what?</span>{count(won, ROOM_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a line. You see the moment right after this line has run. First guess: which places exist, and which names may be used there?</p>
        <CodeView code={ROOMS} active={line} onLine={pick} label="Program. Choose a line." />
        <p className="lab-says" aria-live="polite">{!line ? "No line is chosen yet." : !m ? `Line ${line} only shows where something begins or ends, or it stands outside all functions. Choose a line that does something in a function.`
          : `After line ${line}: ${m.filter((x) => x === "reach").length} names are in reach. ${m.includes("away") ? "main is waiting. Its places still exist, but show_fee does not know their names." : m[2] === "none" && line === 14 ? "The block of the if is over, so its amount is gone." : "show_fee is not running, so its places do not exist."}`}</p>
        <ul className="reach">{NAMES.map((v, i) => <li key={i} className={m?.[i] ?? "none"}><span className="mono">{v.name}</span><span>{v.of}</span><b>{m ? REACH_WORDS[m[i]] : "?"}</b></li>)}</ul>
        <Goals items={ROOM_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Pass by value: every call fills its own places with copies ---------- */
export interface Desk { left: number; right: number; inside: null | "swap" | "larger"; a: number; b: number; spare: number | null }
export const DESK: Desk = { left: 10, right: 99, inside: null, a: 0, b: 0, spare: null };
export const DESK_MOVES = {
  out: ["swap(left, right);", "left = larger(left, right);"],
  swap: ["int spare = a;", "a = b;", "b = spare;", "}"],
  larger: ["return a;", "return b;"],
} as const;
export type DeskMove = (typeof DESK_MOVES)[keyof typeof DESK_MOVES][number];
export function atDesk(d: Desk, m: DeskMove): Desk {
  switch (m) {
    case "swap(left, right);": return { ...d, inside: "swap", a: d.left, b: d.right, spare: null };
    case "left = larger(left, right);": return { ...d, inside: "larger", a: d.left, b: d.right, spare: null };
    case "int spare = a;": return { ...d, spare: d.a };
    case "a = b;": return { ...d, a: d.b };
    case "b = spare;": return d.spare === null ? d : { ...d, b: d.spare };
    case "}": return { ...d, inside: null };
    case "return a;": return { ...d, inside: null, left: d.a };
    case "return b;": return { ...d, inside: null, left: d.b };
  }
}
const DESK_GOALS = [["inside", "Exchange the two numbers in a and b."], ["back", "Then leave swap, and look at left and right."], ["return", "Change left, although no function can reach it."]] as const;
export function CopyLab() {
  const [d, setD] = useState(DESK);
  const [say, setSay] = useState("left and right belong to main. Call a function, and watch what it gets.");
  const [won, setWon] = useState(new Set<string>());
  const go = (m: DeskMove) => {
    const n = atDesk(d, m);
    setD(n);
    const swapped = d.left !== d.right && n.a === n.right && n.b === n.left;
    setSay(!d.inside ? `The values ${d.left} and ${d.right} are copied into new places, a and b. main waits.`
      : m === "}" ? `swap is finished, and a, b and spare are gone. left still holds ${n.left}, and right still holds ${n.right}.${d.a === d.right && d.b === d.left && d.left !== d.right ? " The exchange was real, but only in the copies." : ""}`
      : m.startsWith("return") ? `The value ${n.left} goes back, and main itself stores it in left.${n.left === d.left ? " It was the same number before." : " That is the way to change it."}`
      : m === "b = spare;" && d.spare === null ? "spare does not exist yet. Create it first."
      : swapped ? "Now a and b are exchanged. And left and right?"
      : "Only a place inside the function has changed. Look at left and right.");
    const goal = [n.inside === "swap" && swapped && "inside", m === "}" && d.a === d.right && d.b === d.left && d.left !== d.right && "back", m.startsWith("return") && n.left !== d.left && "return"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const moves: readonly DeskMove[] = DESK_MOVES[d.inside ?? "out"];
  return (
    <section className="box turn lab" aria-label="A desk with copies">
      <div className="head"><span>A desk with copies</span>{count(won, DESK_GOALS)}</div>
      <div className="pad">
        <div className={`frame-card${d.inside ? " waits" : ""}`}><p><b>main</b>{d.inside ? " is waiting" : " is running"}</p><div className="two-places"><div><span className="mono">left</span><Flap text={String(d.left)} /></div><div><span className="mono">right</span><Flap text={String(d.right)} /></div></div></div>
        <div className={`frame-card${d.inside ? "" : " empty"}`}><p><b>{d.inside ?? "No function is running"}</b>{d.inside && " is running"}</p>{d.inside ? <div className="two-places three"><div><span className="mono">a</span><Flap text={String(d.a)} /></div><div><span className="mono">b</span><Flap text={String(d.b)} /></div>{d.inside === "swap" && <div><span className="mono">spare</span><Flap text={d.spare === null ? " " : String(d.spare)} /></div>}</div> : <p className="muted">Its places will be created when you call one.</p>}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="moves" role="group" aria-label="What runs next?">{moves.map((m) => <button key={m} type="button" className="btn mono" disabled={m === "int spare = a;" && d.spare !== null} onClick={() => go(m)}>{m === "}" ? "} (leave swap)" : m}</button>)}</div>
        <button type="button" className="btn quiet" onClick={() => { setD(DESK); setSay("left holds 10 and right holds 99 again."); }}>Start over</button>
        <Goals items={DESK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Recursion: a tower of calls that grows and shrinks ---------- */
export interface TowerSetting { n: number; before: boolean; after: boolean; base: boolean }
export interface TowerState { frames: { n: number; waits: boolean }[]; out: string; say: string; full?: boolean }
export const ROOM = 8;
/** Every state of the tower, from the first call to the end. Without a base case it stops when the room is used up. */
export function tower({ n, before, after, base }: TowerSetting) {
  const all: TowerState[] = [{ frames: [], out: "", say: `main is about to call show(${n}).` }];
  const frames: { n: number; waits: boolean }[] = [];
  let out = "", full = false;
  const note = (say: string) => all.push({ frames: frames.map((f) => ({ ...f })), out, say, full });
  const show = (k: number) => {
    frames.push({ n: k, waits: false });
    note(`show(${k}) begins. It gets its own n, with ${k} in it.`);
    if (base && k < 1) { note(`${k} < 1 is true, so this call returns at once. It does not call anybody.`); frames.pop(); return; }
    if (before) { out += `${k} `; note(`On the way down, show(${k}) prints its n.`); }
    if (frames.length === ROOM) { full = true; note(`show(${k}) wants to call show(${k - 1}), but there is no room left. Here only ${ROOM} calls fit. On a real computer there are many more, but never endlessly many.`); return; }
    frames.at(-1)!.waits = true;
    show(k - 1);
    if (full) return;
    frames.at(-1)!.waits = false;
    if (after) { out += `${k} `; note(`show(${k - 1}) is finished, so show(${k}) goes on where it waited. On the way back, it prints its n.`); }
    else note(`show(${k - 1}) is finished, so show(${k}) goes on where it waited. Nothing is left to do.`);
    frames.pop();
  };
  show(n);
  if (!full) note("The last call is finished, and the program is back in main.");
  return all;
}
export const towerCode = ({ n, before, after, base }: TowerSetting) => [
  "void show(int n) {", ...(base ? ["    if (n < 1) {", "        return;", "    }"] : []), ...(before ? ['    printf("%d ", n);'] : []), "    show(n - 1);", ...(after ? ['    printf("%d ", n);'] : []), "}", "", "int main(void) {", `    show(${n});`, "    return 0;", "}",
].join("\n");
const TOWER_GOALS = [["down", "Print 3 2 1."], ["up", "Print 1 2 3, without changing the step n - 1."], ["both", "Print 2 1 1 2."], ["six", "Build a tower of six calls."], ["full", "Use up all the room."]] as const;
export function TowerLab() {
  const [s, setS] = useState<TowerSetting>({ n: 3, before: true, after: false, base: true });
  const [at, setAt] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const all = tower(s), now = all[at], over = at === all.length - 1;
  const change = (part: Partial<TowerSetting>) => { setS({ ...s, ...part }); setAt(0); };
  const go = (to: number) => {
    setAt(to);
    const seen = all.slice(0, to + 1), done = to === all.length - 1, out = all[to].out.trim();
    const goal = [done && out === "3 2 1" && "down", done && out === "1 2 3" && "up", done && out === "2 1 1 2" && "both", s.base && seen.some((x) => x.frames.length === 6) && "six", all[to].full && "full"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="A tower of calls">
      <div className="head"><span>A tower of calls</span>{count(won, TOWER_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>First call <select value={s.n} onChange={(e) => change({ n: Number(e.target.value) })}>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>show({n})</option>)}</select></label>
          <label>The printf stands <select value={s.before ? (s.after ? "both" : "before") : "after"} onChange={(e) => change({ before: e.target.value !== "after", after: e.target.value !== "before" })}><option value="before">above the call</option><option value="after">below the call</option><option value="both">above and below</option></select></label>
        </div>
        <div className="row" style={{ margin: "0.9rem 0" }}><button type="button" className="btn" onClick={() => change({ base: !s.base })}>{s.base ? "Remove the if" : "Put the if back"}</button></div>
        <CodeView code={towerCode(s)} numbers={false} label="Your program" />
        <ol className="tower" aria-label="Calls that are not finished"><li className={now.frames.length ? "waits" : "runs"}><span className="mono">main</span><b>{now.frames.length ? "waits" : "is running"}</b></li>{now.frames.map((f, i) => <li key={i} className={f.waits ? "waits" : "runs"}><span className="mono">show</span><span className="mono">n <Flap text={String(f.n)} /></span><b>{f.waits ? "waits" : "is running"}</b></li>)}</ol>
        <pre tabIndex={0} className="out" role="group" aria-label="Screen">{now.out || " "}</pre>
        <p className="lab-says" aria-live="polite">{now.say}</p>
        <div className="row"><button type="button" className="btn main" disabled={over} onClick={() => go(at + 1)}>One step</button><button type="button" className="btn" disabled={over} onClick={() => go(all.length - 1)}>To the end</button><button type="button" className="btn" disabled={!at} onClick={() => setAt(0)}>Start again</button></div>
        <Goals items={TOWER_GOALS} won={won} />
      </div>
    </section>
  );
}
