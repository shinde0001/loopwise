"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Advanced modules "Data structures and speed" and "Generic code". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | false | null) => { if (goal) set((w) => new Set(w).add(goal)); };
const big = (x: bigint | number) => BigInt(x).toLocaleString("en-US");

/* ---------- Measuring cost: how the steps grow ---------- */
/** The steps of the three counted loops of the lesson, exactly as the loops count them. */
export function growth(n: number) {
  let halving = 0;
  for (let left = n; left > 1; left = Math.floor(left / 2)) halving++;
  const one = BigInt(n), pairs = (BigInt(n) * BigInt(n - 1)) / 2n;
  return { one, halving: BigInt(halving), pairs, sorting: BigInt(n) * BigInt(Math.max(halving, 1)) };
}
const GROWTH_ROWS = [["one", "One by one", "O(n)"], ["halving", "Halving", "O(log n)"], ["sorting", "Sorting, about", "O(n log n)"], ["pairs", "Every pair", "O(n squared)"]] as const;
const GROWTH_GOALS = [["double", "Double n, and watch the halving grow by exactly one step."], ["small", "Find a size where every pair needs no more steps than one by one."], ["billion", "Find the smallest power of ten where every pair needs more than a billion steps."], ["thirty", "Make the halving need 30 steps."]] as const;
const MAX_N = 4_000_000_000;
export function GrowthLabCpp() {
  const [n, setN] = useState(1000);
  const [before, setBefore] = useState<number | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const g = growth(n);
  const go = (next: number, doubled = false) => {
    const m = Math.min(MAX_N, Math.max(1, Math.round(next))), s = growth(m);
    setBefore(n); setN(m);
    add(setWon, doubled && s.halving === growth(n).halving + 1n && "double");
    add(setWon, s.pairs <= s.one && "small");
    add(setWon, m === 100_000 && "billion");
    add(setWon, s.halving === 30n && "thirty");
  };
  const width = (x: bigint) => `${Math.max(2, Math.min(100, (Math.log10(Number(x) + 1) / 19) * 100))}%`;
  const p = before === null ? null : growth(before);
  return (
    <section className="box turn lab wide" aria-label="How the steps grow">
      <div className="head"><span>How the steps grow</span>{count(won, GROWTH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the number of bookings, n. Before you press a button, say which row will grow the most.</p>
        <div className="row" role="group" aria-label="Choose n">
          {[3, 10, 1000, 100_000, 1_000_000, 1_000_000_000].map((x) => <button key={x} type="button" className="btn" aria-pressed={n === x} onClick={() => go(x)}>{big(x)}</button>)}
        </div>
        <div className="row cpa-gap" role="group" aria-label="Change n">
          <button type="button" className="btn" onClick={() => go(n * 2, true)} disabled={n * 2 > MAX_N}>Double n</button>
          <button type="button" className="btn" onClick={() => go(n / 2)} disabled={n === 1}>Halve n</button>
        </div>
        <p className="mono">n = {big(n)}</p>
        <table className="cpa-table">
          <thead><tr><th scope="col">Loop</th><th scope="col">Cost</th><th scope="col">Steps</th></tr></thead>
          <tbody>{GROWTH_ROWS.map(([k, name, o]) => (
            <tr key={k}><th scope="row">{name}</th><td className="mono">{o}</td><td><span className="mono">{big(g[k])}</span><span className="cpa-bar" style={{ width: width(g[k]) }} aria-hidden="true" /></td></tr>
          ))}</tbody>
        </table>
        <p className="lab-says" aria-live="polite">{p ? `Before: n = ${big(before!)}. Every pair went from ${big(p.pairs)} to ${big(g.pairs)} steps, halving from ${p.halving} to ${g.halving}.` : "The bars grow by one mark for every ten times more steps."}</p>
        <Goals items={GROWTH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Hashing inside: buckets, collisions, growing ---------- */
export const BUCKET_KEYS = [1003, 2017, 3001, 4012, 6008, 7014, 8005, 9002] as const;
export type BucketRule = "rest" | "seven";
export const BUCKET_COUNTS = [4, 8, 16] as const;
/** The bucket of one key: `key % count`, or the bad hash of the lesson that always gives 7. */
export const bucketOf = (key: number, rule: BucketRule, count: number) => (rule === "rest" ? key : 7) % count;
export function fillBuckets(keys: readonly number[], rule: BucketRule, count: number) {
  const buckets: number[][] = Array.from({ length: count }, () => []);
  for (const k of keys) buckets[bucketOf(k, rule, count)].push(k);
  return buckets;
}
const BUCKET_GOALS = [["collision", "Make two bookings share a bucket."], ["one", "Put all eight bookings into one bucket."], ["spread", "Add all eight bookings with no bucket holding more than one."], ["move", "Change the number of buckets and watch booking 1003 move."]] as const;
export function BucketLabCpp() {
  const [rule, setRule] = useState<BucketRule>("rest");
  const [size, setSize] = useState(8);
  const [added, setAdded] = useState(0);
  const [say, setSay] = useState("Add the bookings one by one. Before each one, say which bucket it goes to.");
  const [won, setWon] = useState<Won>(new Set());
  const keys = BUCKET_KEYS.slice(0, added), buckets = fillBuckets(keys, rule, size), longest = Math.max(...buckets.map((b) => b.length));
  const judge = (r: BucketRule, c: number, n: number) => {
    const b = fillBuckets(BUCKET_KEYS.slice(0, n), r, c), most = Math.max(...b.map((x) => x.length));
    add(setWon, most >= 2 && "collision");
    add(setWon, n === 8 && most === 8 && "one");
    add(setWon, n === 8 && most === 1 && "spread");
  };
  const next = () => {
    if (added === BUCKET_KEYS.length) return;
    const k = BUCKET_KEYS[added], at = bucketOf(k, rule, size), there = buckets[at].length;
    setAdded(added + 1); judge(rule, size, added + 1);
    setSay(`${k} goes to bucket ${at}${rule === "rest" ? ` (${k} % ${size} = ${at})` : ", like every booking"}. ${there ? `A collision: the bucket held ${there} already.` : "The bucket was empty."}`);
  };
  const resize = (c: number) => {
    const has = added > 0, from = bucketOf(1003, rule, size), to = bucketOf(1003, rule, c);
    setSize(c); judge(rule, c, added);
    if (has && from !== to) add(setWon, "move");
    setSay(has ? `The table now has ${c} buckets, and every booking is placed again. 1003 ${from === to ? `stays in bucket ${to}` : `moves from bucket ${from} to bucket ${to}`}.` : `The table has ${c} buckets.`);
  };
  const choose = (r: BucketRule) => { setRule(r); judge(r, size, added); setSay(r === "seven" ? "The bad hash gives 7 for every key. The table takes the rest by the number of buckets." : "The rule is the rest of the division by the number of buckets."); };
  return (
    <section className="box turn lab wide" aria-label="Buckets of a hash table">
      <div className="head"><span>Buckets of a hash table</span>{count(won, BUCKET_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Eight bookings wait to go into the table. Choose the rule and the number of buckets.</p>
        <div className="row" role="group" aria-label="Hash rule">
          <button type="button" className="btn" aria-pressed={rule === "rest"} onClick={() => choose("rest")}>key % buckets</button>
          <button type="button" className="btn" aria-pressed={rule === "seven"} onClick={() => choose("seven")}>always 7</button>
        </div>
        <div className="row cpa-gap" role="group" aria-label="Number of buckets">
          {BUCKET_COUNTS.map((c) => <button key={c} type="button" className="btn" aria-pressed={size === c} onClick={() => resize(c)}>{c} buckets</button>)}
        </div>
        <div className="row cpa-gap">
          <button type="button" className="btn" onClick={next} disabled={added === BUCKET_KEYS.length}>{added === BUCKET_KEYS.length ? "All added" : `Add ${BUCKET_KEYS[added]}`}</button>
          <button type="button" className="btn" onClick={() => { setAdded(0); setSay("The table is empty again."); }}>Empty the table</button>
        </div>
        <table className="cpa-table">
          <thead><tr><th scope="col">Bucket</th><th scope="col">Bookings</th></tr></thead>
          <tbody>{buckets.map((b, i) => <tr key={i}><th scope="row" className="mono">{i}</th><td className="mono">{b.join(", ")}</td></tr>)}</tbody>
        </table>
        <p className="mono">Load factor: {added} / {size} = {(added / size).toFixed(2)}. Longest bucket: {longest}, so a search compares at most {longest}.</p>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={BUCKET_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Ordered trees: a search tree of our own ---------- */
export interface TreeNode { key: number; smaller: TreeNode | null; larger: TreeNode | null }
/** Inserts like the own tree of the lesson: smaller keys to one side, larger to the other, equal keys are ignored. */
export function treeInsert(root: TreeNode | null, key: number): TreeNode {
  if (!root) return { key, smaller: null, larger: null };
  if (key < root.key) return { ...root, smaller: treeInsert(root.smaller, key) };
  if (key > root.key) return { ...root, larger: treeInsert(root.larger, key) };
  return root;
}
export const treeOf = (keys: readonly number[]) => keys.reduce<TreeNode | null>((t, k) => treeInsert(t, k), null);
export const treeHeight = (t: TreeNode | null): number => (t ? 1 + Math.max(treeHeight(t.smaller), treeHeight(t.larger)) : 0);
/** The keys that a search looks at, from the root down. */
export function treePath(t: TreeNode | null, key: number) {
  const path: number[] = [];
  while (t) { path.push(t.key); if (key === t.key) return { path, found: true }; t = key < t.key ? t.smaller : t.larger; }
  return { path, found: false };
}
export function treeLines(t: TreeNode | null, depth = 0, side = ""): string[] {
  if (!t) return [];
  return [`${"   ".repeat(depth)}${side}${t.key}`, ...treeLines(t.smaller, depth + 1, "smaller: "), ...treeLines(t.larger, depth + 1, "larger: ")];
}
export const TREE_ORDERS = { mixed: [50, 30, 70, 20, 40, 60, 80], sorted: [20, 30, 40, 50, 60, 70, 80], other: [40, 70, 20, 30, 80, 50, 60] } as const;
const TREE_GOALS = [["low", "Build a tree with all seven keys and only 3 levels."], ["line", "Build a tree with all seven keys that is a line of 7 levels."], ["root", "Find a key with a single look."], ["missing", "Search for a key that is not in the tree, and count the looks."]] as const;
export function TreeLabCpp() {
  const [order, setOrder] = useState<keyof typeof TREE_ORDERS>("mixed");
  const [added, setAdded] = useState(0);
  const [search, setSearch] = useState<number | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const keys = TREE_ORDERS[order].slice(0, added), tree = treeOf(keys), h = treeHeight(tree);
  const found = search === null ? null : treePath(tree, search);
  const insert = () => {
    const n = added + 1, t = treeOf(TREE_ORDERS[order].slice(0, n)), height = treeHeight(t);
    setAdded(n); setSearch(null);
    add(setWon, n === 7 && height === 3 && "low");
    add(setWon, n === 7 && height === 7 && "line");
  };
  const look = (k: number) => {
    const r = treePath(tree, k);
    setSearch(k);
    add(setWon, r.found && r.path.length === 1 && "root");
    add(setWon, !r.found && added > 0 && "missing");
  };
  return (
    <section className="box turn lab wide" aria-label="A search tree">
      <div className="head"><span>A search tree</span>{count(won, TREE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the order in which seven keys arrive, and insert them one by one. Before each insert, say where the key will hang.</p>
        <div className="row" role="group" aria-label="Order of the keys">
          {(Object.keys(TREE_ORDERS) as (keyof typeof TREE_ORDERS)[]).map((o) => <button key={o} type="button" className="btn mono" aria-pressed={order === o} onClick={() => { setOrder(o); setAdded(0); setSearch(null); }}>{TREE_ORDERS[o].join(" ")}</button>)}
        </div>
        <div className="row cpa-gap">
          <button type="button" className="btn" onClick={insert} disabled={added === 7}>{added === 7 ? "All inserted" : `Insert ${TREE_ORDERS[order][added]}`}</button>
        </div>
        <pre className="cpa-tree" aria-label="The tree">{added ? treeLines(tree).join("\n") : "(empty)"}</pre>
        <p className="mono">Levels: {h}</p>
        <div className="row" role="group" aria-label="Search for a key">
          {[20, 35, 50, 60, 80].map((k) => <button key={k} type="button" className="btn" aria-pressed={search === k} onClick={() => look(k)}>Find {k}</button>)}
        </div>
        <p className="lab-says" aria-live="polite">{found ? `The search looks at ${found.path.join(", ")}: ${found.path.length} look${found.path.length === 1 ? "" : "s"}, ${found.found ? "found" : "not there"}.` : added ? `The tree has ${added} key${added === 1 ? "" : "s"} on ${h} level${h === 1 ? "" : "s"}.` : "The tree is empty."}</p>
        <Goals items={TREE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Priority queues: a heap in a vector ---------- */
/** Pushes like std::push_heap with <: the new value climbs while it is larger than its parent. */
export function heapPush(heap: readonly number[], x: number) {
  const h = [...heap, x];
  let i = h.length - 1, swaps = 0;
  while (i > 0 && h[Math.floor((i - 1) / 2)] < h[i]) { const p = Math.floor((i - 1) / 2); [h[p], h[i]] = [h[i], h[p]]; i = p; swaps++; }
  return { heap: h, swaps };
}
/** Pops like std::pop_heap: the last value goes to the top and sinks while a child is larger. */
export function heapPop(heap: readonly number[]) {
  if (!heap.length) return { heap: [], top: null as number | null, swaps: 0 };
  const h = [...heap], top = h[0], last = h.pop()!;
  let swaps = 0;
  if (h.length) {
    h[0] = last;
    for (let i = 0; ;) {
      const l = 2 * i + 1, r = l + 1;
      let big = i;
      if (l < h.length && h[l] > h[big]) big = l;
      if (r < h.length && h[r] > h[big]) big = r;
      if (big === i) break;
      [h[i], h[big]] = [h[big], h[i]]; i = big; swaps++;
    }
  }
  return { heap: h, top, swaps };
}
export const isHeap = (h: readonly number[]) => h.every((x, i) => i === 0 || h[Math.floor((i - 1) / 2)] >= x);
const QUEUE_GOALS = [["climb", "Push a value that climbs all the way to the top."], ["stay", "Push a value that needs no swap at all."], ["seven", "Build a heap of seven values: three full levels."], ["sink", "Pop, and watch the last value sink down at least two levels."]] as const;
export function QueueLabCpp() {
  const [heap, setHeap] = useState<number[]>([8, 5, 7, 1, 3]);
  const [say, setSay] = useState("This is the heap from the lesson. Before you push, say where the new value will end up.");
  const [won, setWon] = useState<Won>(new Set());
  const push = (x: number) => {
    const r = heapPush(heap, x);
    setHeap(r.heap);
    setSay(`${x} starts at place ${heap.length} and swaps ${r.swaps} time${r.swaps === 1 ? "" : "s"} with its parent. It stops at place ${r.heap.indexOf(x)}.`);
    add(setWon, r.swaps > 0 && r.heap[0] === x && heap.length > 0 && "climb");
    add(setWon, r.swaps === 0 && heap.length > 0 && "stay");
    add(setWon, r.heap.length === 7 && "seven");
  };
  const pop = () => {
    const r = heapPop(heap);
    if (r.top === null) { setSay("top() on an empty queue is undefined behaviour. Ask empty() first."); return; }
    setHeap(r.heap);
    setSay(`pop removes ${r.top}. The last value moves to the top and sinks ${r.swaps} level${r.swaps === 1 ? "" : "s"}.${r.heap.length ? ` Now ${r.heap[0]} is on top.` : " The queue is empty."}`);
    add(setWon, r.swaps >= 2 && "sink");
  };
  const levels: number[][] = [];
  heap.forEach((x, i) => { const l = Math.floor(Math.log2(i + 1)); (levels[l] ??= []).push(x); });
  return (
    <section className="box turn lab wide" aria-label="A heap in a vector">
      <div className="head"><span>A heap in a vector</span>{count(won, QUEUE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Push values and pop the top. Every parent stays at least as large as its children.</p>
        <div className="row" role="group" aria-label="Push a value">{[2, 4, 6, 9, 12].map((x) => <button key={x} type="button" className="btn" onClick={() => push(x)} disabled={heap.length >= 15}>push({x})</button>)}</div>
        <div className="row cpa-gap"><button type="button" className="btn" onClick={pop}>pop()</button><button type="button" className="btn" onClick={() => { setHeap([]); setSay("The queue is empty."); }}>Empty it</button></div>
        <p className="mono">The vector:</p>
        <ol className="cpa-cells" start={0} aria-label="The vector, place by place">{heap.map((x, i) => <li key={i} className={i === 0 ? "on" : ""}><small className="muted">{i}</small><br />{x}</li>)}</ol>
        <pre className="cpa-tree" aria-label="The same heap as a tree, level by level">{levels.length ? levels.map((l, i) => `level ${i}: ${l.join("  ")}`).join("\n") : "(empty)"}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={QUEUE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Graphs: Dijkstra's algorithm, step by step ---------- */
export const ROUTE_NAMES = ["Valley", "Lake", "Saddle", "Summit", "Glacier"] as const;
export const ROUTE_CABLES: readonly (readonly [number, number, number])[] = [[0, 1, 6], [0, 2, 15], [1, 2, 5], [1, 3, 20], [2, 3, 7], [3, 4, 4]];
export interface RouteStep { station: number; minutes: number; skipped: boolean; updates: [number, number][]; best: number[]; waiting: [number, number][] }
const FAR = 1_000_000;
/** Dijkstra's algorithm exactly as the example of the lesson: a heap of pairs (minutes, station), smallest first, old entries skipped. */
export function routeSteps(start: number): RouteStep[] {
  const next: [number, number][] = [], steps: RouteStep[] = [];
  const near = ROUTE_NAMES.map((): [number, number][] => []);
  for (const [a, b, m] of ROUTE_CABLES) { near[a].push([b, m]); near[b].push([a, m]); }
  const best = ROUTE_NAMES.map(() => FAR);
  const less = (x: [number, number], y: [number, number]) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);
  const take = () => { next.sort((x, y) => (less(x, y) ? -1 : less(y, x) ? 1 : 0)); return next.shift()!; };
  best[start] = 0; next.push([0, start]);
  while (next.length) {
    const [minutes, station] = take(), updates: [number, number][] = [];
    const skipped = minutes > best[station];
    if (!skipped) for (const [to, m] of near[station]) if (minutes + m < best[to]) { best[to] = minutes + m; updates.push([to, best[to]]); next.push([best[to], to]); }
    steps.push({ station, minutes, skipped, updates, best: [...best], waiting: [...next].sort((x, y) => (less(x, y) ? -1 : 1)) });
  }
  return steps;
}
/** The lines that the demo "updates" prints. */
export const routeLines = (steps: RouteStep[]) => steps.map((s) => s.skipped ? `skip old ${ROUTE_NAMES[s.station]} (${s.minutes})\n` : `take ${ROUTE_NAMES[s.station]} (${s.minutes})\n${s.updates.map(([to, t]) => `    ${ROUTE_NAMES[to]}: now ${t}\n`).join("")}`).join("");
const ROUTE_GOALS = [["end", "Run the search from Valley to the end."], ["better", "Watch a time get better while its station still waits."], ["skip", "See an old entry being skipped."], ["back", "Start at Glacier and find the time to Valley."]] as const;
export function RouteLabCpp() {
  const [start, setStart] = useState(0);
  const [done, setDone] = useState(0);
  const [won, setWon] = useState<Won>(new Set());
  const steps = routeSteps(start), now = done ? steps[done - 1] : null;
  const best = now ? now.best : ROUTE_NAMES.map((_, i) => (i === start ? 0 : FAR));
  const waiting = now ? now.waiting : [[0, start] as [number, number]];
  const taken = new Set(steps.slice(0, done).filter((s) => !s.skipped).map((s) => s.station));
  const step = () => {
    if (done === steps.length) return;
    const s = steps[done], n = done + 1;
    setDone(n);
    add(setWon, s.updates.some(([to]) => steps.slice(0, done).some((p) => p.updates.some(([t]) => t === to))) && "better");
    add(setWon, s.skipped && "skip");
    add(setWon, n === steps.length && start === 0 && "end");
    add(setWon, n === steps.length && start === 4 && "back");
  };
  const say = !now ? `${ROUTE_NAMES[start]} waits with 0 minutes. Before each step, say which station the queue gives next.`
    : now.skipped ? `The queue gives ${ROUTE_NAMES[now.station]} with ${now.minutes}, but its best time is already ${now.best[now.station]}. This entry is old: skip it.`
    : `Take ${ROUTE_NAMES[now.station]} with ${now.minutes} minutes. Its time is final. ${now.updates.length ? `Better times: ${now.updates.map(([to, t]) => `${ROUTE_NAMES[to]} ${t}`).join(", ")}.` : "No neighbour gets a better time."}${done === steps.length ? " The queue is empty: done." : ""}`;
  return (
    <section className="box turn lab wide" aria-label="Dijkstra's algorithm, step by step">
      <div className="head"><span>Dijkstra's algorithm, step by step</span>{count(won, ROUTE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The cables of the lesson. Choose the start, then take one step at a time.</p>
        <div className="row" role="group" aria-label="Start station">{ROUTE_NAMES.map((n, i) => <button key={n} type="button" className="btn" aria-pressed={start === i} onClick={() => { setStart(i); setDone(0); }}>{n}</button>)}</div>
        <div className="row cpa-gap"><button type="button" className="btn" onClick={step} disabled={done === steps.length}>{done === steps.length ? "Done" : "Next step"}</button><button type="button" className="btn" onClick={() => setDone(0)}>Start again</button></div>
        <table className="cpa-table">
          <thead><tr><th scope="col">Station</th><th scope="col">Best time</th><th scope="col">State</th></tr></thead>
          <tbody>{ROUTE_NAMES.map((n, i) => <tr key={n}><th scope="row">{n}</th><td className="mono">{best[i] === FAR ? "far" : best[i]}</td><td>{taken.has(i) ? "final" : best[i] === FAR ? "not reached" : "waiting"}</td></tr>)}</tbody>
        </table>
        <p className="mono">Waiting in the queue: {waiting.length ? waiting.map(([m, s]) => `${ROUTE_NAMES[s]} ${m}`).join(", ") : "nothing"}</p>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={ROUTE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Templates in depth: what the compiler makes ---------- */
export const INSTANCE_LINES = [
  { id: "wind", code: "History<int, 3> wind;", makes: "History<int, 3>" },
  { id: "gate", code: "History<int, 3> gate;", makes: "History<int, 3>" },
  { id: "lake", code: "History<int, 4> lake;", makes: "History<int, 4>" },
  { id: "heat", code: "History<double, 3> heat;", makes: "History<double, 3>" },
  { id: "snow", code: "History<int> snow;", makes: "History<int, 10>" },
  { id: "speed", code: "to_text(62);", makes: "to_text<int>, from the pattern" },
  { id: "door", code: "to_text(true);", makes: "to_text<bool>, your special version" },
  { id: "rain", code: "to_text(2.5);", makes: "to_text<double>, from the pattern" },
] as const;
export type InstanceId = (typeof INSTANCE_LINES)[number]["id"];
/** Every class and function that the chosen lines make, once each, in the order they first appear. */
export const instancesOf = (chosen: readonly InstanceId[]) => [...new Set(INSTANCE_LINES.filter((l) => chosen.includes(l.id)).map((l) => l.makes))];
/** The program that the lab shows, and that the test compiles. */
export const instanceProgram = (chosen: readonly InstanceId[]) => [
  "#include <array>", "#include <string>", "", "template <typename T, std::size_t N = 10>", "class History {", "public:", "    void add(T value) { values_[next_++ % N] = value; }", "", "private:", "    std::array<T, N> values_{};", "    std::size_t next_ = 0;", "};", "",
  "template <typename T>", "std::string to_text(T value) { return std::to_string(value); }", "", "template <>", "std::string to_text<bool>(bool value) { return value ? \"open\" : \"closed\"; }", "",
  "int main() {", ...INSTANCE_LINES.filter((l) => chosen.includes(l.id)).flatMap((l) => l.code.startsWith("History") ? [`    ${l.code}`, `    ${l.code.split(" ").at(-1)!.replace(";", "")}.add(1);`] : [`    ${l.code}`]), "    return 0;", "}",
].join("\n");
const INSTANCE_GOALS = [["share", "Make three History objects with only two classes."], ["default", "Make a class with the default size."], ["special", "Use the special version for bool."], ["four", "Make four different History classes."]] as const;
export function InstanceLabCpp() {
  const [chosen, setChosen] = useState<InstanceId[]>(["wind"]);
  const [won, setWon] = useState<Won>(new Set());
  const made = instancesOf(chosen);
  const toggle = (id: InstanceId) => {
    const next = chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id];
    setChosen(next);
    const m = instancesOf(next), objects = next.filter((x) => INSTANCE_LINES.find((l) => l.id === x)!.code.startsWith("History")).length;
    const classes = m.filter((x) => x.startsWith("History")).length;
    add(setWon, objects === 3 && classes === 2 && "share");
    add(setWon, next.includes("snow") && "default");
    add(setWon, next.includes("door") && "special");
    add(setWon, classes === 4 && "four");
  };
  return (
    <section className="box turn lab wide" aria-label="What the compiler makes">
      <div className="head"><span>What the compiler makes</span>{count(won, INSTANCE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the lines that <span className="mono">main</span> contains. Before each choice, say whether the compiler must write a new class or function.</p>
        <div className="row" role="group" aria-label="Lines in main">{INSTANCE_LINES.map((l) => <button key={l.id} type="button" className="btn mono" aria-pressed={chosen.includes(l.id)} onClick={() => toggle(l.id)}>{l.code}</button>)}</div>
        <p className="mono cpa-gap">The compiler makes {made.length} {made.length === 1 ? "thing" : "things"}:</p>
        <ul className="cpa-cells" aria-live="polite">{made.length ? made.map((m) => <li key={m}>{m}</li>) : <li>nothing</li>}</ul>
        <p className="lab-says">{chosen.length} line{chosen.length === 1 ? "" : "s"}, {made.length} instance{made.length === 1 ? "" : "s"}. Lines with the same arguments share one class.</p>
        <Goals items={INSTANCE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Concepts: which rule does a sensor keep? ---------- */
export type ReadGives = "int" | "double" | "std::string" | "none";
export interface SensorShape { read: ReadGives; name: boolean; offset: boolean }
export const READ_VALUES: Record<Exclude<ReadGives, "none">, string> = { int: "62", double: "-2.5", "std::string": "\"12 cm\"" };
/** The struct that the lab builds. */
export const sensorStruct = (s: SensorShape) => ["struct Probe {", ...(s.read === "none" ? [] : [`    ${s.read} read() const { return ${READ_VALUES[s.read]}; }`]), ...(s.name ? ["    std::string name() const { return \"probe\"; }"] : []), ...(s.offset ? ["    double offset() const { return 0.3; }"] : []), "};"].join("\n");
export function sensorVerdict(s: SensorShape) {
  const readOk = s.read === "int" || s.read === "double";
  const why = s.read === "none" ? "s.read() does not compile: Probe has no read." : s.read === "std::string" ? "s.read() compiles, but a std::string cannot become a double." : !s.name ? "s.name() does not compile: Probe has no name." : "";
  const sensor = readOk && s.name, calibrated = sensor && s.offset;
  return { sensor, calibrated, why, report: calibrated ? "calibrated" : sensor ? "plain" : "none" } as const;
}
export const SENSOR_RULES = `template <typename S>
concept Sensor = requires(const S& s) {
    { s.read() } -> std::convertible_to<double>;
    { s.name() } -> std::convertible_to<std::string>;
};

template <typename S>
concept Calibrated = Sensor<S> && requires(const S& s) {
    { s.offset() } -> std::convertible_to<double>;
};`;
const REQUIRE_GOALS = [["plain", "Build a Probe that is a Sensor, but not Calibrated."], ["calibrated", "Build a Probe that gets the calibrated report."], ["text", "Give read() a type that compiles, but is refused by the rule."], ["offset", "Give the Probe an offset, and still have it refused."]] as const;
export function RequireLabCpp() {
  const [s, setS] = useState<SensorShape>({ read: "int", name: false, offset: false });
  const [won, setWon] = useState<Won>(new Set());
  const v = sensorVerdict(s);
  const change = (part: Partial<SensorShape>) => {
    const n = { ...s, ...part }, r = sensorVerdict(n);
    setS(n);
    add(setWon, r.report === "plain" && "plain");
    add(setWon, r.report === "calibrated" && "calibrated");
    add(setWon, n.read === "std::string" && "text");
    add(setWon, n.offset && !r.calibrated && "offset");
  };
  return (
    <section className="box turn lab wide" aria-label="Which rule does the probe keep?">
      <div className="head"><span>Which rule does the probe keep?</span>{count(won, REQUIRE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Build a sensor type. Before each change, say which version of <span className="mono">report</span> it will get.</p>
        <div className="row" role="group" aria-label="What read() gives">{(["int", "double", "std::string", "none"] as ReadGives[]).map((r) => <button key={r} type="button" className="btn mono" aria-pressed={s.read === r} onClick={() => change({ read: r })}>{r === "none" ? "no read()" : `read() gives ${r}`}</button>)}</div>
        <div className="row cpa-gap">
          <button type="button" className="btn" aria-pressed={s.name} onClick={() => change({ name: !s.name })}>name(): {s.name ? "yes" : "no"}</button>
          <button type="button" className="btn" aria-pressed={s.offset} onClick={() => change({ offset: !s.offset })}>offset(): {s.offset ? "yes" : "no"}</button>
        </div>
        <pre className="cpa-tree" aria-label="The struct">{sensorStruct(s)}</pre>
        <table className="cpa-table"><tbody>
          <tr><th scope="row" className="mono">Sensor&lt;Probe&gt;</th><td className="mono">{String(v.sensor)}</td></tr>
          <tr><th scope="row" className="mono">Calibrated&lt;Probe&gt;</th><td className="mono">{String(v.calibrated)}</td></tr>
          <tr><th scope="row" className="mono">report(Probe{"{}"})</th><td>{v.report === "none" ? "error: no matching function" : `the ${v.report} version`}</td></tr>
        </tbody></table>
        <p className="lab-says" aria-live="polite">{v.why || (v.calibrated ? "Both versions fit, and Calibrated is built from Sensor: the calibrated one wins." : s.offset ? "" : "A Sensor without offset(): only the plain version fits.")}</p>
        <Goals items={REQUIRE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Variadic templates: what a fold becomes ---------- */
export type FoldOp = "+" | "-" | "&&";
export type FoldSide = "right" | "left";
export interface FoldSetup { op: FoldOp; side: FoldSide; start: boolean; values: number[] }
/** The start value that the lab offers for each operator. */
const FOLD_START: Record<FoldOp, number> = { "+": 0, "-": 0, "&&": 1 };
export const foldSource = (f: FoldSetup) => {
  const s = f.op === "&&" ? "true" : "0";
  return f.side === "right" ? (f.start ? `(v ${f.op} ... ${f.op} ${s})` : `(v ${f.op} ...)`) : (f.start ? `(${s} ${f.op} ... ${f.op} v)` : `(... ${f.op} v)`);
};
/** What the compiler writes for the fold, and what it gives, or the error for an empty pack. */
export function foldResult(f: FoldSetup): { text: string; value: number | null } {
  const items = f.values.map(String), op = f.op;
  if (f.start) f.side === "right" ? items.push(op === "&&" ? "true" : "0") : items.unshift(op === "&&" ? "true" : "0");
  if (!items.length) return op === "&&" ? { text: "true", value: 1 } : { text: `error: fold of empty expansion over operator${op}`, value: null };
  const num = (x: string) => (x === "true" ? 1 : Number(x));
  const apply = (a: number, b: number) => (op === "+" ? a + b : op === "-" ? a - b : +(!!a && !!b));
  let text = items[f.side === "right" ? items.length - 1 : 0], value = num(text);
  if (f.side === "right") for (let i = items.length - 2; i >= 0; i--) { text = items.length - 2 === i ? `${items[i]} ${op} ${text}` : `${items[i]} ${op} (${text})`; value = apply(num(items[i]), value); }
  else for (let i = 1; i < items.length; i++) { text = i === 1 ? `${text} ${op} ${items[i]}` : `(${text}) ${op} ${items[i]}`; value = apply(value, num(items[i])); }
  return { text, value };
}
export const FOLD_VALUES = [10, 3, 2, 0] as const;
const FOLD_GOALS = [["error", "Write a fold that does not compile."], ["fixed", "Repair it with a start value, still with no values."], ["sides", "Find values where left and right give different results."], ["andEmpty", "Fold an empty pack with && and no start value."]] as const;
export function FoldLabCpp() {
  const [f, setF] = useState<FoldSetup>({ op: "+", side: "right", start: false, values: [10, 3, 2] });
  const [won, setWon] = useState<Won>(new Set());
  const r = foldResult(f);
  const change = (part: Partial<FoldSetup>) => {
    const n = { ...f, ...part }, res = foldResult(n);
    setF(n);
    add(setWon, res.value === null && "error");
    add(setWon, n.values.length === 0 && n.start && n.op !== "&&" && "fixed");
    add(setWon, foldResult({ ...n, side: "left" }).value !== foldResult({ ...n, side: "right" }).value && "sides");
    add(setWon, n.values.length === 0 && !n.start && n.op === "&&" && "andEmpty");
  };
  return (
    <section className="box turn lab wide" aria-label="What a fold becomes">
      <div className="head"><span>What a fold becomes</span>{count(won, FOLD_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the operator, the side of the dots and the values. Before each change, say what the compiler will write.</p>
        <div className="row" role="group" aria-label="Operator">{(["+", "-", "&&"] as FoldOp[]).map((op) => <button key={op} type="button" className="btn mono" aria-pressed={f.op === op} onClick={() => change({ op })}>{op}</button>)}</div>
        <div className="row cpa-gap" role="group" aria-label="Side and start value">
          <button type="button" className="btn" aria-pressed={f.side === "right"} onClick={() => change({ side: "right" })}>dots on the right</button>
          <button type="button" className="btn" aria-pressed={f.side === "left"} onClick={() => change({ side: "left" })}>dots on the left</button>
          <button type="button" className="btn" aria-pressed={f.start} onClick={() => change({ start: !f.start })}>start value {f.op === "&&" ? "true" : FOLD_START[f.op]}: {f.start ? "on" : "off"}</button>
        </div>
        <div className="row cpa-gap" role="group" aria-label="Values">
          {FOLD_VALUES.map((x) => <button key={x} type="button" className="btn" onClick={() => change({ values: [...f.values, x] })} disabled={f.values.length >= 5}>add {x}</button>)}
          <button type="button" className="btn" onClick={() => change({ values: [] })}>no values</button>
        </div>
        <p className="mono">f({f.values.join(", ")}) with return {foldSource(f)};</p>
        <pre className="out" aria-live="polite">{r.value === null ? r.text : `${r.text}\n= ${f.op === "&&" ? (r.value ? "true" : "false") : r.value}`}</pre>
        <Goals items={FOLD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Type traits: the answers of the compiler ---------- */
export const TRAIT_TYPES = ["int", "bool", "char", "double", "std::string", "const int&", "int*", "Reading", "Named"] as const;
export type TraitType = (typeof TRAIT_TYPES)[number];
export const TRAIT_QUESTIONS = ["std::is_integral_v", "std::is_floating_point_v", "std::is_same_v<T, int>", "std::is_pointer_v", "std::is_trivially_copyable_v"] as const;
/** The answers, row by row in the order of TRAIT_QUESTIONS. The test asks g++ for every one. */
export const TRAIT_ANSWERS: Record<TraitType, readonly [boolean, boolean, boolean, boolean, boolean]> = {
  int: [true, false, true, false, true], bool: [true, false, false, false, true], char: [true, false, false, false, true],
  double: [false, true, false, false, true], "std::string": [false, false, false, false, false], "const int&": [false, false, false, false, false],
  "int*": [false, false, false, true, true], Reading: [false, false, false, false, true], Named: [false, false, false, false, false],
};
export const TRAIT_STRUCTS = "struct Reading {\n    int sensor = 0;\n    double value = 0;\n};\n\nstruct Named {\n    std::string name;\n    double value = 0;\n};";
const TRAIT_GOALS = [["integral", "Find a type that is integral, but is not int."], ["ref", "Find a type that holds an int, and still is_same_v with int says no."], ["address", "Find a type that can be copied byte by byte, although its bytes are only an address."], ["struct", "Find a struct that cannot be copied byte by byte."]] as const;
export function TraitLabCpp() {
  const [t, setT] = useState<TraitType>("int");
  const [shown, setShown] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const a = TRAIT_ANSWERS[t];
  const reveal = () => {
    setShown(true);
    add(setWon, a[0] && !a[2] && "integral");
    add(setWon, t === "const int&" && "ref");
    add(setWon, a[3] && a[4] && "address");
    add(setWon, t === "Named" && "struct");
  };
  return (
    <section className="box turn lab wide" aria-label="Ask the compiler about a type">
      <div className="head"><span>Ask the compiler about a type</span>{count(won, TRAIT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a type. Say the five answers first, then let the compiler answer.</p>
        <div className="row" role="group" aria-label="The type T">{TRAIT_TYPES.map((x) => <button key={x} type="button" className="btn mono" aria-pressed={t === x} onClick={() => { setT(x); setShown(false); }}>{x}</button>)}</div>
        {(t === "Reading" || t === "Named") && <pre className="cpa-tree">{TRAIT_STRUCTS.split("\n\n")[t === "Reading" ? 0 : 1]}</pre>}
        <table className="cpa-table">
          <thead><tr><th scope="col">Question, with T = <span className="mono">{t}</span></th><th scope="col">Answer</th></tr></thead>
          <tbody>{TRAIT_QUESTIONS.map((q, i) => <tr key={q}><th scope="row" className="mono">{q.includes("<") ? q : `${q}<T>`}</th><td className="mono">{shown ? String(a[i]) : "?"}</td></tr>)}</tbody>
        </table>
        <div className="row"><button type="button" className="btn" onClick={reveal} disabled={shown}>Let the compiler answer</button></div>
        <p className="lab-says" aria-live="polite">{!shown ? "Which answers are you sure of?" : t === "bool" || t === "char" ? `${t} is an integral type, like int. A template that asks only is_integral_v treats it as a number.` : t === "const int&" ? "A reference to a const int is not the type int. Remove const and & first, with std::remove_cvref_t." : t === "int*" ? "A pointer is copied byte by byte correctly, but the bytes are only an address: both copies point to the same data." : t === "Named" || t === "std::string" ? "A std::string owns memory on the heap. A byte copy would share it, so the compiler says no." : "These are the answers the compiler gives while compiling."}</p>
        <Goals items={TRAIT_GOALS} won={won} />
      </div>
    </section>
  );
}
