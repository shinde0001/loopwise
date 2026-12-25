"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Advanced module "Data structures and algorithms". The rules are exported, so they can be tested against real Python. */

const add = (won: Set<string>, ids: readonly (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);
const num = (n: number) => n.toLocaleString("en-US");

/* ---------- Measuring cost: will it survive Saturday? ---------- */
export const SHAPES = [
  { id: "index", say: "trips[n // 2]", o: "O(1)" },
  { id: "halving", say: "while left > 1: left = left // 2", o: "O(log n)" },
  { id: "loop", say: "for t in trips: ...", o: "O(n)" },
  { id: "hidden", say: "for t in trips: if t not in seen: ...", o: "O(n * n)" },
] as const;
export type ShapeId = (typeof SHAPES)[number]["id"];
export const SIZES = [10, 1000, 80000, 1000000] as const;
/** The server may spend this many steps on one request. */
export const BUDGET = 10_000_000;
/** The steps exactly as the counters of the lesson count them (all trips different). */
export function stepsFor(shape: ShapeId, n: number) {
  if (shape === "index") return 1;
  if (shape === "loop") return n;
  if (shape === "hidden") return (n * (n - 1)) / 2;
  let steps = 0;
  for (let left = n; left > 1; left = Math.floor(left / 2)) steps++;
  return steps;
}
const GROW_GOALS = [["fits", "Find a program that stays in the budget for a million trips, other than trips[n // 2]."], ["breaks", "Find the size where the hidden loop first breaks the budget."], ["tiny", "See the hidden loop make fewer than 100 steps."], ["all", "Find a size where every program stays in the budget."]] as const;
export function GrowthLabPy() {
  const [n, setN] = useState<number>(10);
  const [won, setWon] = useState(new Set<string>());
  const pick = (size: number) => {
    setN(size);
    const ok = SHAPES.map((s) => stepsFor(s.id, size) <= BUDGET);
    setWon((w) => add(w, [size === 1000000 && "fits", size === 80000 && "breaks", size === 10 && "tiny", ok.every(Boolean) && "all"]));
  };
  return (
    <section className="box turn lab" aria-label="Growth lab">
      <div className="head"><span>Will it survive Saturday?</span>{count(won, GROW_GOALS)}</div>
      <div className="pad">
        <p>The server may spend {num(BUDGET)} steps on one request. Choose how many trips there are.</p>
        <div className="row">
          {SIZES.map((s) => <button key={s} type="button" className="btn" aria-pressed={n === s} onClick={() => pick(s)}>{num(s)} trips</button>)}
        </div>
        <pre className="out" style={{ overflowX: "auto" }} tabIndex={0} aria-label="Steps of each program">{SHAPES.map((s) => {
          const steps = stepsFor(s.id, n);
          return `${s.o.padEnd(9)} ${num(steps).padStart(18)}  ${steps <= BUDGET ? "fits" : "too slow"}   ${s.say}`;
        }).join("\n")}</pre>
        <p className="lab-says" aria-live="polite">With {num(n)} trips, {SHAPES.filter((s) => stepsFor(s.id, n) <= BUDGET).length} of {SHAPES.length} programs stay in the budget.</p>
        <Goals items={GROW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- How a dictionary works inside: a table of 8 slots ---------- */
export type Slots = readonly (number | null)[];
export const EMPTY_SLOTS: Slots = Array(8).fill(null);
export const TABLE_KEYS = [12, 20, 7, 5, 28, 3, 31] as const;
/** Puts a key into its slot, or the next free one after it (as in the demo toy-table). The path lists every slot that was tried. */
export function toyPut(slots: Slots, key: number) {
  const path: number[] = [];
  let slot = key % 8;
  while (slots[slot] !== null && slots[slot] !== key && path.length < 8) { path.push(slot); slot = (slot + 1) % 8; }
  if (path.length === 8) return { slots, path, stored: false };
  path.push(slot);
  return { slots: slots.map((x, i) => (i === slot ? key : x)), path, stored: true };
}
/** Searches as the exercise does: stops at the key, at an empty slot, or after 8 looks. */
export function toyFind(slots: Slots, key: number) {
  const path: number[] = [];
  let slot = key % 8;
  while (path.length < 8) {
    path.push(slot);
    if (slots[slot] === null) return { found: false, path };
    if (slots[slot] === key) return { found: true, path };
    slot = (slot + 1) % 8;
  }
  return { found: false, path };
}
const BUCKET_GOALS = [["collide", "Make two keys collide."], ["far", "Store a key that needs three or more slots."], ["miss", "Search for a missing key that needs more than one look."], ["grow", "Fill the table to two thirds or more, where a real dictionary would grow."]] as const;
export function BucketLabPy() {
  const [slots, setSlots] = useState<Slots>(EMPTY_SLOTS);
  const [path, setPath] = useState<number[]>([]);
  const [says, setSays] = useState("The table is empty. Put a key in.");
  const [won, setWon] = useState(new Set<string>());
  const used = slots.filter((x) => x !== null).length;
  const put = (key: number) => {
    const r = toyPut(slots, key);
    setSlots(r.slots); setPath(r.path);
    const n = r.slots.filter((x) => x !== null).length;
    setSays(!r.stored ? "The table is full. A real dictionary never lets this happen." : r.path.length === 1 ? `${key} % 8 = ${key % 8}. Slot ${key % 8} was free: one look.` : `${key} % 8 = ${key % 8}, but slot ${key % 8} is taken. ${key} goes on to slot ${r.path.at(-1)}: ${r.path.length} slots tried.`);
    setWon((w) => add(w, [r.path.length > 1 && "collide", r.path.length >= 3 && "far", n >= 6 && "grow"]));
  };
  const find = (key: number) => {
    const r = toyFind(slots, key);
    setPath(r.path);
    setSays(`${key} in table: ${r.found ? "True" : "False"}, after ${r.path.length} ${r.path.length === 1 ? "look" : "looks"}${r.found ? "" : r.path.length < 8 ? ", stopped at an empty slot" : ""}.`);
    setWon((w) => add(w, [!r.found && r.path.length > 1 && "miss"]));
  };
  return (
    <section className="box turn lab" aria-label="Hash table lab">
      <div className="head"><span>A table of 8 slots</span>{count(won, BUCKET_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Put a key in">
          {TABLE_KEYS.map((k) => <button key={k} type="button" className="btn" disabled={slots.includes(k)} onClick={() => put(k)}>put {k}</button>)}
        </div>
        <div className="row" role="group" aria-label="Search for a key">
          {[20, 28, 4, 13].map((k) => <button key={k} type="button" className="btn" onClick={() => find(k)}>{k} in table?</button>)}
          <button type="button" className="btn" onClick={() => { setSlots(EMPTY_SLOTS); setPath([]); setSays("The table is empty. Put a key in."); }}>Empty the table</button>
        </div>
        <pre className="out" aria-label="The slots">{slots.map((x, i) => `${path.includes(i) ? "▶" : " "} slot ${i}: ${x === null ? "-" : x}`).join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{says} {used} of 8 slots used.</p>
        <Goals items={BUCKET_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Stacks and queues: which end? ---------- */
export const ENDS_ACTS = ["append", "appendleft", "pop", "popleft", "rotate"] as const;
export type EndsAct = (typeof ENDS_ACTS)[number];
export interface EndsState { items: readonly number[]; next: number }
export const ENDS_START: EndsState = { items: [], next: 1 };
/** One deque operation. New bikes are numbered in the order they arrive. shows is what print() of the call would show, or None, or IndexError. */
export function endsStep(s: EndsState, act: EndsAct): { state: EndsState; shows: string } {
  const items = [...s.items];
  if (act === "append" || act === "appendleft") {
    if (act === "append") items.push(s.next); else items.unshift(s.next);
    return { state: { items, next: s.next + 1 }, shows: "None" };
  }
  if (act === "rotate") {
    if (items.length) items.push(items.shift()!);
    return { state: { ...s, items }, shows: "None" };
  }
  if (!items.length) return { state: s, shows: "IndexError" };
  const out = act === "pop" ? items.pop()! : items.shift()!;
  return { state: { ...s, items }, shows: String(out) };
}
export const endsCall = (act: EndsAct, next: number) => (act === "append" || act === "appendleft" ? `bikes.${act}(${next})` : act === "rotate" ? "bikes.rotate(-1)" : `bikes.${act}()`);
const ENDS_GOALS = [["stack", "Take out the newest bike while older ones still wait."], ["queue", "Take out the bike that has waited longest, while others still wait."], ["jump", "Let a bike jump the queue, then take it out first."], ["empty", "Take from an empty deque, and meet IndexError."]] as const;
export function EndsLabPy() {
  const [s, setS] = useState<EndsState>(ENDS_START);
  const [log, setLog] = useState<string[]>([]);
  const [jumped, setJumped] = useState<number | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const press = (act: EndsAct) => {
    const r = endsStep(s, act), many = s.items.length >= 2, out = Number(r.shows);
    setS(r.state);
    setLog((l) => [...l, `${endsCall(act, s.next)}${act.startsWith("pop") ? `  →  ${r.shows}` : ""}`].slice(-6));
    if (act === "appendleft") setJumped(s.next);
    setWon((w) => add(w, [act === "pop" && many && out === Math.max(...s.items) && "stack", act === "popleft" && many && out === Math.min(...s.items) && "queue", act === "popleft" && jumped !== null && out === jumped && "jump", r.shows === "IndexError" && "empty"]));
  };
  return (
    <section className="box turn lab" aria-label="Deque lab">
      <div className="head"><span>Which end?</span>{count(won, ENDS_GOALS)}</div>
      <div className="pad">
        <div className="row">
          {ENDS_ACTS.map((act) => <button key={act} type="button" className="btn" onClick={() => press(act)}>{endsCall(act, s.next)}</button>)}
          <button type="button" className="btn" onClick={() => { setS(ENDS_START); setLog([]); setJumped(null); }}>Start again</button>
        </div>
        <pre className="out" aria-label="The deque">{`front → ${s.items.length ? s.items.map((b) => `bike ${b}`).join(", ") : "(empty)"} ← end`}</pre>
        <pre className="out" tabIndex={0} aria-label="Calls so far">{log.length ? log.join("\n") : "Press a button."}</pre>
        <p className="lab-says" aria-live="polite">{s.items.length} waiting. As a stack you use only append and pop(). As a queue, only append and popleft().</p>
        <Goals items={ENDS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Heaps: a tree in a list ---------- */
/** heapq.heappush, step for step as CPython does it. moves counts the parents that move down. */
export function heapPush(heap: readonly number[], x: number) {
  const h = [...heap, x];
  let pos = h.length - 1, moves = 0;
  while (pos > 0) {
    const parent = (pos - 1) >> 1;
    if (x < h[parent]) { h[pos] = h[parent]; pos = parent; moves++; } else break;
  }
  h[pos] = x;
  return { heap: h, moves };
}
/** heapq.heappop, as CPython does it: the last item goes to the top and sinks to a leaf, then climbs back if needed. */
export function heapPop(heap: readonly number[]): { heap: number[]; out: number | null } {
  if (!heap.length) return { heap: [], out: null };
  const h = [...heap], last = h.pop()!;
  if (!h.length) return { heap: h, out: last };
  const out = h[0], end = h.length;
  let pos = 0, child = 1;
  while (child < end) {
    const right = child + 1;
    if (right < end && !(h[child] < h[right])) child = right;
    h[pos] = h[child]; pos = child; child = 2 * pos + 1;
  }
  h[pos] = last;
  while (pos > 0) {
    const parent = (pos - 1) >> 1;
    if (last < h[parent]) { h[pos] = h[parent]; pos = parent; } else break;
  }
  h[pos] = last;
  return { heap: h, out };
}
export const heapIsValid = (h: readonly number[]) => h.every((x, i) => i === 0 || h[(i - 1) >> 1] <= x);
const HEAP_KEYS = [5, 3, 8, 1, 9, 2, 7] as const;
const HEAP_GOALS = [["top", "Push a number that climbs all the way to the top."], ["stay", "Push a number that does not climb at all."], ["unsorted", "Make a heap whose list is not sorted."], ["pop", "Pop until the heap is empty, and see the numbers come out in order."]] as const;
export function HeapLabPy() {
  const [heap, setHeap] = useState<number[]>([]);
  const [outs, setOuts] = useState<number[]>([]);
  const [says, setSays] = useState("The heap is empty.");
  const [won, setWon] = useState(new Set<string>());
  const push = (x: number) => {
    const r = heapPush(heap, x), climbedTop = r.heap[0] === x && heap.length > 0, sorted = r.heap.every((v, i) => i === 0 || r.heap[i - 1] <= v);
    setHeap(r.heap);
    setSays(`heappush(heap, ${x}): ${x} starts at position ${heap.length} and climbs ${r.moves} ${r.moves === 1 ? "level" : "levels"}.`);
    setWon((w) => add(w, [climbedTop && "top", heap.length > 0 && r.moves === 0 && "stay", !sorted && "unsorted"]));
  };
  const pop = () => {
    const r = heapPop(heap);
    if (r.out === null) { setSays("heappop on an empty heap stops with IndexError."); return; }
    const got = [...outs, r.out];
    setHeap(r.heap); setOuts(got);
    setSays(`heappop(heap) gives ${r.out}. The last item went to the top and sank into its place.`);
    setWon((w) => add(w, [r.heap.length === 0 && got.length >= 3 && got.every((v, i) => i === 0 || got[i - 1] <= v) && "pop"]));
  };
  const levels: number[][] = [];
  for (let start = 0, size = 1; start < heap.length; start += size, size *= 2) levels.push(heap.slice(start, start + size));
  return (
    <section className="box turn lab" aria-label="Heap lab">
      <div className="head"><span>A tree in a list</span>{count(won, HEAP_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Push a number">
          {HEAP_KEYS.map((k) => <button key={k} type="button" className="btn" onClick={() => push(k)}>push {k}</button>)}
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={pop}>heappop</button>
          <button type="button" className="btn" onClick={() => { setHeap([]); setOuts([]); setSays("The heap is empty."); }}>Start again</button>
        </div>
        <pre className="out" style={{ overflowX: "auto" }} tabIndex={0} aria-label="The heap as a list and as a tree">{`heap = [${heap.join(", ")}]\n\n${levels.length ? levels.map((l, i) => `level ${i}:  ${l.join("   ")}`).join("\n") : "(no levels yet)"}${outs.length ? `\n\npopped so far: ${outs.join(", ")}` : ""}`}</pre>
        <p className="lab-says" aria-live="polite">{says}</p>
        <Goals items={HEAP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- bisect: halving step by step ---------- */
export const STARTS = [600, 605, 612, 615, 615, 615, 620, 628, 630, 633, 640, 644, 645, 650, 655, 700] as const;
export type Side = "left" | "right";
export interface Halving { low: number; high: number; questions: number; middle: number | null }
/** One question of bisect_left or bisect_right, as the module does it. */
export function halveStep(a: readonly number[], x: number, side: Side, s: Halving): Halving {
  if (s.low >= s.high) return s;
  const middle = (s.low + s.high) >> 1;
  const goRight = side === "left" ? a[middle] < x : a[middle] <= x;
  return goRight ? { low: middle + 1, high: s.high, questions: s.questions + 1, middle } : { low: s.low, high: middle, questions: s.questions + 1, middle };
}
export function halveAll(a: readonly number[], x: number, side: Side) {
  let s: Halving = { low: 0, high: a.length, questions: 0, middle: null };
  while (s.low < s.high) s = halveStep(a, x, side, s);
  return s;
}
const WANTED = [615, 630, 641, 700, 800] as const;
const BISECT_GOALS = [["four", "Finish a search, and count its questions."], ["missing", "Search for a start that is not in the list."], ["equal", "Get two different places for 615, with left and with right."], ["end", "Get the place 16, after the last trip."]] as const;
export function BisectLabPy() {
  const [x, setX] = useState<number>(615);
  const [side, setSide] = useState<Side>("left");
  const [s, setS] = useState<Halving>({ low: 0, high: STARTS.length, questions: 0, middle: null });
  const [places, setPlaces] = useState<Partial<Record<Side, number>>>({});
  const [won, setWon] = useState(new Set<string>());
  const restart = (nx: number, ns: Side) => { setX(nx); setSide(ns); setS({ low: 0, high: STARTS.length, questions: 0, middle: null }); if (nx !== x) setPlaces({}); };
  const ask = () => {
    const n = halveStep(STARTS, x, side, s);
    setS(n);
    if (n.low === n.high) {
      const p = { ...places, [side]: n.low };
      setPlaces(p);
      setWon((w) => add(w, ["four", !STARTS.includes(x as never) && "missing", x === 615 && p.left !== undefined && p.right !== undefined && p.left !== p.right && "equal", n.low === STARTS.length && "end"]));
    }
  };
  const done = s.low === s.high;
  return (
    <section className="box turn lab" aria-label="Bisect lab">
      <div className="head"><span>Halving, one question at a time</span>{count(won, BISECT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="The start you search">
          {WANTED.map((w) => <button key={w} type="button" className="btn" aria-pressed={x === w} onClick={() => restart(w, side)}>{w}</button>)}
        </div>
        <div className="row">
          <button type="button" className="btn" aria-pressed={side === "left"} onClick={() => restart(x, "left")}>bisect_left</button>
          <button type="button" className="btn" aria-pressed={side === "right"} onClick={() => restart(x, "right")}>bisect_right</button>
          <button type="button" className="btn" disabled={done} onClick={ask}>Ask about the middle</button>
        </div>
        <pre className="out" style={{ overflowX: "auto" }} tabIndex={0} aria-label="The sorted starts">{STARTS.map((v, i) => {
          const mark = i === s.middle ? "◆" : i >= s.low && i < s.high ? "·" : " ";
          return `${String(i).padStart(2)} ${mark} ${v}${i === s.low ? "   ← low" : ""}${i === s.high - 1 && s.high > s.low ? "   ← last before high" : ""}`;
        }).join("\n")}{s.low === STARTS.length ? `\n16 → low (after the last trip)` : ""}</pre>
        <p className="lab-says" aria-live="polite">{done ? `bisect_${side}(starts, ${x}) is ${s.low}, after ${s.questions} questions.` : `Searching ${x}: still possible are positions ${s.low} to ${s.high - 1}. ${s.questions} questions so far.`}</p>
        <Goals items={BISECT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Graphs: Dijkstra's algorithm, one pop at a time ---------- */
export const CITY_ROADS = [["Harbour", "Park", 6], ["Harbour", "Museum", 15], ["Park", "Museum", 5], ["Park", "Market", 20], ["Museum", "Market", 7], ["Market", "Zoo", 4]] as const;
export const CITY = ["Harbour", "Park", "Museum", "Market", "Zoo"] as const;
export function cityGraph() {
  const g = new Map<string, [string, number][]>();
  for (const [a, b, m] of CITY_ROADS) {
    g.set(a, [...(g.get(a) ?? []), [b, m]]);
    g.set(b, [...(g.get(b) ?? []), [a, m]]);
  }
  return g;
}
export interface PathState { best: Record<string, number>; from: Record<string, string>; heap: [number, string][]; done: string[] }
export const pathStart = (start: string): PathState => ({ best: { [start]: 0 }, from: {}, heap: [[0, start]], done: [] });
const tupleLess = (x: [number, string], y: [number, string]) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);
/** One round of the loop of the lesson: pop, skip an old entry, or finish the station and push better neighbours. The heap is kept as a list sorted like heappop would give it. */
export function pathStep(s: PathState): { state: PathState; event: string } {
  if (!s.heap.length) return { state: s, event: "The heap is empty: the search is over." };
  const [[minutes, station], ...rest] = s.heap;
  if (minutes > s.best[station]) return { state: { ...s, heap: rest }, event: `Skip (${minutes}, ${station}): an old entry, ${station} has ${s.best[station]}.` };
  const best = { ...s.best }, from = { ...s.from }, heap = [...rest], better: string[] = [];
  for (const [next, cost] of cityGraph().get(station) ?? []) {
    const t = minutes + cost;
    if (!(next in best) || t < best[next]) {
      if (next in best) better.push(`${next} ${best[next]} → ${t}`); else better.push(`${next} ${t}`);
      best[next] = t; from[next] = station; heap.push([t, next]);
    }
  }
  heap.sort((x, y) => (tupleLess(x, y) ? -1 : tupleLess(y, x) ? 1 : 0));
  return { state: { best, from, heap, done: [...s.done, station] }, event: `Finished ${station} at ${minutes} minutes.${better.length ? ` New times: ${better.join(", ")}.` : ""}` };
}
export function wayTo(s: PathState, goal: string, start: string) {
  if (!(goal in s.best)) return null;
  const way = [goal];
  while (way[way.length - 1] !== start) way.push(s.from[way[way.length - 1]]);
  return way.reverse();
}
const PATH_GOALS = [["better", "See Museum get a better time than its first one."], ["skip", "See an old entry skipped."], ["zoo", "Finish Zoo, and read its way."], ["other", "Start somewhere else than Harbour, and finish every station."]] as const;
export function PathLabPy() {
  const [start, setStart] = useState("Harbour");
  const [s, setS] = useState<PathState>(pathStart("Harbour"));
  const [event, setEvent] = useState("Nothing has happened yet. The heap holds only the start.");
  const [won, setWon] = useState(new Set<string>());
  const step = () => {
    const r = pathStep(s);
    setS(r.state); setEvent(r.event);
    setWon((w) => add(w, [r.event.includes("Museum 15 → 11") && "better", r.event.startsWith("Skip") && "skip", r.state.done.includes("Zoo") && start === "Harbour" && "zoo", start !== "Harbour" && r.state.done.length === CITY.length && "other"]));
  };
  const way = s.done.includes("Zoo") ? wayTo(s, "Zoo", start) : null;
  return (
    <section className="box turn lab" aria-label="Route lab">
      <div className="head"><span>Always the nearest next</span>{count(won, PATH_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Start station">
          {CITY.map((c) => <button key={c} type="button" className="btn" aria-pressed={start === c} onClick={() => { setStart(c); setS(pathStart(c)); setEvent("Nothing has happened yet. The heap holds only the start."); }}>from {c}</button>)}
        </div>
        <div className="row"><button type="button" className="btn" disabled={!s.heap.length} onClick={step}>heappop, one round</button></div>
        <pre className="out" style={{ overflowX: "auto" }} tabIndex={0} aria-label="Best times and the heap">{CITY.map((c) => `${c.padEnd(8)} ${c in s.best ? String(s.best[c]).padStart(3) : "  -"} min  ${s.done.includes(c) ? "finished" : "        "}  ${s.from[c] ? `from ${s.from[c]}` : ""}`).join("\n")}{`\n\nheap, in the order heappop gives them out: ${s.heap.length ? s.heap.map(([m, c]) => `(${m}, ${c})`).join(" ") : "(empty)"}`}{way ? `\nway to Zoo: ${way.join(" - ")}` : ""}</pre>
        <p className="lab-says" aria-live="polite">{event}</p>
        <Goals items={PATH_GOALS} won={won} />
      </div>
    </section>
  );
}
