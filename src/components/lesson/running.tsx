"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Processes and threads". The rules are exported, so they can be tested. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- fork in a loop: how many processes? ---------- */
export const FORK_TURNS_MAX = 4;
/** Processes after a loop of `turns` calls to fork. If the child leaves at once, only the parent goes on forking. */
export const processCount = (turns: number, childLeaves: boolean) => (childLeaves ? turns + 1 : 2 ** turns);
/** How many processes reach a printf after the loop. */
export const printersAfterLoop = (turns: number, childLeaves: boolean) => (childLeaves ? 1 : 2 ** turns);
const FORK_GOALS = [["eight", "Make 8 processes with 3 turns."], ["sixteen", "Make 16 processes."], ["three", "Make exactly 3 children with 3 turns."], ["one", "Let only one process print after the loop, although fork was called."]] as const;

export function ForkLab() {
  const [turns, setTurns] = useState(1);
  const [leave, setLeave] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const set = (t: number, l: boolean) => {
    setTurns(t); setLeave(l);
    const n = processCount(t, l);
    add(setWon, [!l && t === 3 && "eight", !l && t === 4 && "sixteen", l && t === 3 && n === 4 && "three", l && t >= 1 && printersAfterLoop(t, l) === 1 && "one"]);
  };
  const n = processCount(turns, leave);
  return (
    <section className="box turn lab" aria-label="Fork loop lab">
      <div className="head"><span>Fork lab: a loop with fork</span>{count(won, FORK_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="mono small">{`for (int i = 0; i < ${turns}; i++) {\n    pid_t p = fork();${leave ? "\n    if (p == 0) { _exit(0); }" : ""}\n}\nprintf("x");`}</pre>
        <div className="row" role="group" aria-label="Settings">
          <button type="button" className="btn" disabled={turns === 0} onClick={() => set(turns - 1, leave)}>fewer turns</button>
          <span className="mono" aria-live="polite">{turns} turns</span>
          <button type="button" className="btn" disabled={turns === FORK_TURNS_MAX} onClick={() => set(turns + 1, leave)}>more turns</button>
          <label><input type="checkbox" checked={leave} onChange={(e) => set(turns, e.target.checked)} /> the child leaves with _exit(0)</label>
        </div>
        <ul className="rn-boxes" aria-label="Processes that exist after the loop">
          {Array.from({ length: n }, (_, i) => <li key={i} className={i === 0 ? "top" : ""}>{i === 0 ? "parent" : leave ? "child (gone)" : "process"}</li>)}
        </ul>
        <p className="lab-says" aria-live="polite">
          {leave
            ? `Each child leaves at once, so only the parent forks again. ${turns} turns make ${turns} children. Only the parent prints: ${printersAfterLoop(turns, leave)} x.`
            : `Every process, new ones included, goes on in the loop. ${n} processes exist at the end, and ${printersAfterLoop(turns, leave)} x are printed after the loop.`}
        </p>
        <Goals items={FORK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Sharing work between threads ---------- */
export interface Chunk { from: number; to: number }
/** Splits items 0..n-1 between t threads. Thread i gets n / t items, and the first n % t threads get one more. A naive split ignores the rest. */
export function chunks(n: number, t: number, naive = false): { parts: Chunk[]; lost: number } {
  const base = Math.floor(n / t);
  const extra = naive ? 0 : n % t;
  const parts: Chunk[] = [];
  let at = 0;
  for (let i = 0; i < t; i++) {
    const size = base + (i < extra ? 1 : 0);
    parts.push({ from: at, to: at + size });
    at += size;
  }
  return { parts, lost: n - at };
}
const CHUNK_GOALS = [["fair", "Split 10 items between 3 threads, so that the sizes are 4, 3 and 3."], ["lost", "Make the simple split lose items, and read how many."], ["idle", "Use more threads than items, so that a thread has nothing to do."], ["even", "Find a split where every thread gets the same number."]] as const;

export function ChunkLab() {
  const [n, setN] = useState(10);
  const [t, setT] = useState(3);
  const [naive, setNaive] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const update = (nn: number, tt: number, nv: boolean) => {
    setN(nn); setT(tt); setNaive(nv);
    const r = chunks(nn, tt, nv);
    const sizes = r.parts.map((p) => p.to - p.from);
    add(setWon, [!nv && nn === 10 && tt === 3 && "fair", nv && r.lost > 0 && "lost", !nv && tt > nn && sizes.includes(0) && "idle", !nv && tt > 1 && nn % tt === 0 && "even"]);
  };
  const r = chunks(n, t, naive);
  return (
    <section className="box turn lab" aria-label="Work split lab">
      <div className="head"><span>Split lab: items and threads</span>{count(won, CHUNK_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Settings">
          <button type="button" className="btn" disabled={n === 1} onClick={() => update(n - 1, t, naive)}>fewer items</button>
          <span className="mono" aria-live="polite">{n} items</span>
          <button type="button" className="btn" disabled={n === 20} onClick={() => update(n + 1, t, naive)}>more items</button>
        </div>
        <div className="row" role="group" aria-label="Threads">
          <button type="button" className="btn" disabled={t === 1} onClick={() => update(n, t - 1, naive)}>fewer threads</button>
          <span className="mono" aria-live="polite">{t} threads</span>
          <button type="button" className="btn" disabled={t === 6} onClick={() => update(n, t + 1, naive)}>more threads</button>
          <label><input type="checkbox" checked={naive} onChange={(e) => update(n, t, e.target.checked)} /> simple split: n / t for everybody</label>
        </div>
        <ol className="rn-parts" aria-label="Work of each thread">
          {r.parts.map((p, i) => (
            <li key={i}><b>thread {i}</b> <span className="mono">{p.to === p.from ? "nothing to do" : `items ${p.from} to ${p.to - 1}`}</span> <small>({p.to - p.from})</small></li>
          ))}
        </ol>
        <p className="lab-says" aria-live="polite">
          {r.lost > 0 ? `${r.lost} item${r.lost === 1 ? " is" : "s are"} not done by anyone: n / t cuts off the rest. The first n % t threads must take one more.` : "Every item belongs to exactly one thread."}
        </p>
        <Goals items={CHUNK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- A race, step by step: two threads add 1 to the same total ---------- */
export type Op = "lock" | "load" | "add" | "store" | "unlock";
export const OPS_PLAIN: Op[] = ["load", "add", "store"];
export const OPS_LOCKED: Op[] = ["lock", "load", "add", "store", "unlock"];
export interface Race { shared: number; pcs: [number, number]; regs: [number, number]; holder: -1 | 0 | 1; locked: boolean }
export type RaceEv = "ok" | "blocked" | "done";
export const raceStart = (locked: boolean): Race => ({ shared: 0, pcs: [0, 0], regs: [0, 0], holder: -1, locked });
export const opsOf = (r: Race) => (r.locked ? OPS_LOCKED : OPS_PLAIN);
export const raceDone = (r: Race) => r.pcs[0] >= opsOf(r).length && r.pcs[1] >= opsOf(r).length;

/** One step of one thread. A refused step (a held lock, a finished thread) changes nothing. */
export function raceStep(r: Race, who: 0 | 1): { r: Race; ev: RaceEv } {
  const ops = opsOf(r);
  if (r.pcs[who] >= ops.length) return { r, ev: "done" };
  const op = ops[r.pcs[who]];
  if (op === "lock" && r.holder !== -1) return { r, ev: "blocked" };
  const n: Race = { ...r, pcs: [...r.pcs] as [number, number], regs: [...r.regs] as [number, number] };
  n.pcs[who]++;
  if (op === "lock") n.holder = who;
  if (op === "load") n.regs[who] = r.shared;
  if (op === "add") n.regs[who] = r.regs[who] + 1;
  if (op === "store") n.shared = r.regs[who];
  if (op === "unlock") n.holder = -1;
  return { r: n, ev: "ok" };
}
/** Runs a whole schedule, such as [0, 1, 0, 1, 0, 1]. Blocked steps are skipped, as a sleeping thread would wait. */
export function raceRun(locked: boolean, order: (0 | 1)[]): { r: Race; blocked: number } {
  let r = raceStart(locked);
  let blocked = 0;
  for (const w of order) { const x = raceStep(r, w); r = x.r; if (x.ev === "blocked") blocked++; }
  return { r, blocked };
}
const RACE_GOALS = [["lost", "Lose an update: finish with a total of 1."], ["fine", "Finish with 2 without a mutex, by running one thread completely before the other."], ["blocked", "With the mutex on, try to enter while the other thread holds the lock."], ["safe", "With the mutex on, finish with 2 while the two threads take turns."]] as const;

export function RaceLab() {
  const [r, setR] = useState(raceStart(false));
  const [ev, setEv] = useState<RaceEv | "start">("start");
  const [won, setWon] = useState(new Set<string>());
  const [turns, setTurns] = useState<number[]>([]);
  const ops = opsOf(r);
  const go = (who: 0 | 1) => {
    const x = raceStep(r, who);
    setR(x.r); setEv(x.ev);
    const t = x.ev === "ok" ? [...turns, who] : turns;
    setTurns(t);
    const switches = t.some((w, i) => i > 0 && w !== t[i - 1]);
    const sequential = t.length > 0 && t.every((w, i) => i === 0 || w >= t[i - 1]);
    add(setWon, [raceDone(x.r) && x.r.shared === 1 && "lost", raceDone(x.r) && !x.r.locked && x.r.shared === 2 && sequential && "fine", x.ev === "blocked" && "blocked", raceDone(x.r) && x.r.locked && x.r.shared === 2 && switches && "safe"]);
  };
  const restart = (locked: boolean) => { setR(raceStart(locked)); setEv("start"); setTurns([]); };
  const says = ev === "blocked" ? "Blocked: the other thread holds the mutex. This thread would sleep inside lock until it is free." : ev === "done" ? "This thread has no step left." : raceDone(r) ? (r.shared === 2 ? "Both increments counted: the total is 2." : "The total is 1, although two threads each added 1. One update was lost.") : "Pick which thread runs its next step. Any order is possible in a real computer.";
  return (
    <section className="box turn lab" aria-label="Race lab">
      <div className="head"><span>Race lab: two threads, one total</span>{count(won, RACE_GOALS)}</div>
      <div className="pad">
        <p className="mono small">Each thread runs <code>total = total + 1;</code>. The machine does it in small steps.</p>
        <label><input type="checkbox" checked={r.locked} onChange={(e) => restart(e.target.checked)} /> protect it with a mutex (changing this starts again)</label>
        <div className="sk-cols">
          {([0, 1] as const).map((w) => (
            <div key={w}>
              <p className="mono small"><b>thread {w === 0 ? "A" : "B"}</b>, register: {r.regs[w]}</p>
              <ol className="sk-stack" aria-label={`Steps of thread ${w === 0 ? "A" : "B"}`}>
                {ops.map((o, i) => <li key={o} className={i === r.pcs[w] ? "top" : i < r.pcs[w] ? "free" : ""}>{o === "lock" ? "lock(&m)" : o === "unlock" ? "unlock(&m)" : o === "load" ? "register = total" : o === "add" ? "register = register + 1" : "total = register"}</li>)}
              </ol>
              <button type="button" className="btn" disabled={r.pcs[w] >= ops.length} onClick={() => go(w)}>run next step of {w === 0 ? "A" : "B"}</button>
            </div>
          ))}
        </div>
        <p className="mono">total: <b>{r.shared}</b>{r.holder !== -1 && <span> (mutex held by {r.holder === 0 ? "A" : "B"})</span>}</p>
        <p className="lab-says" aria-live="polite">{says}</p>
        <div className="row"><button type="button" className="btn quiet" onClick={() => restart(r.locked)}>Start again</button></div>
        <Goals items={RACE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- A queue with a producer and a consumer: waiting and being told ---------- */
export const QUEUE_CAP = 3;
export interface Desk { q: number; pw: boolean; cw: boolean; wasted: number; busy: boolean }
export type DeskEv = "added" | "taken" | "full" | "empty" | "woke-consumer" | "woke-producer" | "tick";
export const deskStart = (busy: boolean): Desk => ({ q: 0, pw: false, cw: false, wasted: 0, busy });

/** The producer adds a customer to the queue; it waits if the queue is full, and it tells a waiting consumer. */
export function produce(d: Desk): { d: Desk; ev: DeskEv } {
  if (d.q >= QUEUE_CAP) return { d: { ...d, pw: true }, ev: "full" };
  return { d: { ...d, q: d.q + 1, cw: false }, ev: d.cw ? "woke-consumer" : "added" };
}
/** The consumer serves a customer; it waits if the queue is empty, and it tells a waiting producer. */
export function consume(d: Desk): { d: Desk; ev: DeskEv } {
  if (d.q <= 0) return { d: { ...d, cw: true }, ev: "empty" };
  return { d: { ...d, q: d.q - 1, pw: false }, ev: d.pw ? "woke-producer" : "taken" };
}
/** A moment passes. A waiting thread that checks again and again uses the processor. A sleeping one does not. */
export const tick = (d: Desk): Desk => ({ ...d, wasted: d.wasted + (d.busy ? (d.pw ? 1 : 0) + (d.cw ? 1 : 0) : 0) * 1000 });
const DESK_GOALS = [["empty", "Let the consumer wait: serve a customer when nobody is in the queue."], ["full", "Let the producer wait: add a fourth customer to a queue of three."], ["woke", "Wake a waiting thread with the next action."], ["calm", "With a waiting thread and the condition variable, let a moment pass: the waste stays at 0."]] as const;
const DESK_SAYS: Record<DeskEv | "start", string> = {
  start: "A producer thread adds customers, a consumer thread serves them. The queue holds three.",
  added: "Added. The consumer was not waiting, so nobody has to be told.",
  taken: "Served. The producer was not waiting.",
  full: "The queue is full. The producer must wait until there is room.",
  empty: "The queue is empty. The consumer must wait until there is a customer.",
  "woke-consumer": "Added, and the waiting consumer is told (signal). It wakes up and can serve now.",
  "woke-producer": "Served, and the waiting producer is told (signal). It wakes up and can add now.",
  tick: "A moment passed.",
};

export function WaitLab() {
  const [d, setD] = useState(deskStart(false));
  const [ev, setEv] = useState<DeskEv | "start">("start");
  const [won, setWon] = useState(new Set<string>());
  const run = (f: (x: Desk) => { d: Desk; ev: DeskEv }) => {
    const x = f(d);
    setD(x.d); setEv(x.ev);
    add(setWon, [x.ev === "empty" && "empty", x.ev === "full" && "full", (x.ev === "woke-consumer" || x.ev === "woke-producer") && "woke"]);
  };
  const pass = () => { const n = tick(d); setD(n); setEv("tick"); add(setWon, [!d.busy && (d.pw || d.cw) && n.wasted === 0 && "calm"]); };
  const restart = (busy: boolean) => { setD(deskStart(busy)); setEv("start"); };
  return (
    <section className="box turn lab" aria-label="Waiting lab">
      <div className="head"><span>Waiting lab: a queue between two threads</span>{count(won, DESK_GOALS)}</div>
      <div className="pad">
        <label><input type="checkbox" checked={d.busy} onChange={(e) => restart(e.target.checked)} /> waiting threads check again and again (busy waiting). Changing this starts again.</label>
        <p className="mono" aria-label="Queue">queue: {"[" + "#".repeat(d.q) + "_".repeat(QUEUE_CAP - d.q) + "]"} {d.q} of {QUEUE_CAP}</p>
        <p className="mono small">producer: {d.pw ? (d.busy ? "spinning, waiting for room" : "asleep, waiting for room") : "free"}<br />consumer: {d.cw ? (d.busy ? "spinning, waiting for a customer" : "asleep, waiting for a customer") : "free"}<br />processor time wasted on checking: {d.wasted} checks</p>
        <p className="lab-says" aria-live="polite">{DESK_SAYS[ev]}</p>
        <div className="row" role="group" aria-label="Orders">
          <button type="button" className="btn" onClick={() => run(produce)}>producer adds a customer</button>
          <button type="button" className="btn" onClick={() => run(consume)}>consumer serves a customer</button>
          <button type="button" className="btn" onClick={pass}>let a moment pass</button>
          <button type="button" className="btn quiet" onClick={() => restart(d.busy)}>Start again</button>
        </div>
        <Goals items={DESK_GOALS} won={won} />
      </div>
    </section>
  );
}
