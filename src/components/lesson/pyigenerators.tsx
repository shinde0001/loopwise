"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Intermediate module "Generators". The rules are exported, so they can be tested against real Python. */

const add = (won: Set<string>, ids: readonly (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);
const Out = ({ lines, empty }: { lines: readonly string[]; empty: string }) => (
  <pre className="out" aria-label="Screen">{lines.length ? lines.join("\n") : <em>{empty}</em>}</pre>
);
const list = (items: readonly string[]) => `[${items.map((x) => `'${x}'`).join(", ")}]`;

/* ---------- iter and next: one list, several iterators ---------- */
export const STOPS = ["Harbour", "Park", "Museum"] as const;
export const ITER_ACTS = ["next(a)", "next(b)", "next(c)", "list(a)", "list(stops)"] as const;
export type IterAct = (typeof ITER_ACTS)[number];
export interface IterState { a: number; b: number }
/** c = a is the same iterator, so it moves the position of a. */
export function iterStep(s: IterState, act: IterAct): { state: IterState; shows: string } {
  if (act === "list(stops)") return { state: s, shows: list(STOPS) };
  if (act === "list(a)") return { state: { ...s, a: STOPS.length }, shows: list(STOPS.slice(s.a)) };
  const key = act === "next(b)" ? "b" : "a", at = s[key];
  return at < STOPS.length ? { state: { ...s, [key]: at + 1 }, shows: STOPS[at] } : { state: s, shows: "StopIteration" };
}
const ITER_GOALS = [["two", "Get Harbour twice, from two different iterators."], ["shared", "Let next(c) give the second or third station."], ["stop", "Meet StopIteration."], ["empty", "Get an empty list from list(a)."]] as const;
export function IterLabPy() {
  const [s, setS] = useState<IterState>({ a: 0, b: 0 });
  const [log, setLog] = useState<string[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const press = (act: IterAct) => {
    const r = iterStep(s, act);
    setS(r.state);
    setLog((l) => [...l, `${act}  →  ${r.shows}`].slice(-6));
    setWon((w) => add(w, [((act === "next(a)" && s.a === 0 && s.b > 0) || (act === "next(b)" && s.b === 0 && s.a > 0)) && "two", act === "next(c)" && s.a > 0 && s.a < STOPS.length && "shared", r.shows === "StopIteration" && "stop", act === "list(a)" && r.shows === "[]" && "empty"]));
  };
  const where = (n: number) => (n < STOPS.length ? `next gives ${STOPS[n]}` : "used up");
  return (
    <section className="box turn lab" aria-label="Iterator lab">
      <div className="head"><span>Iterator lab</span>{count(won, ITER_GOALS)}</div>
      <div className="pad">
        <pre className="out">{`stops = ${list(STOPS)}\na = iter(stops)\nb = iter(stops)\nc = a`}</pre>
        <div className="row">
          {ITER_ACTS.map((act) => <button key={act} type="button" className="btn" onClick={() => press(act)}>{act}</button>)}
          <button type="button" className="btn" onClick={() => { setS({ a: 0, b: 0 }); setLog([]); }}>Start again</button>
        </div>
        <Out lines={log} empty="Press a button." />
        <p className="lab-says" aria-live="polite">a and c (one iterator): <b>{where(s.a)}</b>. b: <b>{where(s.b)}</b>.</p>
        <Goals items={ITER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- yield: a function that stops and goes on ---------- */
export const GEN_LINES = ["def docks():", '    print("opening")', "    yield 4", '    print("between")', "    yield 9", '    print("closing")'] as const;
export type YieldAct = "make" | "next" | "for";
/** at: 0 no generator yet, 1 made, 2 waits at the first yield, 3 at the second, 4 finished. */
export function yieldStep(at: number, act: YieldAct): { at: number; prints: string[]; line: number | null } {
  if (act === "make") return { at: 1, prints: [], line: null };
  if (at === 0) return { at, prints: ["NameError"], line: null };
  if (act === "next") {
    if (at === 1) return { at: 2, prints: ["opening", "4"], line: 3 };
    if (at === 2) return { at: 3, prints: ["between", "9"], line: 5 };
    return { at: 4, prints: at === 3 ? ["closing", "StopIteration"] : ["StopIteration"], line: null };
  }
  const prints: string[] = [];
  let now = at;
  while (now < 4) {
    const r = yieldStep(now, "next");
    prints.push(...r.prints.filter((p) => p !== "StopIteration"));
    now = r.at;
  }
  return { at: 4, prints, line: null };
}
const YIELD_WHAT = ["There is no generator yet.", "g exists, and not one line of docks has run.", "docks waits at yield 4.", "docks waits at yield 9.", "g is finished. It stays finished."];
const YIELD_GOALS = [["lazy", "Make g, and see what is on the screen."], ["both", "Get 4 and then 9 with next."], ["stop", "Meet StopIteration."], ["rest", "Call next once, then let the for loop take the rest."]] as const;
export function YieldLabPy() {
  const [at, setAt] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [line, setLine] = useState<number | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const press = (act: YieldAct) => {
    const r = yieldStep(at, act);
    setAt(r.at); setLine(r.line);
    setLog((l) => (act === "make" ? [] : [...l, ...r.prints].slice(-8)));
    setWon((w) => add(w, [act === "make" && "lazy", at === 2 && act === "next" && "both", r.prints.includes("StopIteration") && "stop", at === 2 && act === "for" && "rest"]));
  };
  return (
    <section className="box turn lab" aria-label="Step through a generator">
      <div className="head"><span>Step through a generator</span>{count(won, YIELD_GOALS)}</div>
      <div className="pad">
        <pre className="out">{GEN_LINES.map((t, i) => <span key={t} style={{ display: "block", fontWeight: line === i + 1 ? 700 : 400 }}>{line === i + 1 ? "▶ " : "  "}{t}</span>)}</pre>
        <div className="row">
          <button type="button" className="btn" onClick={() => press("make")}>g = docks()</button>
          <button type="button" className="btn" disabled={at === 0} onClick={() => press("next")}>print(next(g))</button>
          <button type="button" className="btn" disabled={at === 0} onClick={() => press("for")}>for n in g: print(n)</button>
        </div>
        <Out lines={log} empty="The screen is empty." />
        <p className="lab-says" aria-live="polite">{YIELD_WHAT[at]}</p>
        <Goals items={YIELD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- a pipeline: which work happens, and in which order ---------- */
export const RIDES = [12, 45, 8, 60, 33, 90] as const;
export interface PipeSet { lazy: boolean; limit: number; take: number }
/** The events of the pipeline: "read x" for each line turned into a number, "keep x" for each long ride that is used. */
export function pipeRun({ lazy, limit, take }: PipeSet) {
  const log: string[] = [];
  if (!lazy) {
    for (const m of RIDES) log.push(`read ${m}`);
    for (const m of RIDES.filter((x) => x >= limit).slice(0, take)) log.push(`keep ${m}`);
  } else {
    let kept = 0;
    for (const m of RIDES) {
      log.push(`read ${m}`);
      if (m >= limit) { log.push(`keep ${m}`); if (++kept === take) break; }
    }
  }
  return { log, read: log.filter((l) => l.startsWith("read")).length };
}
export const pipeCode = ({ lazy, limit, take }: PipeSet) => {
  const [o, c] = lazy ? ["(", ")"] : ["[", "]"];
  return `def read(text):
    print("read", text)
    return int(text)


lines = ${list(RIDES.map(String))}
minutes = ${o}read(t) for t in lines${c}
long_ones = ${o}m for m in minutes if m >= ${limit}${c}
found = 0
for m in long_ones:
    print("keep", m)
    found += 1
    if found == ${take}:
        break`;
};
const PIPE_GOALS = [["all", "With lists, see all six lines read before anything is kept."], ["turns", "With generators, see read and keep take turns."], ["early", "Stop after reading only two lines."], ["end", "With generators, make the program read all six lines."]] as const;
export function PipeLabPy() {
  const [s, setS] = useState<PipeSet>({ lazy: false, limit: 30, take: 2 });
  const [won, setWon] = useState(new Set<string>());
  const r = pipeRun(s);
  const change = (part: Partial<PipeSet>) => {
    const next = { ...s, ...part }, x = pipeRun(next);
    setS(next);
    setWon((w) => add(w, [!next.lazy && "all", next.lazy && x.log.some((l, i) => l.startsWith("keep") && x.log[i + 1]?.startsWith("read")) && "turns", next.lazy && x.read === 2 && "early", next.lazy && x.read === RIDES.length && "end"]));
  };
  return (
    <section className="box turn lab" aria-label="Pipeline lab">
      <div className="head"><span>Pipeline lab</span>{count(won, PIPE_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <button type="button" className="btn" aria-pressed={!s.lazy} onClick={() => change({ lazy: false })}>Lists [ ]</button>
          <button type="button" className="btn" aria-pressed={s.lazy} onClick={() => change({ lazy: true })}>Generators ( )</button>
          <label>long from <select value={s.limit} onChange={(e) => change({ limit: Number(e.target.value) })}>{[10, 30, 50, 80].map((n) => <option key={n}>{n}</option>)}</select></label>
          <label>stop after <select value={s.take} onChange={(e) => change({ take: Number(e.target.value) })}>{[1, 2, 3].map((n) => <option key={n}>{n}</option>)}</select></label>
        </div>
        <pre className="out" style={{ overflowX: "auto" }} tabIndex={0} aria-label="The pipeline">{pipeCode(s)}</pre>
        <Out lines={r.log} empty="" />
        <p className="lab-says" aria-live="polite">{s.lazy ? "Generators" : "Lists"}: <b>{r.read}</b> of {RIDES.length} lines were read.</p>
        <Goals items={PIPE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- groupby: only neighbours form a group ---------- */
export const ORDERS = { mixed: ["Park", "Harbour", "Park", "Museum", "Park"], blocks: ["Park", "Park", "Harbour", "Museum", "Museum"], turns: ["Harbour", "Park", "Harbour", "Park", "Harbour"] } as const;
export type OrderName = keyof typeof ORDERS;
export function groupRuns(items: readonly string[]) {
  const out: [string, number][] = [];
  for (const x of items) {
    const last = out.at(-1);
    if (last && last[0] === x) last[1] += 1;
    else out.push([x, 1]);
  }
  return out;
}
const GROUP_GOALS = [["split", "See one station in more than one group."], ["fixed", "Sort, so that every station has one group."], ["lucky", "Get one group per station without sorting."], ["five", "Get five groups from five trips."]] as const;
export function GroupLabPy() {
  const [order, setOrder] = useState<OrderName>("mixed");
  const [sort, setSort] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const run = (o: OrderName, so: boolean) => groupRuns(so ? [...ORDERS[o]].sort() : ORDERS[o]);
  const groups = run(order, sort);
  const change = (o: OrderName, so: boolean) => {
    const g = run(o, so), single = new Set(g.map((x) => x[0])).size === g.length;
    setOrder(o); setSort(so);
    setWon((w) => add(w, [!single && "split", single && so && "fixed", single && !so && "lucky", g.length === 5 && "five"]));
  };
  return (
    <section className="box turn lab" aria-label="Group lab">
      <div className="head"><span>Group lab</span>{count(won, GROUP_GOALS)}</div>
      <div className="pad">
        <div className="row">
          {(Object.keys(ORDERS) as OrderName[]).map((o, i) => <button key={o} type="button" className="btn" aria-pressed={order === o} onClick={() => change(o, sort)}>Day {i + 1}</button>)}
          <label><input type="checkbox" checked={sort} onChange={(e) => change(order, e.target.checked)} /> sort first</label>
        </div>
        <pre className="out" style={{ whiteSpace: "pre-wrap" }}>{`trips = ${list(ORDERS[order])}\nfor station, group in groupby(${sort ? "sorted(trips)" : "trips"}):\n    print(station, len(list(group)))`}</pre>
        <Out lines={groups.map(([k, n]) => `${k} ${n}`)} empty="" />
        <p className="lab-says" aria-live="polite"><b>{groups.length}</b> groups, {new Set(ORDERS[order]).size} different stations.</p>
        <Goals items={GROUP_GOALS} won={won} />
      </div>
    </section>
  );
}
