"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Data structures and algorithms". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};
const format = (n: number) => n.toLocaleString("en-US");

/* ---------- Measuring cost: three counters, and a bank that doubles ---------- */
export const BANK_START = 1000;
export const BANK_DOUBLINGS = 10;
/** The looks of a linear search that does not find the number. */
export const linearLooks = (n: number) => n;
/** The most looks of a binary search: it cuts the list in half until nothing is left. */
export function binaryLooks(n: number) {
  let looks = 0;
  for (let rest = n; rest > 0; rest = Math.floor(rest / 2)) looks++;
  return looks;
}
/** Every customer with every other customer, once. */
export const pairLooks = (n: number) => (n * (n - 1)) / 2;
const DOUBLE_GOALS = [["million", "Reach more than a million customers."], ["halve", "Press Halve once, and see what happens to the binary search."], ["pairs", "Make the all-pairs count pass 100 billion."]] as const;

export function DoubleLab() {
  const [k, setK] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const [said, setSaid] = useState("The bank has 1,000 customers. Press Double to give it twice as many.");
  const n = BANK_START * 2 ** k;
  const rows = [
    ["Linear search, worst case", linearLooks],
    ["Binary search, worst case", binaryLooks],
    ["All pairs", pairLooks],
  ] as const;
  const go = (to: number) => {
    const m = BANK_START * 2 ** to;
    setK(to);
    const a = rows.map(([, f]) => f(n)), b = rows.map(([, f]) => f(m));
    setSaid(to > k
      ? `${format(n)} became ${format(m)} customers. Linear search: ${format(a[0])} to ${format(b[0])}, so it doubled. Binary search: ${a[1]} to ${b[1]}, one look more. All pairs: ${format(a[2])} to ${format(b[2])}, about four times as many.`
      : to < k ? `${format(n)} became ${format(m)} customers. Linear search: ${format(a[0])} to ${format(b[0])}. Binary search: ${a[1]} to ${b[1]}, one look less. All pairs: ${format(a[2])} to ${format(b[2])}.`
      : "The bank is back at its first size.");
    add(setWon, [m > 1_000_000 && "million", to < k && "halve", pairLooks(m) > 100_000_000_000 && "pairs"]);
  };
  return (
    <section className="box turn lab" aria-label="A bank that doubles">
      <div className="head"><span>A bank that doubles</span>{count(won, DOUBLE_GOALS)}</div>
      <div className="pad">
        <p className="mono"><b>{format(n)}</b> customers</p>
        <div className="table"><table>
          <thead><tr><th>Method</th><th>Looks</th></tr></thead>
          <tbody>{rows.map(([name, f]) => <tr key={name}><td>{name}</td><td className="mono">{format(f(n))}</td></tr>)}</tbody>
        </table></div>
        <p className="lab-says" aria-live="polite">{said}</p>
        <div className="row">
          <button type="button" className="btn main" disabled={k >= BANK_DOUBLINGS} onClick={() => go(k + 1)}>Double</button>
          <button type="button" className="btn" disabled={k <= 0} onClick={() => go(k - 1)}>Halve</button>
          <button type="button" className="btn quiet" disabled={k === 0} onClick={() => { setK(0); setSaid("The bank is back at 1,000 customers."); }}>Start over</button>
        </div>
        <Goals items={DOUBLE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Sorting: merging two sorted lists, one comparison at a time ---------- */
export const MERGE_PAIRS: readonly (readonly [readonly number[], readonly number[]])[] = [
  [[10, 40, 70], [20, 50, 60]], [[1, 2, 3], [7, 8, 9]], [[7, 8, 9], [1, 2, 3]], [[1, 5, 9], [2, 6, 10]], [[1, 2, 9], [3, 4, 5]], [[3, 3, 3], [3, 3, 3]],
];
export interface Merge { left: readonly number[]; right: readonly number[]; i: number; j: number; out: readonly string[]; comparisons: number }
export const startMerge = (pair: number): Merge => ({ left: MERGE_PAIRS[pair][0], right: MERGE_PAIRS[pair][1], i: 0, j: 0, out: [], comparisons: 0 });
export const mergeDone = (m: Merge) => m.i >= m.left.length && m.j >= m.right.length;
/** One order: compare the two front numbers, and take the smaller one (the left one if they are equal). When one list is empty, copy one number of the other list. No comparison then. */
export function mergeStep(m: Merge): Merge {
  const l = m.i < m.left.length, r = m.j < m.right.length;
  if (l && r) {
    const takeLeft = m.left[m.i] <= m.right[m.j];
    return { ...m, comparisons: m.comparisons + 1, i: m.i + (takeLeft ? 1 : 0), j: m.j + (takeLeft ? 0 : 1), out: [...m.out, String(takeLeft ? m.left[m.i] : m.right[m.j])] };
  }
  if (l) return { ...m, i: m.i + 1, out: [...m.out, String(m.left[m.i])] };
  if (r) return { ...m, j: m.j + 1, out: [...m.out, String(m.right[m.j])] };
  return m;
}
export function mergeAll(pair: number) {
  let m = startMerge(pair);
  while (!mergeDone(m)) m = mergeStep(m);
  return m;
}
const MERGE_GOALS = [["three", "Finish a merge with only 3 comparisons."], ["five", "Finish a merge with 5 comparisons, the most that two lists of 3 numbers can need."], ["equal", "Merge the pair of equal numbers, and see which side is taken first."]] as const;

export function MergeLab() {
  const [pair, setPair] = useState(0);
  const [m, setM] = useState(startMerge(0));
  const [won, setWon] = useState(new Set<string>());
  const [said, setSaid] = useState("Two sorted lists. Press the button to compare the two front numbers (the ones with a frame).");
  const names = MERGE_PAIRS.map(([a, b]) => `${a.join(" ")} | ${b.join(" ")}`);
  const choose = (p: number) => { setPair(p); setM(startMerge(p)); setSaid("A new pair of lists. Compare the fronts."); };
  const step = () => {
    const n = mergeStep(m), both = m.i < m.left.length && m.j < m.right.length;
    setM(n);
    setSaid(both ? `Compared ${m.left[m.i]} and ${m.right[m.j]}: ${n.i > m.i ? `the left ${m.left[m.i]} is smaller or equal, so it goes first.` : `the right ${m.right[m.j]} is smaller, so it goes first.`} That was comparison number ${n.comparisons}.`
      : `One list is empty, so the other one is copied. No comparison is needed. The total stays ${n.comparisons}.`);
    add(setWon, [mergeDone(n) && n.comparisons === 3 && "three", mergeDone(n) && n.comparisons === 5 && "five", mergeDone(n) && pair === 5 && "equal"]);
  };
  const cells = (list: readonly number[], at: number, name: string) => (
    <div className="s-row" role="group" aria-label={name}>
      <span className="muted small">{name}</span>
      {list.map((v, k) => <span key={k} className={`s-cell ${k < at ? "gone" : k === at ? "front" : ""}`}>{v}</span>)}
    </div>
  );
  return (
    <section className="box turn lab" aria-label="Merge lab">
      <div className="head"><span>Merge lab</span>{count(won, MERGE_GOALS)}</div>
      <div className="pad">
        <div className="settings"><label>The two lists <select className="mono" value={pair} onChange={(e) => choose(Number(e.target.value))}>{names.map((x, k) => <option key={k} value={k}>{x}</option>)}</select></label></div>
        {cells(m.left, m.i, "left")}
        {cells(m.right, m.j, "right")}
        <div className="s-row" aria-label="Result"><span className="muted small">result</span>{m.out.map((v, k) => <span key={k} className="s-cell">{v}</span>)}</div>
        <p className="mono">Comparisons: <b>{m.comparisons}</b></p>
        <p className="lab-says" aria-live="polite">{said}</p>
        <div className="row">
          <button type="button" className="btn main" disabled={mergeDone(m)} onClick={step}>{m.i < m.left.length && m.j < m.right.length ? "Compare the fronts" : "Copy the next number"}</button>
          <button type="button" className="btn quiet" onClick={() => choose(pair)}>Start over</button>
        </div>
        <Goals items={MERGE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Trees: insert numbers and watch the shape ---------- */
export type Tree = null | { v: number; l: Tree; r: Tree };
export function treeInsert(t: Tree, v: number): Tree {
  if (!t) return { v, l: null, r: null };
  if (v < t.v) return { ...t, l: treeInsert(t.l, v) };
  if (v > t.v) return { ...t, r: treeInsert(t.r, v) };
  return t;
}
export const treeOf = (values: readonly number[]) => values.reduce<Tree>(treeInsert, null);
export const treeHeight = (t: Tree): number => (t ? 1 + Math.max(treeHeight(t.l), treeHeight(t.r)) : 0);
/** The numbers that a search compares, in order. Its length is the number of looks. */
export function treeSearch(t: Tree, want: number) {
  const path: number[] = [];
  for (let n = t; n; n = want < n.v ? n.l : n.r) {
    path.push(n.v);
    if (n.v === want) return { path, found: true };
  }
  return { path, found: false };
}
export interface Placed { v: number; x: number; depth: number; parent: number | null }
/** x is the place in the in-order walk, so nothing overlaps. */
export function placeTree(t: Tree): Placed[] {
  const out: Placed[] = [];
  const walk = (n: Tree, depth: number, parent: number | null) => {
    if (!n) return;
    walk(n.l, depth + 1, n.v);
    out.push({ v: n.v, x: out.length, depth, parent });
    walk(n.r, depth + 1, n.v);
  };
  walk(t, 0, null);
  return out;
}
export const TREE_PRESETS = { mixed: [50, 30, 70, 20, 40, 60, 80], sorted: [10, 20, 30, 40, 50, 60, 70] } as const;
export const TREE_MAX = 15;
const TREE_GOALS = [["short", "Build a tree with 7 numbers and only 3 levels."], ["chain", "Build a tree with 7 numbers and 7 levels."], ["three", "Search for a number that is in the tree, and find it in exactly 3 looks."]] as const;

export function TreeLab() {
  const [values, setValues] = useState<number[]>([]);
  const [typed, setTyped] = useState("45");
  const [path, setPath] = useState<number[]>([]);
  const [said, setSaid] = useState("The tree is empty. Insert a number, or press a preset.");
  const [won, setWon] = useState(new Set<string>());
  const tree = treeOf(values), placed = placeTree(tree), h = treeHeight(tree);
  const number = Number(typed), valid = Number.isInteger(number) && number >= 1 && number <= 99;
  const judge = (vals: number[], p: number[], found: boolean) => {
    const t = treeOf(vals), hh = treeHeight(t);
    add(setWon, [vals.length === 7 && hh === 3 && "short", vals.length === 7 && hh === 7 && "chain", found && p.length === 3 && "three"]);
  };
  const insert = () => {
    if (!valid) return setSaid("Type a whole number from 1 to 99.");
    if (values.includes(number)) return setSaid(`${number} is in the tree already. Equal numbers are not stored twice, so nothing changes.`);
    if (values.length >= TREE_MAX) return setSaid(`This picture holds ${TREE_MAX} numbers. Clear it to start again.`);
    const before = treeSearch(tree, number).path, next = [...values, number];
    setValues(next); setPath([]);
    setSaid(before.length ? `${number} walked down from the root: ${before.join(", ")}. It was smaller or larger each time, until it met an empty arrow, and there it became a new leaf.` : `${number} is the first number, so it is the root.`);
    judge(next, [], false);
  };
  const search = () => {
    if (!valid) return setSaid("Type a whole number from 1 to 99.");
    const r = treeSearch(tree, number);
    setPath(r.path);
    setSaid(!tree ? "The tree is empty: the search ends with 0 looks." : `${r.found ? "Found" : "Not found"} after ${r.path.length} ${r.path.length === 1 ? "look" : "looks"}: ${r.path.join(", ")}.`);
    judge(values, r.path, r.found);
  };
  const preset = (name: keyof typeof TREE_PRESETS) => {
    const v = [...TREE_PRESETS[name]];
    setValues(v); setPath([]);
    setSaid(name === "mixed" ? "7 numbers, inserted in a mixed order: 50, 30, 70, 20, 40, 60, 80. The tree has 3 levels." : "7 numbers, inserted in increasing order. Each one is larger than all before, so each goes down on the right. The tree has 7 levels.");
    judge(v, [], false);
  };
  const W = Math.max(placed.length, 1) * 40 + 20, H = Math.max(h, 1) * 54 + 20;
  const px = (x: number) => 20 + x * 40, py = (d: number) => 28 + d * 54;
  const at = new Map(placed.map((p) => [p.v, p]));
  return (
    <section className="box turn lab" aria-label="Tree lab">
      <div className="head"><span>Tree lab</span>{count(won, TREE_GOALS)}</div>
      <div className="pad">
        <svg className="tree-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={values.length ? `A tree of ${values.length} numbers with ${h} levels. Inserted in this order: ${values.join(", ")}.` : "An empty tree."}>
          {placed.map((p) => p.parent !== null && <line key={`l${p.v}`} x1={px(at.get(p.parent)!.x)} y1={py(at.get(p.parent)!.depth)} x2={px(p.x)} y2={py(p.depth)} />)}
          {placed.map((p) => <g key={p.v} className={path.includes(p.v) ? "on" : ""}><circle cx={px(p.x)} cy={py(p.depth)} r="16" /><text x={px(p.x)} y={py(p.depth) + 5} textAnchor="middle">{p.v}</text></g>)}
        </svg>
        <p className="mono">{values.length} {values.length === 1 ? "number" : "numbers"}, {h} {h === 1 ? "level" : "levels"}</p>
        <p className="lab-says" aria-live="polite">{said}</p>
        <div className="settings">
          <label>A number from 1 to 99 <input className="mono" type="number" min={1} max={99} value={typed} onChange={(e) => setTyped(e.target.value)} /></label>
        </div>
        <div className="row">
          <button type="button" className="btn main" onClick={insert}>Insert</button>
          <button type="button" className="btn" onClick={search}>Search</button>
          <button type="button" className="btn" onClick={() => preset("mixed")}>Preset: mixed order</button>
          <button type="button" className="btn" onClick={() => preset("sorted")}>Preset: in order</button>
          <button type="button" className="btn quiet" onClick={() => { setValues([]); setPath([]); setSaid("The tree is empty."); }}>Clear</button>
        </div>
        <Goals items={TREE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Hash tables: buckets with chains ---------- */
export interface HashTable { size: number; buckets: readonly (readonly number[])[] }
export const hashNew = (size: number): HashTable => ({ size, buckets: Array.from({ length: size }, () => []) });
export const hashIndex = (key: number, size: number) => key % size;
/** Puts the key at the front of its chain, like table_put. */
export function hashPut(t: HashTable, key: number): HashTable {
  const i = hashIndex(key, t.size);
  return { size: t.size, buckets: t.buckets.map((b, k) => (k === i ? [key, ...b] : b)) };
}
/** The looks of a search: the entries that are compared. */
export function hashGet(t: HashTable, key: number) {
  const chain = t.buckets[hashIndex(key, t.size)], at = chain.indexOf(key);
  return { found: at >= 0, looks: at >= 0 ? at + 1 : chain.length, bucket: hashIndex(key, t.size) };
}
/** Doubles the buckets: old buckets from 0 upwards, each chain from its front, every entry to the front of its new chain. */
export function hashGrow(t: HashTable): HashTable {
  const size = t.size * 2, buckets: number[][] = Array.from({ length: size }, () => []);
  for (const chain of t.buckets) for (const key of chain) buckets[hashIndex(key, size)].unshift(key);
  return { size, buckets };
}
export const hashCount = (t: HashTable) => t.buckets.reduce((n, b) => n + b.length, 0);
export const hashLongest = (t: HashTable) => Math.max(0, ...t.buckets.map((b) => b.length));
export const HASH_START = 7;
export const HASH_MAX_SIZE = 28;
const HASH_GOALS = [["collide", "Put two numbers into the same bucket."], ["long", "Make a chain of 4 numbers."], ["split", "Double the buckets, and see a chain become shorter."], ["three", "Search for a number that needs exactly 3 looks."]] as const;

export function HashLab() {
  const [t, setT] = useState<HashTable>(hashNew(HASH_START));
  const [typed, setTyped] = useState("101");
  const [lit, setLit] = useState<{ bucket: number; looks: number } | null>(null);
  const [said, setSaid] = useState("The table has 7 buckets, and the bucket of a number is number % 7. Insert some numbers.");
  const [won, setWon] = useState(new Set<string>());
  const key = Number(typed), valid = Number.isInteger(key) && key >= 1 && key <= 9999;
  const judge = (n: HashTable, before: HashTable | null, looks: number) => add(setWon, [hashLongest(n) >= 2 && "collide", hashLongest(n) >= 4 && "long", !!before && hashLongest(n) < hashLongest(before) && "split", looks === 3 && "three"]);
  const put = () => {
    if (!valid) return setSaid("Type a whole number from 1 to 9999.");
    if (t.buckets.some((b) => b.includes(key))) return setSaid(`${key} is in the table already.`);
    if (hashCount(t) >= 24) return setSaid("This picture holds 24 numbers. Press Start over.");
    const n = hashPut(t, key), i = hashIndex(key, t.size), len = n.buckets[i].length;
    setT(n); setLit(null);
    setSaid(`${key} % ${t.size} = ${i}, so ${key} goes to bucket ${i}.${len > 1 ? ` The bucket had ${len - 1} ${len === 2 ? "number" : "numbers"} already: this is a collision. The new number goes in front of the chain.` : " The bucket was empty."}`);
    judge(n, null, 0);
  };
  const get = () => {
    if (!valid) return setSaid("Type a whole number from 1 to 9999.");
    const r = hashGet(t, key);
    setLit({ bucket: r.bucket, looks: r.looks });
    setSaid(`${key} % ${t.size} = ${r.bucket}. ${r.found ? "Found" : "Not found"} after ${r.looks} ${r.looks === 1 ? "look" : "looks"}${r.looks === 0 ? ": the bucket is empty" : ""}.`);
    judge(t, null, r.found ? r.looks : 0);
  };
  const grow = () => {
    const n = hashGrow(t);
    setT(n); setLit(null);
    setSaid(`The table has ${n.size} buckets now. Every number was put in again, with number % ${n.size}. The longest chain went from ${hashLongest(t)} to ${hashLongest(n)}.`);
    judge(n, t, 0);
  };
  return (
    <section className="box turn lab" aria-label="Hash lab">
      <div className="head"><span>Hash lab</span>{count(won, HASH_GOALS)}</div>
      <div className="pad">
        <ol className="buckets" aria-label="Buckets">
          {t.buckets.map((chain, b) => (
            <li key={b} className={lit?.bucket === b ? "on" : ""}>
              <span className="mono small">{b}</span>
              <span className="chain">{chain.length ? chain.map((k, j) => <span key={k} className="s-cell">{k}{j < chain.length - 1 ? <span className="sr"> then</span> : null}</span>) : <span className="muted small">empty</span>}</span>
            </li>
          ))}
        </ol>
        <p className="mono">{hashCount(t)} numbers, {t.size} buckets, load factor {(hashCount(t) / t.size).toFixed(1)}</p>
        <p className="lab-says" aria-live="polite">{said}</p>
        <div className="settings"><label>A number from 1 to 9999 <input className="mono" type="number" min={1} max={9999} value={typed} onChange={(e) => setTyped(e.target.value)} /></label></div>
        <div className="row">
          <button type="button" className="btn main" onClick={put}>Insert</button>
          <button type="button" className="btn" onClick={get}>Search</button>
          <button type="button" className="btn" disabled={t.size >= HASH_MAX_SIZE} onClick={grow}>Double the buckets</button>
          <button type="button" className="btn quiet" onClick={() => { setT(hashNew(HASH_START)); setLit(null); setSaid("The table is empty again, with 7 buckets."); }}>Start over</button>
        </div>
        <Goals items={HASH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Heaps: push and pop in an array ---------- */
export const heapParent = (i: number) => Math.floor((i - 1) / 2);
/** Puts the value at the end and moves it up. swaps counts the swaps, like the C program. */
export function heapPush(items: readonly number[], value: number) {
  const a = [...items, value];
  let i = a.length - 1, swaps = 0;
  while (i > 0 && a[i] < a[heapParent(i)]) { [a[i], a[heapParent(i)]] = [a[heapParent(i)], a[i]]; i = heapParent(i); swaps++; }
  return { items: a, swaps, at: i };
}
/** Takes the root, moves the last element to the root and sinks it. The smaller child (the left one if equal) moves up. */
export function heapPop(items: readonly number[]) {
  if (!items.length) return null;
  const a = [...items], top = a[0], last = a.pop()!;
  let swaps = 0;
  if (a.length) {
    a[0] = last;
    let i = 0;
    while (2 * i + 1 < a.length) {
      let c = 2 * i + 1;
      if (c + 1 < a.length && a[c + 1] < a[c]) c++;
      if (a[c] >= a[i]) break;
      [a[i], a[c]] = [a[c], a[i]]; i = c; swaps++;
    }
  }
  return { top, items: a, swaps, last };
}
const HEAP_GOALS = [["root", "Push a number that is smaller than all others, and watch it climb to the root."], ["sink", "Take the smallest, and see the last number sink down with 2 or more swaps."], ["sorted", "Take the smallest 5 times in a row: the numbers come out in increasing order."]] as const;
export const HEAP_MAX = 15;

export function HeapDesk() {
  const [items, setItems] = useState<number[]>([]);
  const [out, setOut] = useState<number[]>([]);
  const [typed, setTyped] = useState("12");
  const [said, setSaid] = useState("The heap is empty. Push some numbers. The smallest one always rises to the top.");
  const [won, setWon] = useState(new Set<string>());
  const v = Number(typed), valid = Number.isInteger(v) && v >= 1 && v <= 99;
  const push = () => {
    if (!valid) return setSaid("Type a whole number from 1 to 99.");
    if (items.length >= HEAP_MAX) return setSaid(`This picture holds ${HEAP_MAX} numbers. Take some out first.`);
    const r = heapPush(items, v);
    setItems(r.items);
    setSaid(r.swaps ? `${v} went to the end, place ${items.length}. It was smaller than its parent, so it moved up ${r.swaps} ${r.swaps === 1 ? "level" : "levels"}, to place ${r.at}.` : `${v} went to the end, place ${items.length}. Its parent is not larger, so it stays.`);
    add(setWon, [r.at === 0 && items.length >= 3 && "root"]);
  };
  const pop = () => {
    const r = heapPop(items);
    if (!r) return setSaid("The heap is empty: there is nothing to take.");
    const next = [...out, r.top];
    setItems(r.items); setOut(next);
    setSaid(`${r.top} was at the root, and it is out. The last number, ${r.last}, took the empty root place and sank ${r.swaps} ${r.swaps === 1 ? "level" : "levels"}, always swapping with the smaller child.`);
    const run = next.slice(-5);
    add(setWon, [r.swaps >= 2 && "sink", run.length === 5 && run.every((x, k) => k === 0 || run[k - 1] <= x) && "sorted"]);
  };
  const levels = Math.max(1, Math.floor(Math.log2(Math.max(items.length, 1))) + 1), W = 480, H = levels * 54 + 14;
  const pos = (i: number) => { const d = Math.floor(Math.log2(i + 1)), k = i + 1 - 2 ** d; return { x: ((k + 0.5) / 2 ** d) * W, y: 28 + d * 54 }; };
  return (
    <section className="box turn lab" aria-label="Heap desk">
      <div className="head"><span>Heap desk</span>{count(won, HEAP_GOALS)}</div>
      <div className="pad">
        <svg className="tree-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={items.length ? `A min-heap with the array ${items.join(", ")}.` : "An empty heap."}>
          {items.map((_, i) => i > 0 && <line key={`l${i}`} x1={pos(heapParent(i)).x} y1={pos(heapParent(i)).y} x2={pos(i).x} y2={pos(i).y} />)}
          {items.map((x, i) => <g key={i} className={i === 0 ? "on" : ""}><circle cx={pos(i).x} cy={pos(i).y} r="16" /><text x={pos(i).x} y={pos(i).y + 5} textAnchor="middle">{x}</text></g>)}
        </svg>
        <div className="s-row" role="group" aria-label="The array"><span className="muted small">array</span>{items.map((x, i) => <span key={i} className="s-cell">{x}<small className="muted"> {i}</small></span>)}</div>
        <div className="s-row" role="group" aria-label="Taken out"><span className="muted small">taken out</span>{out.map((x, i) => <span key={i} className="s-cell gone">{x}</span>)}</div>
        <p className="lab-says" aria-live="polite">{said}</p>
        <div className="settings"><label>A number from 1 to 99 <input className="mono" type="number" min={1} max={99} value={typed} onChange={(e) => setTyped(e.target.value)} /></label></div>
        <div className="row">
          <button type="button" className="btn main" onClick={push}>Push</button>
          <button type="button" className="btn" onClick={pop}>Take the smallest</button>
          <button type="button" className="btn" onClick={() => { const v2 = [40, 25, 60, 10, 35, 50, 30].reduce<number[]>((a, x) => heapPush(a, x).items, []); setItems(v2); setOut([]); setSaid("Seven numbers were pushed: 40, 25, 60, 10, 35, 50, 30."); }}>Preset</button>
          <button type="button" className="btn quiet" onClick={() => { setItems([]); setOut([]); setSaid("The heap is empty."); }}>Start over</button>
        </div>
        <Goals items={HEAP_GOALS} won={won} />
      </div>
    </section>
  );
}
