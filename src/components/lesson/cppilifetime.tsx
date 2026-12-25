"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Intermediate module "Lifetime and ownership". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };

/* ---------- lifetime ---------- */
export const PLACES2 = { main: "in main", block: "in a block of its own", function: "in a function called by main", temporary: "as a temporary without a name" } as const;
export type Place2 = keyof typeof PLACES2;
export interface Shape { place: Place2; threeFirst: boolean }
const CABIN_TYPE = ["#include <iostream>", "", "struct Cabin {", "    int number_ = 0;", "    explicit Cabin(int number) : number_(number) {", '        std::cout << "Cabin " << number_ << ": hello\\n";', "    }",
  "    ~Cabin() {", '        std::cout << "Cabin " << number_ << ": goodbye\\n";', "    }", "};", ""];
const CHECKED = '    std::cout << "Checked " << two.number_ << "\\n";';
export function shapeProgram({ place, threeFirst }: Shape) {
  const two = { main: ["    Cabin two(2);", CHECKED], block: ["    {", "        Cabin two(2);", "    " + CHECKED, "    }"], function: ["    check();"],
    temporary: ["    int n = Cabin(2).number_;", '    std::cout << "Checked " << n << "\\n";'] }[place];
  const three = ["    Cabin three(3);"];
  return [...CABIN_TYPE, ...(place === "function" ? ["void check() {", "    Cabin two(2);", CHECKED, "}", ""] : []),
    "int main() {", "    Cabin one(1);", ...(threeFirst ? [...three, ...two] : [...two, ...three]), '    std::cout << "End of main\\n";', "    return 0;", "}"].join("\n");
}
/** What the program prints: made in order, destroyed at the end of their block, the last one first. */
export function shapeRun({ place, threeFirst }: Shape): string[] {
  const out: string[] = [], alive: number[] = [];
  const make = (n: number) => { out.push(`Cabin ${n}: hello`); alive.push(n); };
  const end = (n: number) => { out.push(`Cabin ${n}: goodbye`); alive.splice(alive.lastIndexOf(n), 1); };
  const two = () => { make(2); if (place === "temporary") end(2); out.push("Checked 2"); if (place === "block" || place === "function") end(2); };
  make(1);
  if (threeFirst) { make(3); two(); } else { two(); make(3); }
  out.push("End of main");
  while (alive.length) end(alive[alive.length - 1]);
  return out;
}
const LIFE_GOALS = [["inside", "Make cabin 2 say goodbye before End of main."], ["one-line", "Make cabin 2 say goodbye before it is checked."], ["after", "Make cabin 2 say goodbye after End of main."], ["three", "Predict the first goodbye right three times."]] as const;
export function LifetimeLabCpp() {
  const [s, setS] = useState<Shape>({ place: "main", threeFirst: false });
  const [guess, setGuess] = useState(1);
  const [shown, setShown] = useState<{ out: string[]; right: boolean } | null>(null);
  const [rights, setRights] = useState(0);
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Shape>) => { setS({ ...s, ...part }); setShown(null); };
  const runIt = () => {
    const out = shapeRun(s), first = Number(out.find((l) => l.endsWith("goodbye"))!.split(" ")[1]), right = first === guess;
    setShown({ out, right });
    const at = out.indexOf("Cabin 2: goodbye"), end = out.indexOf("End of main");
    add(setWon, at < end ? "inside" : "after");
    if (at < out.indexOf("Checked 2")) add(setWon, "one-line");
    if (right) { const n = rights + 1; setRights(n); if (n >= 3) add(setWon, "three"); }
  };
  return (
    <section className="box turn lab wide" aria-label="Who says goodbye when?">
      <div className="head"><span>Who says goodbye when?</span>{count(won, LIFE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose where cabin 2 is made. Then guess which cabin says goodbye first, and run the program.</p>
        <div className="settings">
          <label>Cabin 2 is made <select value={s.place} onChange={(e) => change({ place: e.target.value as Place2 })}>{(Object.keys(PLACES2) as Place2[]).map((p) => <option key={p} value={p}>{PLACES2[p]}</option>)}</select></label>
          <label>Cabin 3 is made <select value={s.threeFirst ? "before" : "after"} onChange={(e) => change({ threeFirst: e.target.value === "before" })}><option value="before">before cabin 2</option><option value="after">after cabin 2</option></select></label>
        </div>
        <div className="cif-gap"><CodeView code={shapeProgram(s)} language="cpp" label="Your program" /></div>
        <div className="row cif-gap" role="group" aria-label="Your guess">
          <span>The first goodbye comes from</span>
          {[1, 2, 3].map((n) => <button key={n} type="button" className="btn" aria-pressed={guess === n} onClick={() => { setGuess(n); setShown(null); }}>Cabin {n}</button>)}
          <button type="button" className="btn" onClick={runIt}>Run</button>
        </div>
        <pre className="out cif-gap" role="group" aria-label="On the screen">{shown ? shown.out.join("\n") : ""}</pre>
        <p className="lab-says" aria-live="polite">{!shown ? "Read the program from top to bottom. Where does the block of each cabin end?"
          : `${shown.right ? "Right." : "Not this time."} ${s.place === "temporary" ? "A cabin without a name ends at the ; of its statement, so it is gone before the next line." : s.place === "main" ? "All three cabins live in main, so they say goodbye after End of main, the last one made first." : "Cabin 2 ends at the } of its block, long before main does. The others go at the end of main, the last one made first."}`}</p>
        <Goals items={LIFE_GOALS} won={won} />
      </div>
    </section>
  );
}
/* end of lifetime */

/* ---------- raii ---------- */
export const STYLES = { hand: "lock and unlock by hand", guard: "a guard with a name", noname: "a guard without a name" } as const;
export type Style = keyof typeof STYLES;
export interface Send { style: Style; wind: 20 | 60; doors: boolean }
const PANEL = ["#include <iostream>", "", "struct Panel {", "    bool locked_ = false;", '    void lock() { locked_ = true; std::cout << "Panel locked\\n"; }', '    void unlock() { locked_ = false; std::cout << "Panel unlocked\\n"; }', "};", ""];
const GUARD = ["class PanelLock {", "public:", "    explicit PanelLock(Panel& p) : panel_(p) { panel_.lock(); }", "    ~PanelLock() { panel_.unlock(); }", "    PanelLock(const PanelLock&) = delete;", "    PanelLock& operator=(const PanelLock&) = delete;", "", "private:", "    Panel& panel_;", "};", ""];
export const sendProgram = ({ style, wind, doors }: Send) => [...PANEL, ...(style === "hand" ? [] : GUARD),
  "void send_cabin(Panel& panel, int wind, bool doors_closed) {", { hand: "    panel.lock();", guard: "    PanelLock lock(panel);", noname: "    PanelLock{panel};" }[style],
  "    if (wind > 50) {", '        std::cout << "Too windy\\n";', "        return;", "    }", "    if (!doors_closed) {", '        std::cout << "Doors open\\n";', "        return;", "    }", '    std::cout << "Cabin sent\\n";', ...(style === "hand" ? ["    panel.unlock();"] : []), "}", "",
  "int main() {", "    Panel panel;", `    send_cabin(panel, ${wind}, ${doors});`, '    std::cout << "Locked after: " << (panel.locked_ ? "yes" : "no") << "\\n";', "    return 0;", "}"].join("\n");
export function sendRun({ style, wind, doors }: Send): string[] {
  const why = wind > 50 ? "Too windy" : !doors ? "Doors open" : "Cabin sent";
  if (style === "noname") return ["Panel locked", "Panel unlocked", why, "Locked after: no"];
  if (style === "guard") return ["Panel locked", why, "Panel unlocked", "Locked after: no"];
  return why === "Cabin sent" ? ["Panel locked", why, "Panel unlocked", "Locked after: no"] : ["Panel locked", why, "Locked after: yes"];
}
const GUARD_GOALS = [["stuck", "Leave the panel locked by accident."], ["lucky", "Find the one way out on which unlocking by hand works."], ["safe", "Unlock the panel on all three ways out with the same code."], ["early", "Make the panel unlock before the work is done."]] as const;
export function GuardLabCpp() {
  const [s, setS] = useState<Send>({ style: "hand", wind: 60, doors: true });
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Send>) => {
    const n = { ...s, ...part }, out = sendRun(n), stuck = out.includes("Locked after: yes");
    setS(n);
    if (n.style === "hand") add(setWon, stuck ? "stuck" : "lucky");
    if (n.style === "noname") add(setWon, "early");
    if (n.style === "guard") {
      const ways = new Set(seen).add(out[1]);
      setSeen(ways);
      if (ways.size === 3) add(setWon, "safe");
    }
  };
  const out = sendRun(s), stuck = out.includes("Locked after: yes");
  return (
    <section className="box turn lab wide" aria-label="Three ways out">
      <div className="head"><span>Three ways out</span>{count(won, GUARD_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose how the function takes the lock, and what the day is like. Before you look at the screen, say: is the panel locked afterwards?</p>
        <div className="settings">
          <label>The function uses <select value={s.style} onChange={(e) => change({ style: e.target.value as Style })}>{(Object.keys(STYLES) as Style[]).map((k) => <option key={k} value={k}>{STYLES[k]}</option>)}</select></label>
          <label>Wind <select value={s.wind} onChange={(e) => change({ wind: Number(e.target.value) as 20 | 60 })}><option value={20}>20 km/h</option><option value={60}>60 km/h</option></select></label>
        </div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={s.doors} onClick={() => change({ doors: !s.doors })}>Doors: {s.doors ? "closed" : "open"}</button></div>
        <div className="cif-gap"><CodeView code={sendProgram(s)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>Way out</span><Flap text={out.find((l) => l === "Too windy" || l === "Doors open" || l === "Cabin sent")!} /></div><div><span>Panel afterwards</span><Flap text={stuck ? "locked" : "free"} /></div></div>
        <pre className="out cif-gap" role="group" aria-label="On the screen">{out.join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{s.style === "noname" ? "The guard has no name, so it ends at the ; of its own line. The panel is free again before the checks even begin."
          : s.style === "guard" ? "The guard ends at whichever return the function takes, and its destructor unlocks. Try the other two ways out."
          : stuck ? "The function took an early return, and the line with unlock was never reached." : "This is the only way out that reaches the unlock at the end. Now try a windy day."}</p>
        <Goals items={GUARD_GOALS} won={won} />
      </div>
    </section>
  );
}
/* end of raii */

/* ---------- heap-and-new ---------- */
export const HEAP_LINES = {
  copy: "q = p;", useP: 'std::cout << p->number_ << "\\n";', useQ: 'std::cout << q->number_ << "\\n";',
  deleteP: "delete p;", deleteQ: "delete q;", nullP: "p = nullptr;",
} as const;
export type HeapLine = keyof typeof HEAP_LINES;
export const heapProgram = (lines: HeapLine[]) => ["#include <iostream>", "", "struct Cabin {", "    int number_ = 0;", "    explicit Cabin(int number) : number_(number) {}",
  '    ~Cabin() { std::cout << "goodbye\\n"; }', "};", "", "int main() {", "    Cabin* p = new Cabin(4);", "    Cabin* q = nullptr;",
  ...lines.map((l) => `    ${HEAP_LINES[l]}`), "    return 0;", "}"].join("\n");
export type HeapEnd = "ok" | "leak" | "lost" | "after-free" | "double-free" | "null";
/** Carries out the lines as the real program does. `out` is the screen, `stop` the line (from 0) where the memory check stopped it. */
export function heapRun(lines: HeapLine[]): { out: string; end: HeapEnd; stop: number | null } {
  let alive = true, p = true, q = false;
  const out: string[] = [];
  for (const [i, l] of lines.entries()) {
    const holds = l === "useP" || l === "deleteP" ? p : q;
    if (l === "copy") q = p;
    else if (l === "nullP") p = false;
    else if (!holds) { if (l === "useP" || l === "useQ") return { out: out.join("\n"), end: "null", stop: i }; }
    else if (!alive) { if (l === "deleteP" || l === "deleteQ") out.push("goodbye"); return { out: out.join("\n"), end: l === "deleteP" || l === "deleteQ" ? "double-free" : "after-free", stop: i }; }
    else if (l === "useP" || l === "useQ") out.push("4");
    else { out.push("goodbye"); alive = false; }
  }
  return { out: out.join("\n"), end: !alive ? "ok" : p || q ? "leak" : "lost", stop: null };
}
const HEAP_SAY: Record<HeapEnd, string> = {
  ok: "The cabin was given back exactly once, and nobody used it afterwards. It worked. Now look at how many lines you had to get right for one object.",
  leak: "The program ended, and the cabin never said goodbye. Nobody called delete. The memory check is silent about this: a leak is not reported here, so the missing goodbye is your only sign.",
  lost: "No pointer holds the address any more. Now nobody can give the cabin back, even if they wanted to. It is lost until the program ends, and the memory check says nothing.",
  "after-free": "The memory check stopped the program: this pointer still holds the old address, but the cabin there was already given back. In a program without the check, anything could happen.",
  "double-free": "The memory check stopped the program: the same cabin was given back twice. The destructor even ran a second time, on a cabin that was already gone. Then the check saw the second delete.",
  null: "This pointer holds nullptr, so there is no cabin behind it. The program was stopped, because -> needs an object.",
};
const HEAP_GOALS = [["ok", "Use the cabin and give it back exactly once."], ["leak", "End the program while the cabin is still on the heap."], ["lost", "Lose the last address of the cabin."], ["after-free", "Use the cabin after it was given back."], ["double-free", "Give the same cabin back twice."]] as const;
export function HeapLabCpp() {
  const [lines, setLines] = useState<HeapLine[]>([]);
  const [won, setWon] = useState<Won>(new Set());
  const r = heapRun(lines);
  const push = (l: HeapLine) => { if (r.stop !== null || lines.length >= 8) return; const n = [...lines, l], e = heapRun(n); setLines(n); if (e.stop !== null && e.end !== "null") add(setWon, e.end); };
  const finish = r.stop === null ? (lines.length ? HEAP_SAY[r.end] : "One cabin lies on the heap, and p holds its address. Add lines, one at a time. Before each one, say what will happen.") : HEAP_SAY[r.end];
  const endIt = () => add(setWon, r.stop !== null || !lines.length || (r.end === "ok" && !r.out.includes("4")) ? null : r.end);
  return (
    <section className="box turn lab wide" aria-label="One cabin on the heap">
      <div className="head"><span>One cabin on the heap</span>{count(won, HEAP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Build main line by line. The goal list asks for good and for bad programs: every danger of new and delete is one goal.</p>
        <div className="row" role="group" aria-label="Add a line">{(Object.keys(HEAP_LINES) as HeapLine[]).map((l) => <button key={l} type="button" className="btn mono" disabled={r.stop !== null || lines.length >= 8} onClick={() => push(l)}>{HEAP_LINES[l]}</button>)}</div>
        <div className="row cif-gap"><button type="button" className="btn" onClick={endIt} disabled={r.stop !== null || !lines.length}>Run to the end of main</button><button type="button" className="btn" onClick={() => setLines([])}>Start again</button></div>
        <div className="cif-gap"><CodeView code={heapProgram(lines)} language="cpp" label="Your program" active={r.stop === null ? undefined : 12 + r.stop} /></div>
        <div className="two-places cif-gap"><div><span>The cabin</span><Flap text={r.stop !== null ? "stopped" : r.end === "ok" ? "given back" : "on the heap"} /></div><div><span>p and q</span><Flap text={`${heapHolds(lines, "p")} / ${heapHolds(lines, "q")}`} /></div></div>
        <pre className="out cif-gap" role="group" aria-label="On the screen">{r.out}</pre>
        <p className="lab-says" aria-live="polite">{finish}</p>
        <Goals items={HEAP_GOALS} won={won} />
      </div>
    </section>
  );
}
const heapHolds = (lines: HeapLine[], who: "p" | "q") => {
  let p = true, q = false;
  for (const l of lines) { if (l === "copy") q = p; if (l === "nullP") p = false; }
  return (who === "p" ? p : q) ? "address" : "nullptr";
};
/* end of heap-and-new */

/* ---------- unique-ptr ---------- */
export const OWNER_LINES = {
  move: "b = std::move(a);", make: "a = std::make_unique<Cabin>(N);", resetA: "a.reset();", resetB: "b.reset();",
  useA: 'std::cout << a->number_ << "\\n";', useB: 'std::cout << b->number_ << "\\n";', copy: "std::unique_ptr<Cabin> c = a;",
} as const;
export type OwnerLine = keyof typeof OWNER_LINES;
/** The text of each line, with the number that a new cabin gets. The first cabin is 4, then 5, 6 and so on. */
export const ownerTexts = (lines: OwnerLine[]) => { let n = 4; return lines.map((l) => (l === "make" ? OWNER_LINES.make.replace("N", String(++n)) : OWNER_LINES[l])); };
export const ownerProgram = (lines: OwnerLine[]) => ["#include <iostream>", "#include <memory>", "", "struct Cabin {", "    int number_ = 0;", "    explicit Cabin(int number) : number_(number) {}",
  '    ~Cabin() { std::cout << "Cabin " << number_ << ": goodbye\\n"; }', "};", "", "int main() {", "    auto a = std::make_unique<Cabin>(4);", "    std::unique_ptr<Cabin> b;",
  ...ownerTexts(lines).map((t) => `    ${t}`), "    return 0;", "}"].join("\n");
export interface Owners { a: number | null; b: number | null; out: string[]; stop: number | null; refused: boolean }
/** Carries out the lines as the real program does. A copy is refused by the compiler, so nothing runs. */
export function ownerRun(lines: OwnerLine[]): Owners {
  if (lines.includes("copy")) return { a: 4, b: null, out: [], stop: lines.indexOf("copy"), refused: true };
  let a: number | null = 4, b: number | null = null, n = 4;
  const out: string[] = [], bye = (x: number | null) => { if (x !== null) out.push(`Cabin ${x}: goodbye`); };
  for (const [i, l] of lines.entries()) {
    if (l === "move") { const old = b; b = a; a = null; bye(old); }
    else if (l === "make") { const old = a; a = ++n; bye(old); }
    else if (l === "resetA") { bye(a); a = null; }
    else if (l === "resetB") { bye(b); b = null; }
    else { const x = l === "useA" ? a : b; if (x === null) return { a, b, out, stop: i, refused: false }; out.push(String(x)); }
  }
  bye(b); bye(a);
  return { a, b, out, stop: null, refused: false };
}
const OWNER_GOALS = [["hand", "Hand cabin 4 over to b, and use it through b."], ["replace", "Let b take a new cabin, so that its old one says goodbye at once."], ["empty", "Use a after it has handed its cabin over."], ["copy", "Try to make a second owner of the same cabin."], ["end", "Reach the end of main with two cabins, and watch the order of the goodbyes."]] as const;
export function OwnerLabCpp() {
  const [lines, setLines] = useState<OwnerLine[]>([]);
  const [won, setWon] = useState<Won>(new Set());
  const r = ownerRun(lines), over = r.stop !== null;
  const push = (l: OwnerLine) => {
    if (over || lines.length >= 8) return;
    const n = [...lines, l], e = ownerRun(n), before = ownerRun(lines);
    setLines(n);
    if (e.refused) return add(setWon, "copy");
    if (e.stop !== null) return add(setWon, "empty");
    if (l === "useB" && before.b === 4) add(setWon, "hand");
    if (l === "move" && before.b !== null && before.a !== null) add(setWon, "replace");
    if (e.a !== null && e.b !== null) add(setWon, "end");
  };
  const text = (x: number | null) => (x === null ? "empty" : `cabin ${x}`);
  const say = r.refused ? "The compiler refuses the copy: use of deleted function. A unique_ptr is the only owner of its cabin, so it cannot be copied. Nothing runs."
    : over ? "The program was stopped. This unique_ptr is empty: it handed its cabin over, so -> has no object to go to."
    : !lines.length ? "a owns cabin 4, and b is empty. Add lines, and before each one say who owns which cabin afterwards."
    : r.a !== null && r.b !== null ? "At the closing brace, b is destroyed first, because it was made last. Each owner takes its cabin with it." : "Every cabin says goodbye exactly once: when its owner gives it up, or at the end of main. Nobody wrote delete.";
  return (
    <section className="box turn lab wide" aria-label="Who owns the cabin?">
      <div className="head"><span>Who owns the cabin?</span>{count(won, OWNER_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Two owners, a and b. Add lines to main and watch who owns which cabin, and when a cabin says goodbye.</p>
        <div className="row" role="group" aria-label="Add a line">{(Object.keys(OWNER_LINES) as OwnerLine[]).map((l) => <button key={l} type="button" className="btn mono" disabled={over || lines.length >= 8} onClick={() => push(l)}>{l === "make" ? ownerTexts([...lines, "make"]).at(-1) : OWNER_LINES[l]}</button>)}</div>
        <div className="row cif-gap"><button type="button" className="btn" onClick={() => setLines([])}>Start again</button></div>
        <div className="cif-gap"><CodeView code={ownerProgram(lines)} language="cpp" label="Your program" active={over ? 13 + r.stop! : undefined} /></div>
        <div className="two-places cif-gap"><div><span>a</span><Flap text={r.refused ? "no program" : text(r.a)} /></div><div><span>b</span><Flap text={r.refused ? "no program" : text(r.b)} /></div></div>
        <pre className="out cif-gap" role="group" aria-label="On the screen">{r.out.join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={OWNER_GOALS} won={won} />
      </div>
    </section>
  );
}
/* end of unique-ptr */

/* ---------- shared-ptr ---------- */
export type SharedStep = "make" | "b = a" | "c = b" | "a.reset" | "b.reset" | "c.reset";
export const SHARED_STEPS: SharedStep[] = ["make", "b = a", "c = b", "a.reset", "b.reset", "c.reset"];
type Holder = "a" | "b" | "c";
export interface SharedState { hold: Record<Holder, number | null>; owners: Record<number, number>; made: number; screen: string[]; goneEarly: Holder[] }
export const SHARED_START: SharedState = { hold: { a: null, b: null, c: null }, owners: {}, made: 0, screen: [], goneEarly: [] };
/** The line of C++ for one step. `n` is the number of the forecast that make creates. */
export const sharedLine = (s: SharedStep, n: number) => (s === "make" ? `a = std::make_shared<Forecast>(${n});` : s.endsWith(".reset") ? `${s}();` : `${s};`);
/** Carries out one step, as the shared_ptr in the library does it: first the new owner counts, then the old one lets go. */
export function sharedStep(st: SharedState, s: SharedStep, end = false): SharedState {
  const hold = { ...st.hold }, owners = { ...st.owners }, screen = [...st.screen], goneEarly = [...st.goneEarly];
  let made = st.made;
  const take = (to: Holder, id: number | null) => {
    if (hold[to] === id) return;
    if (id !== null) owners[id] += 1;
    const old = hold[to];
    hold[to] = id;
    if (old !== null && --owners[old] === 0) { screen.push(`Forecast ${old} gone`); if (!end) goneEarly.push(to); }
  };
  if (s === "make") { made += 1; owners[made] = 0; screen.push(`Forecast ${made} made`); take("a", made); }
  else if (s.endsWith(".reset")) take(s[0] as Holder, null);
  else take(s[0] as Holder, hold[s[4] as Holder]);
  return { hold, owners, made, screen, goneEarly };
}
export function sharedRun(steps: SharedStep[]) {
  let st = SHARED_START;
  for (const s of steps) st = sharedStep(st, s);
  const during = st.screen;
  let fin = st;
  for (const h of ["c", "b", "a"] as Holder[]) fin = sharedStep(fin, `${h}.reset` as SharedStep, true);
  return { state: st, during, end: fin.screen.slice(during.length) };
}
const FORECAST = ["class Forecast {", "public:", '    explicit Forecast(int n) : n_(n) { std::cout << "Forecast " << n_ << " made\\n"; }', '    ~Forecast() { std::cout << "Forecast " << n_ << " gone\\n"; }', "", "private:", "    int n_;", "};", ""];
/** The lines inside main, without the end. */
export function sharedBody(steps: SharedStep[]) {
  let n = 0;
  return ["std::shared_ptr<Forecast> a;", "std::shared_ptr<Forecast> b;", "std::shared_ptr<Forecast> c;", ...steps.map((s) => sharedLine(s, s === "make" ? ++n : n)), 'std::cout << "end of main\\n";'];
}
export const sharedProgram = (steps: SharedStep[]) => ["#include <iostream>", "#include <memory>", "", ...FORECAST, "int main() {", ...sharedBody(steps).map((l) => `    ${l}`), "    return 0;", "}"].join("\n");
const SHARED_GOALS = [["three", "Give one forecast three owners."], ["two", "Keep two forecasts alive at the same time."], ["early", "Let a forecast disappear while main still runs."], ["not-a", "Let b or c destroy a forecast that a made."], ["end", "End main while a forecast still lives, and see who destroys it."]] as const;
const sharedLabel = (s: SharedStep) => (s === "make" ? "a = std::make_shared<Forecast>(...);" : sharedLine(s, 0));
export function SharedLabCpp() {
  const [steps, setSteps] = useState<SharedStep[]>([]);
  const [ended, setEnded] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const r = sharedRun(steps), h = r.state.hold;
  const give = (s: SharedStep) => {
    if (steps.length >= 8 || ended) return;
    const n = [...steps, s], st = sharedRun(n).state, ids = Object.values(st.hold);
    setSteps(n);
    if (ids[0] !== null && ids.every((x) => x === ids[0])) add(setWon, "three");
    if (new Set(ids.filter((x) => x !== null)).size === 2) add(setWon, "two");
    if (st.goneEarly.length) add(setWon, "early");
    if (st.goneEarly.some((x) => x !== "a")) add(setWon, "not-a");
  };
  const finish = () => { setEnded(true); if (r.end.length) add(setWon, "end"); };
  const restart = () => { setSteps([]); setEnded(false); };
  const owners = (x: Holder) => (h[x] === null ? "empty" : `${h[x]}: ${r.state.owners[h[x]!]} owners`);
  const lastSay = !steps.length ? "Three empty shared_ptr. Nobody owns anything yet. Make a forecast in a."
    : ended ? (r.end.length ? `main has ended. c, b and a are destroyed, in this order. The last owner of each forecast destroys it, whoever that is.` : "main has ended, and there was nothing left to destroy: every forecast was already gone.")
    : steps.length >= 8 ? "That is enough steps for one program. End main, or start again."
    : r.during.length && r.during[r.during.length - 1].endsWith("gone") && sharedRun(steps.slice(0, -1)).during.length < r.during.length ? `The last owner let go, so the forecast was destroyed at once, in the middle of main.`
    : "Before the next step, say what each count will be, and whether a forecast will disappear.";
  return (
    <section className="box turn lab wide" aria-label="Who owns the forecast?">
      <div className="head"><span>Who owns the forecast?</span>{count(won, SHARED_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Three shared_ptr, a, b and c. Give the orders one at a time and watch the count of owners.</p>
        <div className="row" role="group" aria-label="Orders">{SHARED_STEPS.map((s) => <button key={s} type="button" className="btn mono" disabled={ended || steps.length >= 8} onClick={() => give(s)}>{sharedLabel(s)}</button>)}</div>
        <div className="row cif-gap"><button type="button" className="btn" disabled={ended} onClick={finish}>End main</button><button type="button" className="btn" onClick={restart}>Start again</button></div>
        <div className="two-places three cif-gap">{(["a", "b", "c"] as Holder[]).map((x) => <div key={x}><span>{x} holds forecast</span><Flap text={ended ? "destroyed" : owners(x)} /></div>)}</div>
        <div className="cif-gap"><CodeView code={sharedProgram(steps)} language="cpp" label="Your program" /></div>
        <pre className="out cif-gap" role="group" aria-label="On the screen">{[...r.during, ...(ended ? ["end of main", ...r.end] : [])].join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{lastSay}</p>
        <Goals items={SHARED_GOALS} won={won} />
      </div>
    </section>
  );
}
/* end of shared-ptr */

/* ---------- copy-and-move ---------- */
export const COPY_PARAMS = { value: "Log log", cref: "const Log& log", ref: "Log& log" } as const;
export type CopyParam = keyof typeof COPY_PARAMS;
export interface CopyChoice { param: CopyParam; move: boolean; dtor: boolean }
export const copyProgram = (c: CopyChoice) => ["#include <iostream>", "#include <utility>", "#include <vector>", "",
  "class Tracer {", "public:", "    Tracer() = default;", '    Tracer(const Tracer&) { std::cout << "Tracer copied\\n"; }', '    Tracer(Tracer&&) noexcept { std::cout << "Tracer moved\\n"; }', "};", "",
  "struct Log {", ...(c.dtor ? ["    ~Log() {}"] : []), "    std::vector<int> winds{40, 55, 60};", "    Tracer tracer;", "};", "",
  `void check(${COPY_PARAMS[c.param]}) {`, '    std::cout << "check sees " << log.winds.size() << " winds\\n";', "}", "",
  "int main() {", "    Log a;", `    check(${c.move ? "std::move(a)" : "a"});`, '    std::cout << "a has " << a.winds.size() << " winds\\n";', "    return 0;", "}"].join("\n");
/** What happens: null if the compiler refuses, else the lines on the screen. */
export function copyResult(c: CopyChoice): string[] | null {
  if (c.param === "ref" && c.move) return null;
  const moved = c.param === "value" && c.move && !c.dtor;
  return [...(c.param === "value" ? [moved ? "Tracer moved" : "Tracer copied"] : []), "check sees 3 winds", `a has ${moved ? 0 : 3} winds`];
}
const COPY_GOALS = [["copy", "Let check work on a copy."], ["move", "Move the log into check, so that a is left with 0 winds."], ["look", "Write std::move, and still nothing is moved."], ["dtor", "Write std::move, and get a copy."], ["refused", "Make the compiler refuse the call."]] as const;
function copySay(c: CopyChoice, r: string[] | null) {
  if (!r) return "std::move(a) says: you may take from a. A Log& wants to change a variable that stays, so it does not accept something that may be emptied. The compiler refuses.";
  if (c.param !== "value") return c.move ? "std::move moved nothing. It only allows a move, and a reference takes no new object: check looks at a itself. a keeps its 3 winds." : "A reference is a second name for a. No new object, nothing copied, nothing moved.";
  if (!c.move) return "check gets a new Log, made member by member from a: the vector is copied, the Tracer is copied. Two logs with 3 winds each.";
  return c.dtor ? "Look closely: std::move, and still a copy. A destructor of your own stops the compiler from writing the move constructor, so the copy constructor does the work. a keeps its winds." : "The compiler-written move constructor moves member by member. The vector hands its winds over, so a has 0 now. That is promised for the move constructor of std::vector.";
}
export function CopyLabCpp() {
  const [c, setC] = useState<CopyChoice>({ param: "value", move: false, dtor: false });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<CopyChoice>) => {
    const n = { ...c, ...part }, r = copyResult(n);
    setC(n);
    add(setWon, !r ? "refused" : r[0] === "Tracer moved" ? "move" : r[0] === "Tracer copied" ? (n.move ? "dtor" : "copy") : n.move ? "look" : null);
  };
  const r = copyResult(c);
  return (
    <section className="box turn lab wide" aria-label="Copy, move, or neither?">
      <div className="head"><span>Copy, move, or neither?</span>{count(won, COPY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The Tracer inside the log reports every copy and every move. Before each change, say which line it will print.</p>
        <div className="settings">
          <label>check takes <select className="mono" value={c.param} onChange={(e) => change({ param: e.target.value as CopyParam })}>{(Object.keys(COPY_PARAMS) as CopyParam[]).map((p) => <option key={p} value={p}>{COPY_PARAMS[p]}</option>)}</select></label>
          <label>main calls <select className="mono" value={c.move ? "move" : "a"} onChange={(e) => change({ move: e.target.value === "move" })}><option value="a">check(a)</option><option value="move">check(std::move(a))</option></select></label>
        </div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={c.dtor} onClick={() => change({ dtor: !c.dtor })}>A destructor of its own in Log: {c.dtor ? "on" : "off"}</button></div>
        <div className="cif-gap"><CodeView code={copyProgram(c)} language="cpp" label="Your program" /></div>
        <pre className="out cif-gap" role="group" aria-label="On the screen">{r ? r.join("\n") : "error: cannot bind non-const lvalue reference of type 'Log&' to an rvalue"}</pre>
        <p className="lab-says" aria-live="polite">{copySay(c, r)}</p>
        <Goals items={COPY_GOALS} won={won} />
      </div>
    </section>
  );
}
/* end of copy-and-move */
