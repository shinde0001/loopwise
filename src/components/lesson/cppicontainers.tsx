"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Intermediate module "Containers and algorithms". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };

/* ---------- Choosing a container: who can do the job, and at what cost? ---------- */
export const KINDS = ["std::vector<int>", "std::deque<int>", "std::list<int>", "std::array<int, 1000>"] as const;
export type Kind = (typeof KINDS)[number];
export const JOBS = {
  back: ["Add at the end", "    c.push_back(7);"],
  front: ["Add at the front", "    c.push_front(7);"],
  insert: ["Insert before the first", "    c.insert(c.begin(), 7);"],
  read: ["Read position 500", '    std::cout << c[500] << "\\n";'],
  erase: ["Remove the first", "    c.erase(c.begin());"],
} as const;
export type Job = keyof typeof JOBS;
export const jobProgram = (k: Kind, j: Job) => [
  "#include <array>", "#include <deque>", "#include <iostream>", "#include <list>", "#include <vector>", "",
  "int main() {", `    ${k} c${k.startsWith("std::array") ? "{}" : ""};`,
  k.startsWith("std::array") ? "    for (int i = 0; i < 1000; i++) {\n        c[i] = i;\n    }" : "    for (int i = 0; i < 1000; i++) {\n        c.push_back(i);\n    }",
  JOBS[j][1], '    std::cout << c.size() << " " << c.front() << "\\n";', "    return 0;", "}"].join("\n");
export interface JobResult { refused: string | null; out: string; moved: number }
/** What the compiler says, what the program prints, and how many elements have to move to another place. */
export function jobResult(k: Kind, j: Job): JobResult {
  const fixed = k.startsWith("std::array"), list = k === "std::list<int>", vector = k === "std::vector<int>";
  const no = (refused: string) => ({ refused, out: "", moved: 0 });
  if (fixed && j !== "read") return no("std::array has a size that is fixed when the program is compiled. It has no functions that add or remove elements.");
  if (vector && j === "front") return no("std::vector has no push_front. The library leaves it out on purpose, because every element would have to move.");
  if (list && j === "read") return no("std::list has no [ ]. Its elements are not in a row, so position 500 can only be reached by walking 500 steps.");
  const size = j === "back" || j === "front" || j === "insert" ? 1001 : j === "erase" ? 999 : 1000;
  const first = j === "front" || j === "insert" ? 7 : j === "erase" ? 1 : 0;
  return { refused: null, out: `${j === "read" ? "500\n" : ""}${size} ${first}`, moved: vector && (j === "insert" || j === "erase") ? (j === "insert" ? 1000 : 999) : 0 };
}
const JOB_SAY: Record<Kind, Partial<Record<Job, string>>> = {
  "std::vector<int>": { back: "The new element goes into the next free place. Now and then the vector is full and moves everything into a larger place, but on average adding at the end costs nearly nothing.", insert: "insert works, but all 1000 elements move one place to the right, to make room at the front.", read: "The elements stand in a row, so position 500 is found with one small calculation.", erase: "The first element is gone, and the 999 others move one place to the left. This is what froze Rafael's screen." },
  "std::deque<int>": { back: "A deque keeps its elements in blocks. A new element at either end goes into a block, and nothing moves.", front: "This is what a deque is for: fast at both ends.", insert: "At the front, insert is as cheap as push_front. In the middle, a deque would have to move elements too.", read: "Two small calculations: which block, then which place in it. Nearly as fast as a vector.", erase: "The first element is gone, and nobody moves. A queue of guests fits a deque well." },
  "std::list<int>": { back: "A list links each element to its neighbours. A new one is linked in, and nothing moves.", front: "Linking in at the front is as cheap as at the end.", insert: "Two links change. Cheap, once you are at the right place. Finding that place is the slow part.", erase: "Two links change. But every element lives in its own place in memory, which makes walking along a list slow." },
  "std::array<int, 1000>": { read: "Like a vector: a row, and one small calculation. The size 1000 is part of the type." },
};
const JOB_GOALS = [["calm", "Remove the first element without moving any other."], ["moves", "Make a container move 999 elements."], ["vector-no", "Find a job that std::vector refuses, but std::deque does."], ["no-index", "Ask a container for position 500 that cannot jump there."], ["fixed", "Try to change the size of a container whose size is fixed."]] as const;
export function ContainerLabCpp() {
  const [k, setK] = useState<Kind>("std::vector<int>");
  const [j, setJ] = useState<Job>("erase");
  const [won, setWon] = useState<Won>(new Set());
  const change = (nk: Kind, nj: Job) => {
    setK(nk); setJ(nj);
    const r = jobResult(nk, nj);
    if (r.refused) add(setWon, nk.startsWith("std::array") ? "fixed" : nj === "read" ? "no-index" : jobResult("std::deque<int>", nj).refused ? null : "vector-no");
    else add(setWon, r.moved === 999 ? "moves" : nj === "erase" ? "calm" : null);
  };
  const r = jobResult(k, j);
  return (
    <section className="box turn lab wide" aria-label="Which container for the job?">
      <div className="head"><span>Which container for the job?</span>{count(won, JOB_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each container holds the numbers 0 to 999. Choose a job, and say first: will the compiler accept it, and how many elements must move?</p>
        <div className="settings">
          <label>Container <select className="mono" value={k} onChange={(e) => change(e.target.value as Kind, j)}>{KINDS.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>Job <select value={j} onChange={(e) => change(k, e.target.value as Job)}>{(Object.keys(JOBS) as Job[]).map((x) => <option key={x} value={x}>{JOBS[x][0]}</option>)}</select></label>
        </div>
        <div className="cif-gap"><CodeView code={jobProgram(k, j)} language="cpp" label="Your program" /></div>
        <div className="two-places three cif-gap"><div><span>Compiler</span><Flap text={r.refused ? "refuses" : "is content"} /></div><div><span>On the screen</span><Flap text={r.refused ? "no program" : r.out.replace("\n", " / ")} /></div><div><span>Elements moved</span><Flap text={r.refused ? "-" : String(r.moved)} /></div></div>
        <p className="lab-says" aria-live="polite">{r.refused ?? JOB_SAY[k][j]}</p>
        <Goals items={JOB_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Iterators: a finger on one element ---------- */
export const WINDS = [40, 55, 62, 38] as const;
export const STEPS = { begin: "it = v.begin();", end: "it = v.end();", next: "++it;", back: "--it;", show: 'std::cout << *it << "\\n";', grow: "v.push_back(70);" } as const;
export type Step = keyof typeof STEPS;
export interface Walk { values: number[]; capacity: number; at: number; valid: boolean; out: string[]; stopped: "freed" | "outside" | null; unnoticed: boolean }
export const WALK_START: Walk = { values: [...WINDS], capacity: 4, at: 0, valid: true, out: [], stopped: null, unnoticed: false };
/** Whether the lab offers this step now: moving before begin() or after end() is not offered at all. */
export const canStep = (w: Walk, s: Step) => !w.stopped && (s === "next" ? w.at < w.values.length : s === "back" ? w.at > 0 : true);
/** One step of the program. The capacity grows as in g++ 11: 4, 8, 16. */
export function walk(w: Walk, s: Step): Walk {
  if (s === "begin" || s === "end") return { ...w, at: s === "begin" ? 0 : w.values.length, valid: true };
  if (s === "next" || s === "back") return { ...w, at: w.at + (s === "next" ? 1 : -1) };
  if (s === "grow") {
    const moved = w.values.length === w.capacity;
    return { ...w, values: [...w.values, 70], capacity: moved ? w.capacity * 2 : w.capacity, valid: w.valid && !moved };
  }
  if (!w.valid) return { ...w, stopped: "freed" };
  if (w.at >= w.values.length) return w.at >= w.capacity ? { ...w, stopped: "outside" } : { ...w, out: [...w.out, "?"], unnoticed: true };
  return { ...w, out: [...w.out, String(w.values[w.at])] };
}
export const walkProgram = (steps: Step[]) => ["#include <iostream>", "#include <vector>", "", "int main() {", `    std::vector<int> v = {${WINDS.join(", ")}};`, "    auto it = v.begin();",
  ...steps.map((s) => `    ${STEPS[s]}`), "    return 0;", "}"].join("\n");
const WALK_GOALS = [["last", "Print 38 by walking from the end."], ["moved", "Make the iterator invalid with push_back, then use it."], ["fresh", "Print 70, the new value, without any error."], ["end", "Look through end() and let the memory check stop the program."], ["quiet", "Look through end() where the memory check does not notice it."]] as const;
export function IteratorLabCpp() {
  const [steps, setSteps] = useState<Step[]>([]);
  const [won, setWon] = useState<Won>(new Set());
  const w = steps.reduce(walk, WALK_START);
  const give = (s: Step) => {
    const n = [...steps, s], before = steps.reduce(walk, WALK_START), after = walk(before, s);
    setSteps(n);
    if (s !== "show") return;
    const fromEnd = n.lastIndexOf("end") >= 0 && n.lastIndexOf("end") > n.lastIndexOf("begin");
    add(setWon, after.stopped === "freed" ? "moved" : after.stopped === "outside" ? "end" : after.unnoticed && !before.unnoticed ? "quiet" : after.out.at(-1) === "70" ? "fresh" : after.out.at(-1) === "38" && fromEnd ? "last" : null);
  };
  const say = w.stopped === "freed" ? "The memory check stops the program: heap-use-after-free. push_back needed more room, so the vector moved all its elements to a new place and gave the old one back. The iterator still points into the old place."
    : w.stopped === "outside" ? "The memory check stops the program: heap-buffer-overflow. end() marks the place after the last element. There is no element to read."
    : w.unnoticed ? "Undefined behaviour, and nobody noticed. The vector has room for more elements than it holds, so behind end() lies memory that belongs to it, with no element in it. The program printed some number. It means nothing."
    : !w.valid ? "The vector has moved. The iterator is invalid now, even though it looks the same. Only it = v.begin() or it = v.end() makes it useful again."
    : w.at === w.values.length ? "The iterator stands at end(): one place after the last element. It is a border, not an element."
    : steps.length ? `The iterator stands on position ${w.at}, the value ${w.values[w.at]}.` : "The iterator starts at begin(), on the first element. Move it, and print what it points to.";
  return (
    <section className="box turn lab wide" aria-label="Walk with an iterator">
      <div className="head"><span>Walk with an iterator</span>{count(won, WALK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Give the orders one at a time. Before each print, say what will appear.</p>
        <div className="cells" role="img" aria-label={`The vector holds ${w.values.join(", ")}. The iterator is at position ${w.at}${w.valid ? "" : ", and it is invalid"}.`}>
          <div>{[...w.values, "end"].map((x, i) => <span key={i} className={i === w.at ? (w.valid ? "now" : "") : "done"}>{i === w.at && !w.valid ? "?" : x}</span>)}</div>
        </div>
        <div className="moves cif-gap" role="group" aria-label="Orders">{(Object.keys(STEPS) as Step[]).map((s) => <button key={s} type="button" className="btn mono" disabled={!canStep(w, s) || steps.length > 11} onClick={() => give(s)}>{STEPS[s]}</button>)}</div>
        <div className="cif-gap"><CodeView code={walkProgram(steps)} language="cpp" label="Your program" /></div>
        <pre className="out" role="group" aria-label="On the screen">{w.out.join("\n")}{w.stopped ? `${w.out.length ? "\n" : ""}(stopped by the memory check)` : ""}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn quiet" onClick={() => setSteps([])}>Start again</button>
        <Goals items={WALK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lambdas: what does the lambda see? ---------- */
export const CAPTURES = ["[]", "[limit]", "[&limit]", "[=]", "[&]", "[limit, &calls]"] as const;
export type Capture = (typeof CAPTURES)[number];
export const captureProgram = (c: Capture, counts: boolean) => ["#include <iostream>", "", "int main() {", "    int limit = 40;", "    int calls = 0;",
  `    auto too_windy = ${c}(int wind) {`, ...(counts ? ["        calls++;"] : []), "        return wind > limit;", "    };", "    limit = 50;",
  '    std::cout << too_windy(45) << " " << too_windy(55) << " " << calls << "\\n";', "    return 0;", "}"].join("\n");
export type CaptureResult = { refused: "limit" | "calls" | "copy" } | { refused: null; out: string };
export function captureResult(c: Capture, counts: boolean): CaptureResult {
  if (c === "[]") return { refused: counts ? "calls" : "limit" };
  if (counts && (c === "[limit]" || c === "[&limit]")) return { refused: "calls" };
  if (counts && c === "[=]") return { refused: "copy" };
  const limit = c === "[&limit]" || c === "[&]" ? 50 : 40;
  return { refused: null, out: `${45 > limit ? 1 : 0} ${55 > limit ? 1 : 0} ${counts ? 2 : 0}` };
}
const CAPTURE_GOALS = [["old", "Let the lambda keep the limit 40, although it changes later."], ["new", "Let the lambda see the new limit 50."], ["count", "Count the calls, and keep the old limit."], ["unseen", "Get the message: is not captured."], ["copy", "Try to change a copy inside the lambda."]] as const;
export function CaptureLabCpp() {
  const [c, setC] = useState<Capture>("[]");
  const [counts, setCounts] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const change = (nc: Capture, n: boolean) => {
    setC(nc); setCounts(n);
    const r = captureResult(nc, n);
    if (r.refused) add(setWon, r.refused === "copy" ? "copy" : "unseen");
    else add(setWon, n && r.out.startsWith("1 1") ? "count" : r.out.startsWith("1 1") ? "old" : "new");
  };
  const r = captureResult(c, counts);
  return (
    <section className="box turn lab wide" aria-label="What does the lambda see?">
      <div className="head"><span>What does the lambda see?</span>{count(won, CAPTURE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The lambda is made while the limit is 40. Then the limit becomes 50, and only then the lambda is called. Choose the capture list, and say the three numbers first.</p>
        <div className="settings"><label>Capture list <select className="mono" value={c} onChange={(e) => change(e.target.value as Capture, counts)}>{CAPTURES.map((x) => <option key={x}>{x}</option>)}</select></label></div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={counts} onClick={() => change(c, !counts)}>The lambda counts its calls: {counts ? "yes" : "no"}</button></div>
        <div className="cif-gap"><CodeView code={captureProgram(c, counts)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>Compiler</span><Flap text={r.refused ? "refuses" : "is content"} /></div><div><span>On the screen</span><Flap text={r.refused ? "no program" : r.out} /></div></div>
        <p className="lab-says" aria-live="polite">{r.refused === "limit" ? "error: 'limit' is not captured. Empty brackets mean: this lambda sees no local variable of main. Only its own parameter."
          : r.refused === "calls" ? "error: 'calls' is not captured. The lambda may use only what the brackets name, and calls is not among them."
          : r.refused === "copy" ? "error: increment of read-only variable 'calls'. [=] gives the lambda copies, and copies inside a lambda cannot be changed. That protects you from changing a copy and wondering why main sees nothing."
          : c === "[limit]" || c === "[=]" || c === "[limit, &calls]" ? `The lambda took a copy of limit when it was made: 40. Changing limit later does not reach the copy. 45 is above 40, so both calls say 1.${counts ? " calls is shared with main through &, so main sees 2." : ""}`
          : `The & means: no copy, use the variable of main itself. When the lambda runs, limit is already 50, so 45 is not too windy.${counts ? " calls is shared too, so main sees 2." : ""}`}</p>
        <Goals items={CAPTURE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Algorithms: say what you want ---------- */
export const READINGS = [38, 52, 41, 67, 45, 70, 33] as const;
export const RULES = ["w > 50", "w > 80", "w < 40", "w >= 30"] as const;
export type Rule = (typeof RULES)[number];
export const ALGOS = {
  count_if: '    std::cout << std::count_if(v.begin(), v.end(), rule) << "\\n";',
  find_if: '    auto it = std::find_if(v.begin(), v.end(), rule);\n    if (it == v.end()) {\n        std::cout << "none\\n";\n    } else {\n        std::cout << *it << "\\n";\n    }',
  any_of: '    std::cout << (std::any_of(v.begin(), v.end(), rule) ? "yes" : "no") << "\\n";',
  all_of: '    std::cout << (std::all_of(v.begin(), v.end(), rule) ? "yes" : "no") << "\\n";',
  none_of: '    std::cout << (std::none_of(v.begin(), v.end(), rule) ? "yes" : "no") << "\\n";',
  erase_if: '    std::erase_if(v, rule);\n    for (int w : v) {\n        std::cout << w << " ";\n    }\n    std::cout << "\\n";',
} as const;
export type Algo = keyof typeof ALGOS;
export const algoProgram = (a: Algo, r: Rule) => ["#include <algorithm>", "#include <iostream>", "#include <vector>", "", "int main() {", `    std::vector<int> v = {${READINGS.join(", ")}};`,
  `    auto rule = [](int w) { return ${r}; };`, ALGOS[a], "    return 0;", "}"].join("\n");
const test = (r: Rule) => (w: number) => (r === "w > 50" ? w > 50 : r === "w > 80" ? w > 80 : r === "w < 40" ? w < 40 : w >= 30);
/** The line (or lines) that the program prints. */
export function algoResult(a: Algo, r: Rule): string {
  const t = test(r), v = [...READINGS], yes = (b: boolean) => (b ? "yes" : "no");
  if (a === "count_if") return String(v.filter(t).length);
  if (a === "find_if") return String(v.find(t) ?? "none");
  if (a === "any_of") return yes(v.some(t));
  if (a === "all_of") return yes(v.every(t));
  if (a === "none_of") return yes(!v.some(t));
  return v.filter((w) => !t(w)).map((w) => `${w} `).join("");
}
const ALGO_SAY: Record<Algo, string> = {
  count_if: "count_if asks the rule about every element and counts each yes.",
  find_if: "find_if stops at the first element for which the rule says yes. If there is none, it gives back end(), and the program must check that before it looks.",
  any_of: "any_of stops as soon as one element fits. One is enough.",
  all_of: "all_of stops as soon as one element does not fit.",
  none_of: "none_of is the opposite of any_of: yes only if no element fits.",
  erase_if: "erase_if removes every element for which the rule says yes. The vector itself becomes shorter.",
};
const ALGO_GOALS = [["first", "Find the first reading above 50."], ["none", "Search for something that is not there."], ["all", "Get yes from all_of."], ["calm", "Count the readings below 40."], ["gone", "Remove every reading above 50 from the vector."]] as const;
export function AlgorithmLabCpp() {
  const [a, setA] = useState<Algo>("count_if");
  const [r, setR] = useState<Rule>("w > 50");
  const [won, setWon] = useState<Won>(new Set());
  const change = (na: Algo, nr: Rule) => {
    setA(na); setR(nr);
    const out = algoResult(na, nr);
    add(setWon, na === "find_if" ? (out === "none" ? "none" : nr === "w > 50" ? "first" : null) : na === "all_of" && out === "yes" ? "all" : na === "count_if" && nr === "w < 40" ? "calm" : na === "erase_if" && nr === "w > 50" ? "gone" : null);
  };
  return (
    <section className="box turn lab wide" aria-label="Say what you want">
      <div className="head"><span>Say what you want</span>{count(won, ALGO_GOALS)}</div>
      <div className="pad">
        <p className="lead-in mono cif-gap">std::vector&lt;int&gt; v = {"{"}{READINGS.join(", ")}{"}"};</p>
        <div className="settings">
          <label>Algorithm <select className="mono" value={a} onChange={(e) => change(e.target.value as Algo, r)}>{(Object.keys(ALGOS) as Algo[]).map((x) => <option key={x} value={x}>std::{x}</option>)}</select></label>
          <label>The rule returns <select className="mono" value={r} onChange={(e) => change(a, e.target.value as Rule)}>{RULES.map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <div className="cif-gap"><CodeView code={algoProgram(a, r)} language="cpp" label="Your program" /></div>
        <div className="kept cif-gap"><span>On the screen</span><Flap text={algoResult(a, r).trim() || "(an empty line)"} /></div>
        <p className="lab-says" aria-live="polite">{ALGO_SAY[a]}</p>
        <Goals items={ALGO_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Maps: which line creates an entry? ---------- */
export const MAP_ORDERS = {
  read: 'std::cout << guests["midway"] << "\\n";',
  at: 'std::cout << guests.at("midway") << "\\n";',
  contains: 'std::cout << guests.contains("midway") << "\\n";',
  set: 'guests["midway"] = 15;',
  add: 'guests["midway"] += 5;',
  erase: 'guests.erase("midway");',
  size: 'std::cout << guests.size() << "\\n";',
} as const;
export type MapOrder = keyof typeof MAP_ORDERS;
export interface Ledger { midway: number | null; out: string[]; stopped: boolean }
export const LEDGER_START: Ledger = { midway: null, out: [], stopped: false };
export function ledger(l: Ledger, o: MapOrder): Ledger {
  if (l.stopped) return l;
  const m = l.midway, say = (x: string | number, midway = m) => ({ ...l, midway, out: [...l.out, String(x)] });
  if (o === "read") return say(m ?? 0, m ?? 0);
  if (o === "at") return m === null ? { ...l, stopped: true } : say(m);
  if (o === "contains") return say(m === null ? 0 : 1);
  if (o === "set") return { ...l, midway: 15 };
  if (o === "add") return { ...l, midway: (m ?? 0) + 5 };
  if (o === "erase") return { ...l, midway: null };
  return say(m === null ? 2 : 3);
}
/** The entries at the end, in the order of the keys. */
export const ledgerList = (l: Ledger) => [["midway", l.midway], ["summit", 80], ["valley", 120]].filter(([, n]) => n !== null).map(([k, n]) => `${k} ${n}`);
export function ledgerProgram(orders: MapOrder[], unordered: boolean) {
  const kind = unordered ? "unordered_map" : "map";
  const list = unordered ? ["    std::vector<std::string> names;", "    for (const auto& [name, n] : guests) {", "        names.push_back(name);", "    }", "    std::sort(names.begin(), names.end());",
    "    for (const auto& name : names) {", '        std::cout << name << " " << guests.at(name) << "\\n";', "    }"]
    : ["    for (const auto& [name, n] : guests) {", '        std::cout << name << " " << n << "\\n";', "    }"];
  return [...(unordered ? ["#include <algorithm>"] : []), "#include <iostream>", `#include <${kind}>`, "#include <string>", ...(unordered ? ["#include <vector>"] : []), "",
    "int main() {", `    std::${kind}<std::string, int> guests = {{"valley", 120}, {"summit", 80}};`, ...orders.map((o) => `    ${MAP_ORDERS[o]}`), ...list, "    return 0;", "}"].join("\n");
}
const LEDGER_GOALS = [["ghost", "Make midway appear only by reading it."], ["stop", "Stop the program with a question about midway."], ["ask", "Ask whether midway is there, and keep the map as it was."], ["plus", "Get 5 guests at midway with a single line."], ["gone", "Remove midway again, and prove it is gone."]] as const;
export function LedgerLabCpp() {
  const [orders, setOrders] = useState<MapOrder[]>([]);
  const [unordered, setUnordered] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const l = orders.reduce(ledger, LEDGER_START);
  const give = (o: MapOrder) => {
    const before = orders.reduce(ledger, LEDGER_START), after = ledger(before, o), n = [...orders, o];
    setOrders(n);
    if (o === "read" && before.midway === null) add(setWon, "ghost");
    if (after.stopped) add(setWon, "stop");
    if (o === "contains" && before.midway === null && !n.slice(0, -1).some((x) => x === "read" || x === "set" || x === "add")) add(setWon, "ask");
    if (o === "add" && before.midway === null && n.length === 1) add(setWon, "plus");
    const k = n.lastIndexOf("erase");
    if (o === "contains" && before.midway === null && k >= 0 && n.slice(0, k).reduce(ledger, LEDGER_START).midway !== null) add(setWon, "gone");
  };
  const last = orders.at(-1);
  return (
    <section className="box turn lab wide" aria-label="Which line creates an entry?">
      <div className="head"><span>Which line creates an entry?</span>{count(won, LEDGER_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The map knows valley and summit. Give orders about midway, and before each one say whether the map will change.</p>
        <div className="moves" role="group" aria-label="Orders">{(Object.keys(MAP_ORDERS) as MapOrder[]).map((o) => <button key={o} type="button" className="btn mono" disabled={l.stopped || orders.length > 7} onClick={() => give(o)}>{MAP_ORDERS[o]}</button>)}</div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={unordered} onClick={() => setUnordered(!unordered)}>Container: {unordered ? "std::unordered_map" : "std::map"}</button></div>
        <div className="cif-gap"><CodeView code={ledgerProgram(orders, unordered)} language="cpp" label="Your program" /></div>
        <pre className="out" role="group" aria-label="On the screen">{l.stopped ? [...l.out, "terminate called after throwing an instance of 'std::out_of_range'"].join("\n") : [...l.out, ...ledgerList(l)].join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{l.stopped ? "at never invents an entry. When the key is missing, it throws an exception, and nobody catches it, so the program stops. The next module shows how to catch it."
          : last === "read" ? "Reading with [ ] is not only reading. If the key is missing, [ ] creates the entry with the value 0, and then gives it to you."
          : last === "add" ? "+= on a missing key: [ ] first creates midway with 0, then 5 is added. For counting, this is exactly what you want."
          : last === "contains" ? "contains only asks. It never changes the map." : last === "erase" ? "erase removes the entry if it is there. If not, nothing happens."
          : unordered ? "An unordered_map does the same work, but its order is not fixed. So the program copies the names into a vector and sorts them before it prints." : "A std::map always keeps its keys in order, so the list at the end is sorted by itself."}</p>
        <button type="button" className="btn quiet" onClick={() => setOrders([])}>Start again</button>
        <Goals items={LEDGER_GOALS} won={won} />
      </div>
    </section>
  );
}
