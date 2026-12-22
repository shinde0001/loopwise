"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "How memory works inside". The rules are exported, so they can be tested. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- The stack and the heap: calls, returns, blocks (a model) ---------- */
export const STACK_SLOTS = 8;
export const HEAP_MAX = 5;
export const FUNCS = [{ name: "fee_for", size: 1 }, { name: "report", size: 2 }, { name: "load_day", size: 3 }] as const;
export interface Frame { name: string; size: number; owns: number[] }
export interface Stack { frames: Frame[]; live: number[]; lost: number[]; handed: number[]; next: number }
export type Act = { t: "call"; fn: number } | { t: "ret" } | { t: "malloc" } | { t: "hand" } | { t: "free" };
export type Ev = "ok" | "overflow" | "leak" | "kept" | "refused" | "nothing";
export const STACK_START: Stack = { frames: [{ name: "main", size: 1, owns: [] }], live: [], lost: [], handed: [], next: 1 };
export const usedSlots = (s: Stack) => s.frames.reduce((a, f) => a + f.size, 0);

/** One order of the model. A refused order changes nothing. */
export function act(s: Stack, a: Act): { s: Stack; ev: Ev } {
  const top = s.frames[s.frames.length - 1];
  if (a.t === "call") {
    const f = FUNCS[a.fn];
    if (usedSlots(s) + f.size > STACK_SLOTS) return { s, ev: "overflow" };
    return { s: { ...s, frames: [...s.frames, { name: f.name, size: f.size, owns: [] }] }, ev: "ok" };
  }
  if (a.t === "ret") {
    if (s.frames.length === 1) return { s, ev: "nothing" };
    const lostNow = top.owns.filter((b) => s.live.includes(b));
    const frames = s.frames.slice(0, -1);
    const n = { ...s, frames, live: s.live, lost: [...s.lost, ...lostNow] };
    if (lostNow.length) return { s: n, ev: "leak" };
    const kept = s.handed.some((b) => s.live.includes(b) && frames.some((f) => f.owns.includes(b)));
    return { s: n, ev: kept ? "kept" : "ok" };
  }
  if (a.t === "malloc") {
    if (s.live.length >= HEAP_MAX) return { s, ev: "refused" };
    const frames = s.frames.map((f) => (f === top ? { ...f, owns: [...f.owns, s.next] } : f));
    return { s: { ...s, frames, live: [...s.live, s.next], next: s.next + 1 }, ev: "ok" };
  }
  if (!top.owns.length) return { s, ev: "nothing" };
  const block = top.owns[top.owns.length - 1];
  if (a.t === "free") {
    const frames = s.frames.map((f) => (f === top ? { ...f, owns: f.owns.slice(0, -1) } : f));
    return { s: { ...s, frames, live: s.live.filter((b) => b !== block) }, ev: "ok" };
  }
  if (s.frames.length < 2) return { s, ev: "nothing" };
  const below = s.frames[s.frames.length - 2];
  const frames = s.frames.map((f) => (f === top ? { ...f, owns: f.owns.slice(0, -1) } : f === below ? { ...f, owns: [...f.owns, block] } : f));
  return { s: { ...s, frames, handed: [...s.handed, block] }, ev: "ok" };
}
export const heapClean = (s: Stack) => s.next > 1 && s.live.length === 0 && s.lost.length === 0 && s.frames.length === 1;
const STACK_GOALS = [["overflow", "Make the stack run out of room."], ["leak", "Lose a heap block: return before you free it."], ["kept", "Let a block outlive the function that made it, with its address safe in the caller."], ["clean", "Use the heap, and come back to main with nothing left over."]] as const;
const SAYS: Record<Ev, string> = {
  ok: "Done. Frames are added and removed at the top, in this order only.",
  overflow: "There is no room for this frame. In a real program the stack would be full, and the program would be stopped (AddressSanitizer calls it stack-overflow).",
  leak: "The function ended, and the frame with the only address of the block was removed. The block is still taken, but nobody can reach it or free it. This is a leak.",
  kept: "The function ended, but its block lives on, because the address was handed to the caller before. A heap block belongs to the program, not to a function.",
  refused: "This model has room for five heap blocks. Free one first.",
  nothing: "Nothing to do here: main cannot return in this model, or the top frame has no block.",
};

export function StackLab() {
  const [s, setS] = useState<Stack>(STACK_START);
  const [ev, setEv] = useState<Ev>("ok");
  const [won, setWon] = useState(new Set<string>());
  const run = (a: Act) => {
    const r = act(s, a);
    setS(r.s); setEv(r.ev);
    add(setWon, [r.ev === "overflow" && "overflow", r.ev === "leak" && "leak", r.ev === "kept" && "kept", heapClean(r.s) && "clean"]);
  };
  const top = s.frames[s.frames.length - 1];
  return (
    <section className="box turn lab" aria-label="Stack and heap lab">
      <div className="head"><span>Stack and heap lab (a model)</span>{count(won, STACK_GOALS)}</div>
      <div className="pad">
        <div className="sk-cols">
          <div>
            <p className="mono small">stack: {usedSlots(s)} of {STACK_SLOTS} slots</p>
            <ol className="sk-stack" aria-label="Stack, top first">
              {[...s.frames].reverse().map((f, i) => (
                <li key={s.frames.length - i} className={i === 0 ? "top" : ""}>
                  <b>{f.name}()</b> <span aria-label={`${f.size} slots`}>{"■".repeat(f.size)}</span>
                  {f.owns.length > 0 && <small> holds {f.owns.map((b) => `#${b}`).join(", ")}</small>}
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="mono small">heap: {s.live.length} blocks taken</p>
            <ul className="sk-heap" aria-label="Heap blocks">
              {s.live.map((b) => <li key={b} className={s.lost.includes(b) ? "lost" : ""}>block #{b}{s.lost.includes(b) ? " (nobody has its address)" : ""}</li>)}
              {s.live.length === 0 && <li className="free">empty</li>}
            </ul>
          </div>
        </div>
        <p className="lab-says" aria-live="polite">{SAYS[ev]}</p>
        <div className="row" role="group" aria-label="Orders">
          {FUNCS.map((f, i) => <button key={f.name} type="button" className="btn" onClick={() => run({ t: "call", fn: i })}>call {f.name}() ({f.size})</button>)}
          <button type="button" className="btn main" disabled={s.frames.length === 1} onClick={() => run({ t: "ret" })}>return</button>
        </div>
        <div className="row" role="group" aria-label="Heap orders">
          <button type="button" className="btn" onClick={() => run({ t: "malloc" })}>malloc in {top.name}()</button>
          <button type="button" className="btn" disabled={!top.owns.length} onClick={() => run({ t: "free" })}>free its last block</button>
          <button type="button" className="btn" disabled={!top.owns.length || s.frames.length < 2} onClick={() => run({ t: "hand" })}>return the address to the caller</button>
          <button type="button" className="btn quiet" onClick={() => { setS(STACK_START); setEv("ok"); }}>Start again</button>
        </div>
        <Goals items={STACK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Arena: a bump allocator in a row of bytes ---------- */
export const ARENA_BYTES = 32;
export const KINDS = { char: { size: 1, align: 1 }, int: { size: 4, align: 4 }, double: { size: 8, align: 8 }, record: { size: 12, align: 4 } } as const;
export type Kind = keyof typeof KINDS;
/** The next multiple of `align` that is not smaller than `n`. `align` must be a power of two. */
export const alignUp = (n: number, align: number) => (n + align - 1) & ~(align - 1);
export interface Placed { kind: Kind; at: number }
export interface Arena { used: number; placed: Placed[] }
export const ARENA_START: Arena = { used: 0, placed: [] };
/** Like arena_alloc in the lesson: null when the block does not fit. */
export function place(a: Arena, kind: Kind): Arena | null {
  const { size, align } = KINDS[kind];
  const at = alignUp(a.used, align);
  if (at + size > ARENA_BYTES) return null;
  return { used: at + size, placed: [...a.placed, { kind, at }] };
}
export const wasted = (a: Arena) => a.used - a.placed.reduce((x, p) => x + KINDS[p.kind].size, 0);
const ARENA_GOALS = [["pad", "Make the arena skip at least 6 bytes to keep an object aligned."], ["order", "Store a double and two chars without wasting a single byte."], ["full", "Ask for a block that does not fit, and get NULL."], ["again", "Reset the arena, and fill it again."]] as const;

export function ArenaLab() {
  const [a, setA] = useState<Arena>(ARENA_START);
  const [say, setSay] = useState("The arena is empty: used is 0, and every byte is free. Choose what to store.");
  const [resets, setResets] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const store = (k: Kind) => {
    const n = place(a, k);
    if (!n) { setSay(`arena_alloc returns NULL: ${KINDS[k].size} bytes do not fit behind used = ${a.used}. Nothing changes, and nothing was written.`); add(setWon, ["full"]); return; }
    const gap = n.placed[n.placed.length - 1].at - a.used;
    setA(n);
    setSay(gap ? `A ${k} must start at a multiple of ${KINDS[k].align}. used was ${a.used}, so ${gap} byte${gap > 1 ? "s were" : " was"} skipped. The ${k} starts at byte ${n.placed[n.placed.length - 1].at}.` : `The ${k} starts at byte ${n.placed[n.placed.length - 1].at}, exactly at used. Nothing was skipped.`);
    const kinds = n.placed.map((p) => p.kind).sort().join();
    add(setWon, [wasted(n) >= 6 && "pad", n.placed.length === 3 && kinds === "char,char,double" && wasted(n) === 0 && "order", resets > 0 && n.used > 8 && "again"]);
  };
  const cell = (i: number) => {
    const p = a.placed.find((x) => i >= x.at && i < x.at + KINDS[x.kind].size);
    return p ? `${p.kind}` : i < a.used ? "gap" : "free";
  };
  return (
    <section className="box turn lab" aria-label="Arena lab">
      <div className="head"><span>Arena lab</span>{count(won, ARENA_GOALS)}</div>
      <div className="pad">
        <div className="ar-bytes" role="img" aria-label={`32 bytes. used is ${a.used}. ${a.placed.map((p) => `${p.kind} at ${p.at}`).join(", ") || "nothing stored"}.`}>
          {Array.from({ length: ARENA_BYTES }, (_, i) => <span key={i} className={`ar-${cell(i)}`}><b>{cell(i) === "free" ? "" : cell(i) === "gap" ? "·" : cell(i)[0]}</b><small>{i}</small></span>)}
        </div>
        <p className="mono small">used = {a.used}, free = {ARENA_BYTES - a.used}, skipped for alignment = {wasted(a)}</p>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row" role="group" aria-label="Store">
          {(Object.keys(KINDS) as Kind[]).map((k) => <button key={k} type="button" className="btn" onClick={() => store(k)}>{k} ({KINDS[k].size})</button>)}
          <button type="button" className="btn main" onClick={() => { setA(ARENA_START); setResets(resets + 1); setSay("arena_reset: used is 0 again. One order freed every object at once. The old bytes are not erased, they are only free to be overwritten."); }}>reset</button>
        </div>
        <Goals items={ARENA_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Cache: counted hits and misses in a simple model ---------- */
export const SIDE = 16;
export const LINE_BYTES = 64;
export const CACHE_SIZES = [4, 8, 16] as const;
export const PATTERNS = ["rows", "columns", "shuffled"] as const;
export type Pattern = (typeof PATTERNS)[number];
/** The index (0 to 255) of the k-th number that the program reads, in a table of 16 rows with 16 ints each. */
export function readIndex(p: Pattern, k: number) {
  if (p === "rows") return k;
  if (p === "columns") return (k % SIDE) * SIDE + Math.floor(k / SIDE);
  return (k * 37) % (SIDE * SIDE);
}
export interface CacheRun { hits: number; misses: number; trail: boolean[] }
/** A direct-mapped cache: line number L can only live in slot L modulo `lines`. true = hit. */
export function simulate(p: Pattern, lines: number): CacheRun {
  const slot = new Array<number>(lines).fill(-1);
  const trail: boolean[] = [];
  for (let k = 0; k < SIDE * SIDE; k++) {
    const line = Math.floor((readIndex(p, k) * 4) / LINE_BYTES);
    const hit = slot[line % lines] === line;
    slot[line % lines] = line;
    trail.push(hit);
  }
  const hits = trail.filter(Boolean).length;
  return { hits, misses: trail.length - hits, trail };
}
const CACHE_GOALS = [["best", "Reach the lowest possible number of misses: 16, one for each line of the table."], ["worst", "Make every one of the 256 reads a miss."], ["same", "Find a cache size where rows and columns have the same number of misses."], ["shuffle", "Find a cache size where the shuffled order is still much worse than rows."]] as const;

export function CacheLab() {
  const [p, setP] = useState<Pattern>("rows");
  const [lines, setLines] = useState<number>(4);
  const [won, setWon] = useState(new Set<string>());
  const pick = (np: Pattern, nl: number) => {
    setP(np); setLines(nl);
    const r = simulate(np, nl), rows = simulate("rows", nl), cols = simulate("columns", nl), mix = simulate("shuffled", nl);
    add(setWon, [r.misses === 16 && "best", r.misses === 256 && "worst", rows.misses === cols.misses && "same", mix.misses > rows.misses * 3 && "shuffle"]);
  };
  const r = simulate(p, lines);
  return (
    <section className="box turn lab" aria-label="Cache lab">
      <div className="head"><span>Cache lab (a simple model)</span>{count(won, CACHE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The program reads all 256 numbers of a table (16 rows, 16 ints each, 64 bytes per row). The cache keeps the last lines that it fetched.</p>
        <div className="row" role="group" aria-label="Order of reading">
          {PATTERNS.map((x) => <button key={x} type="button" className="btn" aria-pressed={p === x} onClick={() => pick(x, lines)}>{x}</button>)}
        </div>
        <div className="row" role="group" aria-label="Lines in the cache">
          {CACHE_SIZES.map((x) => <button key={x} type="button" className="btn" aria-pressed={lines === x} onClick={() => pick(p, x)}>{x} lines</button>)}
        </div>
        <dl className="grow-numbers">
          <div><dt>reads</dt><dd>256</dd></div>
          <div><dt>hits</dt><dd>{r.hits}</dd></div>
          <div><dt>misses</dt><dd>{r.misses}</dd></div>
        </dl>
        <p className="mono small">The first 48 reads (m = miss, h = hit)</p>
        <p className="ca-trail" role="img" aria-label={`First 48 reads: ${r.trail.slice(0, 48).map((h) => (h ? "hit" : "miss")).join(", ")}`}>{r.trail.slice(0, 48).map((h, i) => <span key={i} className={h ? "hit" : "miss"}>{h ? "h" : "m"}</span>)}</p>
        <p className="lab-says" aria-live="polite">
          {r.misses === 16 ? "Each of the 16 lines is fetched once, and then all 16 numbers on it are used. The rest are hits."
            : r.misses === 256 ? "Every read needs a line that was thrown out before it could be used again. The cache did not help at all."
            : p === "columns" && r.misses === 16 ? "" : `${r.misses} of 256 reads had to fetch a line from the slow memory.`}
        </p>
        <Goals items={CACHE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Undefined behaviour: the same code, three ways to build it ---------- */
export const SNIPPETS = [
  { name: "half_of_double", body: "int half_of_double(int x) {\n    int twice = x * 2;\n    return twice / 2;\n}", call: "half_of_double", inputs: [7, 1500000000] as const, math: ["7", "1500000000"] as const },
  { name: "is_larger", body: "int is_larger(int x) {\n    int next = x + 1;\n    return next > x;\n}", call: "is_larger", inputs: [7, 2147483647] as const, math: ["1", "1"] as const },
] as const;
export const SETTINGS = [{ id: "O0", label: "-O0", flags: ["-O0"] }, { id: "O2", label: "-O2", flags: ["-O2"] }, { id: "O0U", label: "-O0 with UBSan", flags: ["-O0", "-fsanitize=undefined"] }] as const;
/** The whole file, as the lab shows it. The line numbers in the reports belong to this text. */
export const ubProgram = (snippet: number, x: number) => `#include <stdio.h>\n\n${SNIPPETS[snippet].body}\n\nint main(void) {\n    int x = ${x};\n    printf("%d\\n", ${SNIPPETS[snippet].call}(x));\n    return 0;\n}\n`;
/** Made with the real gcc (see the unit test, which makes them again). Keys: snippet, input, setting. */
export const UB_RESULTS: Record<string, string> = {
  "0|0|O0": "7",
  "0|0|O2": "7",
  "0|0|O0U": "7",
  "0|1|O0": "-647483648",
  "0|1|O2": "1500000000",
  "0|1|O0U": "bank.c:4:9: runtime error: signed integer overflow: 1500000000 * 2 cannot be represented in type 'int'\n-647483648",
  "1|0|O0": "1",
  "1|0|O2": "1",
  "1|0|O0U": "1",
  "1|1|O0": "0",
  "1|1|O2": "1",
  "1|1|O0U": "bank.c:4:9: runtime error: signed integer overflow: 2147483647 + 1 cannot be represented in type 'int'\n0",
};
export const ubKey = (s: number, i: number, st: number) => `${s}|${i}|${SETTINGS[st].id}`;
const UB_GOALS = [["differ", "Find an input where two builds print different numbers."], ["report", "Make the sanitizer print a report."], ["pretty", "Find a build that prints the answer you expect from mathematics, although the code has a bug."], ["safe", "Find the input where all three builds print the same, and no report appears."]] as const;

export function UbLab() {
  const [sn, setSn] = useState(0);
  const [inp, setInp] = useState(1);
  const [st, setSt] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const pick = (a: number, b: number, c: number) => {
    setSn(a); setInp(b); setSt(c);
    const all = SETTINGS.map((_, k) => UB_RESULTS[ubKey(a, b, k)]);
    const mine = UB_RESULTS[ubKey(a, b, c)];
    const answers = all.map((t) => t.split("\n").filter((l) => !l.includes("runtime error"))[0]);
    add(setWon, [new Set(answers).size > 1 && "differ", mine.includes("runtime error") && "report",
      answers[c] === SNIPPETS[a].math[b] && !mine.includes("runtime error") && b === 1 && "pretty", b === 0 && "safe"]);
  };
  const shown = UB_RESULTS[ubKey(sn, inp, st)];
  return (
    <section className="box turn lab" aria-label="Undefined behaviour lab">
      <div className="head"><span>Undefined behaviour lab (real output of gcc)</span>{count(won, UB_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Function">
          {SNIPPETS.map((x, i) => <button key={x.name} type="button" className="btn" aria-pressed={sn === i} onClick={() => pick(i, inp, st)}>{x.name}</button>)}
        </div>
        <div className="row" role="group" aria-label="Input">
          {[0, 1].map((i) => <button key={i} type="button" className="btn" aria-pressed={inp === i} onClick={() => pick(sn, i, st)}>x = {SNIPPETS[sn].inputs[i]}</button>)}
        </div>
        <div className="row" role="group" aria-label="Build">
          {SETTINGS.map((x, i) => <button key={x.id} type="button" className="btn" aria-pressed={st === i} onClick={() => pick(sn, inp, i)}>{x.label}</button>)}
        </div>
        <pre tabIndex={0} className="mf-code" aria-label="Program">{ubProgram(sn, SNIPPETS[sn].inputs[inp])}</pre>
        <p className="mono small">gcc -std=c17 {SETTINGS[st].flags.join(" ")} bank.c</p>
        <pre tabIndex={0} className="out" role="group" aria-label="Output">{shown}</pre>
        <p className="lab-says" aria-live="polite">
          {shown.includes("runtime error") ? "The sanitizer saw the overflow while the program ran, and told us. The number below the report is what this build printed afterwards."
            : inp === 0 ? "No overflow happens. Every build agrees. This is what a correct program looks like."
            : "The overflow is not reported, and the answer depends on the build. Both answers are allowed: the standard does not say what must happen."}
        </p>
        <Goals items={UB_GOALS} won={won} />
      </div>
    </section>
  );
}
