"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Memory you control". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Growing arrays: one more place, or twice the room ---------- */
export const STRATEGIES = ["plus-one", "double"] as const;
export type Strategy = (typeof STRATEGIES)[number];
export interface Growth { size: number; capacity: number; grows: number; copies: number }
export const NO_ROOM: Growth = { size: 0, capacity: 0, grows: 0, copies: 0 };
/** Adds one element. When the block is full, realloc is called; in the worst case it copies every element that is already stored. */
export function addOne(g: Growth, s: Strategy): Growth {
  if (g.size < g.capacity) return { ...g, size: g.size + 1 };
  const capacity = s === "double" ? Math.max(1, g.capacity * 2) : g.capacity + 1;
  return { size: g.size + 1, capacity, grows: g.grows + 1, copies: g.copies + g.size };
}
export const addMany = (g: Growth, s: Strategy, n: number) => Array.from({ length: n }).reduce<Growth>((x) => addOne(x, s), g);
const STRATEGY_SAY = { "plus-one": "one more place", double: "twice the room" } as const;
const GROW_GOALS = [["three", "Make the block grow three times."], ["fast", "Store 1,000 customers with fewer than 15 calls to realloc."], ["slow", "Store 1,000 customers with the other way of growing, and compare the copies."], ["empty", "Find a moment when almost half of the room is empty."]] as const;
const n = (x: number) => x.toLocaleString("en-US");

export function GrowLab() {
  const [s, setS] = useState<Strategy>("double");
  const [g, setG] = useState<Growth>(NO_ROOM);
  const [won, setWon] = useState(new Set<string>());
  const [say, setSay] = useState("The list is empty: no block yet, size 0, room for 0.");
  const grow = (k: number) => {
    const next = addMany(g, s, k);
    setG(next);
    const calls = next.grows - g.grows;
    setSay(calls === 0 ? `There was room. ${k === 1 ? "The new customer goes" : "They go"} into free places, and nothing is copied.`
      : `realloc was called ${calls === 1 ? "once" : `${n(calls)} times`}. In the worst case it had to move every stored value each time: ${n(next.copies - g.copies)} copies for these ${n(k)} ${k === 1 ? "customer" : "customers"}.`);
    add(setWon, [next.grows >= 3 && "three", next.size >= 1000 && s === "double" && next.grows < 15 && "fast", next.size >= 1000 && s === "plus-one" && "slow",
      s === "double" && next.capacity >= 8 && next.size === next.capacity / 2 + 1 && "empty"]);
  };
  const pick = (x: Strategy) => { setS(x); setG(NO_ROOM); setSay(`New list. When it is full, it will grow by ${STRATEGY_SAY[x]}.`); };
  const used = g.capacity ? Math.round((g.size / g.capacity) * 100) : 0;
  return (
    <section className="box turn lab" aria-label="Growing lab">
      <div className="head"><span>Growing lab</span>{count(won, GROW_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="When the block is full, grow by">
          {STRATEGIES.map((x) => <button key={x} type="button" className="btn" aria-pressed={s === x} onClick={() => pick(x)}>{STRATEGY_SAY[x]}</button>)}
        </div>
        <div className="grow-bar" role="img" aria-label={`${g.size} of ${g.capacity} places used`}><span style={{ width: `${used}%` }} /></div>
        <dl className="grow-numbers">
          <div><dt>size</dt><dd>{n(g.size)}</dd></div>
          <div><dt>capacity</dt><dd>{n(g.capacity)}</dd></div>
          <div><dt>calls to realloc</dt><dd>{n(g.grows)}</dd></div>
          <div><dt>copies, at most</dt><dd>{n(g.copies)}</dd></div>
        </dl>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row">
          <button type="button" className="btn main" disabled={g.size >= 100000} onClick={() => grow(1)}>Add 1</button>
          <button type="button" className="btn" disabled={g.size >= 100000} onClick={() => grow(100)}>Add 100</button>
          <button type="button" className="btn quiet" onClick={() => pick(s)}>Start over</button>
        </div>
        <Goals items={GROW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The heap: two pointers, blocks, and what the guard says ---------- */
export const HEAP_ORDERS = ["p = malloc(sizeof *p);", "q = p;", "*p = 7;", 'printf("%d", *q);', "free(p);", "free(q);", "p = NULL;"] as const;
export type HeapOrder = (typeof HEAP_ORDERS)[number];
export interface Block { alive: boolean; value: number | null }
export interface Heap { blocks: Block[]; p: number | null; q: number | null; out: string }
export const HEAP_START: Heap = { blocks: [], p: null, q: null, out: "" };
export type HeapError = "use-after-free" | "double-free" | "null-pointer";
/** What the guard shows for a value that nobody stored: AddressSanitizer fills every new block with the byte 0xbe. */
export const LEFTOVER = -1094795586;
export function heapStep(h: Heap, o: HeapOrder): { heap: Heap; error?: HeapError } {
  const blocks = h.blocks.map((b) => ({ ...b }));
  const at = (x: number | null): HeapError | Block => (x === null ? "null-pointer" : blocks[x].alive ? blocks[x] : "use-after-free");
  if (o === "p = malloc(sizeof *p);") return { heap: { ...h, blocks: [...blocks, { alive: true, value: null }], p: blocks.length } };
  if (o === "q = p;") return { heap: { ...h, q: h.p } };
  if (o === "p = NULL;") return { heap: { ...h, p: null } };
  if (o === "*p = 7;" || o === 'printf("%d", *q);') {
    const b = at(o === "*p = 7;" ? h.p : h.q);
    if (typeof b === "string") return { heap: h, error: b };
    if (o === "*p = 7;") b.value = 7;
    return { heap: { ...h, blocks, out: o === "*p = 7;" ? h.out : h.out + String(b.value ?? LEFTOVER) } };
  }
  const x = o === "free(p);" ? h.p : h.q;
  if (x === null) return { heap: h };
  if (!blocks[x].alive) return { heap: h, error: "double-free" };
  blocks[x].alive = false;
  return { heap: { ...h, blocks } };
}
/** Blocks that are still reserved, and those of them that no pointer leads to. */
export const reserved = (h: Heap) => h.blocks.filter((b) => b.alive).length;
export const lost = (h: Heap) => h.blocks.filter((b, i) => b.alive && h.p !== i && h.q !== i).length;

const HEAP_GOALS = {
  ownership: [["clean", "End the program with every block freed, and no error."], ["lost", "Lose a block: it is still reserved, but no pointer leads to it."], ["leak", "End the program with a leak."], ["null", "Call free on a pointer that holds NULL."]],
  bugs: [["uaf", "Read through q after the block was freed through p."], ["double", "Free the same block twice."], ["leftover", "Print a value that nobody stored."], ["safe", "Free a block, then call free(p) again without any harm."]],
} as const;
const ERROR_SAY: Record<HeapError, string> = {
  "use-after-free": "The guard stops the program: heap-use-after-free. The block was given back, and the pointer still holds its old address.",
  "double-free": "The guard stops the program: attempting double-free. This block was already given back.",
  "null-pointer": "The pointer holds NULL, so there is no place to go to. The program stops.",
};

export function HeapLab({ focus = "bugs" }: { focus?: keyof typeof HEAP_GOALS }) {
  const goals = HEAP_GOALS[focus];
  const [h, setH] = useState<Heap>(HEAP_START);
  const [stop, setStop] = useState<string | null>(null);
  const [say, setSay] = useState("p and q are NULL, and there is no block yet.");
  const [won, setWon] = useState(new Set<string>());
  const run = (o: HeapOrder) => {
    const r = heapStep(h, o);
    if (r.error) {
      setStop(ERROR_SAY[r.error]); setSay("");
      return add(setWon, [r.error === "use-after-free" && o.startsWith("printf") && "uaf", r.error === "double-free" && "double"]);
    }
    const next = r.heap, freed = o.startsWith("free") ? (o === "free(p);" ? h.p : h.q) : null;
    setH(next);
    setSay(o.startsWith("free") ? freed === null ? "free(NULL) does nothing at all. That is allowed." : `Block ${freed + 1} is given back. ${o === "free(p);" ? "p" : "q"} still holds its address.`
      : o.startsWith("printf") ? next.out.endsWith(String(LEFTOVER)) ? `Nobody stored a value in this block. The guard filled it with a pattern, so you see ${LEFTOVER}. Without the guard, you would see some other leftover, maybe even a believable one.` : "The value is printed."
      : o.startsWith("p = m") ? `malloc hands out block ${next.p! + 1}. Its place holds no value yet.${lost(next) > lost(h) ? " The block that p pointed to before is still reserved, and now nothing leads to it." : ""}`
      : lost(next) > lost(h) ? "Now no pointer leads to a block that is still reserved. Nobody can free it any more." : "Done.");
    add(setWon, [lost(next) > 0 && "lost", (o === "free(p);" && h.p === null) || (o === "free(q);" && h.q === null) ? "null" : false,
      next.out.endsWith(String(LEFTOVER)) && next.out.length > h.out.length && "leftover",
      o === "free(p);" && h.p === null && h.blocks.some((b) => !b.alive) && "safe"]);
  };
  const end = () => {
    const left = reserved(h);
    setStop(left ? `The program ends, and ${left} ${left === 1 ? "block is" : "blocks are"} still reserved: a leak. Here the system takes the memory back at the end. In a program that runs for months, it does not end.` : h.blocks.length ? "The program ends, and every block was given back. Clean." : "The program ends. It never asked for memory, so there was nothing to free.");
    setSay("");
    add(setWon, [left > 0 && "leak", left === 0 && h.blocks.length > 0 && "clean"]);
  };
  const arrow = (x: number | null) => (x === null ? "NULL" : `block ${x + 1}${h.blocks[x].alive ? "" : " (freed)"}`);
  return (
    <section className="box turn lab" aria-label="Heap lab">
      <div className="head"><span>Heap lab</span>{count(won, goals)}</div>
      <div className="pad">
        <div className="heap-view">
          <div className="heap-pointers" aria-label="Pointers">
            <p><code>p</code> → <span className="mono">{arrow(h.p)}</span></p>
            <p><code>q</code> → <span className="mono">{arrow(h.q)}</span></p>
          </div>
          <ul className="heap-blocks" aria-label="Blocks on the heap">
            {h.blocks.length === 0 && <li className="none">no blocks yet</li>}
            {h.blocks.map((b, i) => <li key={i} className={!b.alive ? "freed" : h.p !== i && h.q !== i ? "lost" : ""}>
              <b>block {i + 1}</b> <span className="mono">{b.alive ? b.value ?? "?" : "freed"}</span>{b.alive && h.p !== i && h.q !== i && <small> lost</small>}
            </li>)}
          </ul>
        </div>
        {h.out && <pre tabIndex={0} className="out" role="group" aria-label="Screen">{h.out}</pre>}
        <p className="lab-says" aria-live="polite">{stop ?? say}</p>
        <div className="moves" role="group" aria-label="Orders">
          {HEAP_ORDERS.map((o) => <button key={o} type="button" className="btn mono" disabled={!!stop || (o === HEAP_ORDERS[0] && h.blocks.length >= 6)} onClick={() => run(o)}>{o}</button>)}
          <button type="button" className="btn mono" disabled={!!stop} onClick={end}>return 0;</button>
        </div>
        <button type="button" className="btn quiet" onClick={() => { setH(HEAP_START); setStop(null); setSay("p and q are NULL, and there is no block yet."); }}>Start over</button>
        <Goals items={goals} won={won} />
      </div>
    </section>
  );
}
