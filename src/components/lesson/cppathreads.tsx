"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Advanced modules "Work side by side" and "Design". The rules are exported and tested in tests/unit/cppathreads.test.ts. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };

/** Shows the lines of one line of work, with the next one marked. */
function Steps({ title, lines, at, note }: { title: string; lines: readonly string[]; at: number; note?: string }) {
  return (
    <div className="cpat-col">
      <span className="cpat-who">{title}</span>
      <ol className="cpat-steps">{lines.map((l, i) => <li key={i} className={i < at ? "done" : i === at ? "now" : ""}><code>{l}</code>{i === at && <span className="sr"> (next)</span>}</li>)}</ol>
      {note && <small className="muted">{note}</small>}
    </div>
  );
}

/* ---------- threads: you are the operating system ---------- */
export type GateWho = "main" | "a" | "b";
export type PrintWhen = "after" | "before";
export interface Gates { when: PrintWhen; main: number; a: number; b: number; results: [number, number]; out: string | null }
export const GATE_VALUES = [2700, 3300] as const;
export const GATE_THREAD = (n: 0 | 1) => [`long people = count_people(${n});`, `results[${n}] = people;`] as const;
export const gateMain = (when: PrintWhen) => {
  const start = ["std::thread a(work, 0);", "std::thread b(work, 1);"], join = ["a.join();", "b.join();"], print = "std::cout << results[0] + results[1];";
  return when === "after" ? [...start, ...join, print] : [...start, print, ...join];
};
export const gatesStart = (when: PrintWhen): Gates => ({ when, main: 0, a: 0, b: 0, results: [0, 0], out: null });
/** One step of one line of work. `blocked` means: this step cannot happen now, nothing changed. */
export function gateStep(g: Gates, who: GateWho): { gates: Gates; say: string; blocked: boolean } {
  const stay = (say: string) => ({ gates: g, say, blocked: true });
  if (who !== "main") {
    const n = who === "a" ? 0 : 1, at = g[who];
    if (g.main <= n) return stay(`Thread ${who} does not exist yet. main must start it first.`);
    if (at >= 2) return stay(`Thread ${who} has finished its function. It has nothing more to do.`);
    if (at === 0) return { gates: { ...g, [who]: 1 }, say: `Thread ${who} has counted ${GATE_VALUES[n]} people. They are in its own local variable, nobody else can see them yet.`, blocked: false };
    const results: [number, number] = [...g.results]; results[n] = GATE_VALUES[n];
    return { gates: { ...g, [who]: 2, results }, say: `Thread ${who} has written results[${n}] and finished.`, blocked: false };
  }
  const lines = gateMain(g.when), line = lines[g.main];
  if (line === undefined) return stay("main has finished. Start again to try another order.");
  if (line.endsWith("join();")) {
    const t = line[0] as "a" | "b";
    if (g[t] < 2) return stay(`main waits at ${t}.join(): thread ${t} has not finished. Let ${t} work.`);
    return { gates: { ...g, main: g.main + 1 }, say: `Thread ${t} had finished, so ${t}.join() returns at once.`, blocked: false };
  }
  if (line.startsWith("std::cout")) {
    const total = g.results[0] + g.results[1], right = total === GATE_VALUES[0] + GATE_VALUES[1];
    return { gates: { ...g, main: g.main + 1, out: String(total) }, blocked: false,
      say: g.when === "after" ? "Both threads were joined, so both results are there. This total is right on every run."
        : right ? "6000, right. But only because you let both threads finish first. The operating system will not always be so kind." : "main printed while a thread was still working. Its result is missing." };
  }
  return { gates: { ...g, main: g.main + 1 }, say: `Thread ${line.includes(" a(") ? "a" : "b"} has started. It runs on its own now, and main goes on.`, blocked: false };
}
export const gatesProgram = (when: PrintWhen) => ["#include <iostream>", "#include <thread>", "#include <vector>", "", "std::vector<long> results(2, 0);", "", "long count_people(int lift) {", "    return 2700 + 600 * lift;", "}", "",
  "void work(int n) {", "    long people = count_people(n);", "    results[n] = people;", "}", "", "int main() {",
  ...gateMain(when).map((l) => `    ${l.startsWith("std::cout") ? `${l.slice(0, -1)} << "\\n";` : l}`), "    return 0;", "}"].join("\n");
const GATES_GOALS = [["order", "Let thread b finish before thread a."], ["wait", "Make main wait at a join."], ["right", "Print after join, and run main to its end."], ["early", "Print before join, and see a wrong total."], ["lucky", "Print before join, and still see 6000. Is the program right now?"]] as const;
export function GatesLabCpp() {
  const [g, setG] = useState(() => gatesStart("after"));
  const [say, setSay] = useState("Nothing runs yet, except main. Which step can happen first?");
  const [won, setWon] = useState<Won>(new Set());
  const step = (who: GateWho) => {
    const r = gateStep(g, who), n = r.gates;
    setG(n); setSay(r.say);
    if (r.blocked && who === "main" && r.say.startsWith("main waits")) add(setWon, "wait");
    if (who === "b" && n.b === 2 && n.a < 2) add(setWon, "order");
    if (n.out !== null && g.out === null) add(setWon, n.when === "after" ? "right" : n.out === "6000" ? "lucky" : "early");
  };
  const restart = (when: PrintWhen) => { setG(gatesStart(when)); setSay(when === "after" ? "main prints after both joins." : "main prints before it joins. Watch closely."); };
  return (
    <section className="box turn lab wide" aria-label="You are the operating system">
      <div className="head"><span>You are the operating system</span>{count(won, GATES_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Three lines of work. Each button lets one of them do its next step. Thread a counts lift 0, thread b counts lift 1.</p>
        <div className="row" role="group" aria-label="When main prints">
          <button type="button" className="btn" aria-pressed={g.when === "after"} onClick={() => restart("after")}>Print after join</button>
          <button type="button" className="btn" aria-pressed={g.when === "before"} onClick={() => restart("before")}>Print before join</button>
        </div>
        <div className="cpat-cols">
          <Steps title="main" lines={gateMain(g.when)} at={g.main} />
          <Steps title="thread a" lines={GATE_THREAD(0)} at={g.main < 1 ? -1 : g.a} note={g.main < 1 ? "not started" : g.a >= 2 ? "finished" : undefined} />
          <Steps title="thread b" lines={GATE_THREAD(1)} at={g.main < 2 ? -1 : g.b} note={g.main < 2 ? "not started" : g.b >= 2 ? "finished" : undefined} />
        </div>
        <div className="row" role="group" aria-label="Next step">
          {(["main", "a", "b"] as const).map((w) => <button key={w} type="button" className="btn" onClick={() => step(w)}>Next step of {w === "main" ? "main" : `thread ${w}`}</button>)}
        </div>
        <p className="mono small cpat-gap">results[0] = {g.results[0]}, results[1] = {g.results[1]}</p>
        <pre className="out" role="group" aria-label="Screen">{g.out ?? ""}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={GATES_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- mutexes: lose a sale, or take turns ---------- */
export type Gate = "a" | "b";
export interface Sale { locked: boolean; owner: Gate | null; at: Record<Gate, number>; seen: Record<Gate, number>; sold: number }
export const saleLines = (locked: boolean) => locked
  ? ["std::lock_guard<std::mutex> guard(sold_lock);", "int seen = sold;", "seen = seen + 1;", "sold = seen;", "}  // guard unlocks"]
  : ["int seen = sold;", "seen = seen + 1;", "sold = seen;"];
export const saleStart = (locked: boolean): Sale => ({ locked, owner: null, at: { a: 0, b: 0 }, seen: { a: 0, b: 0 }, sold: 0 });
export const saleDone = (s: Sale, g: Gate) => s.at[g] >= saleLines(s.locked).length;
export function saleStep(s: Sale, g: Gate): { sale: Sale; say: string; blocked: boolean } {
  const lines = saleLines(s.locked), line = lines[s.at[g]];
  if (line === undefined) return { sale: s, say: `Gate ${g} has sold its ticket and finished.`, blocked: true };
  const next = (part: Partial<Sale>, say: string) => ({ sale: { ...s, ...part, at: { ...s.at, [g]: s.at[g] + 1 } }, say, blocked: false });
  if (line.startsWith("std::lock_guard")) {
    if (s.owner && s.owner !== g) return { sale: s, say: `Gate ${g} waits: gate ${s.owner} holds the mutex.`, blocked: true };
    return next({ owner: g }, `Gate ${g} holds the mutex now. Nobody else can pass this line until it gives it back.`);
  }
  if (line.startsWith("}")) return next({ owner: null }, `Gate ${g} gives the mutex back.`);
  if (line.startsWith("int seen")) return next({ seen: { ...s.seen, [g]: s.sold } }, `Gate ${g} reads sold: ${s.sold}.`);
  if (line.startsWith("seen =")) return next({ seen: { ...s.seen, [g]: s.seen[g] + 1 } }, `Gate ${g} adds 1 in its own variable: ${s.seen[g] + 1}. sold is still ${s.sold}.`);
  return next({ sold: s.seen[g] }, `Gate ${g} writes ${s.seen[g]} into sold.`);
}
/** Every final value of sold that some order of the steps can give. */
export function saleOutcomes(locked: boolean): number[] {
  const found = new Set<number>(), walk = (s: Sale) => {
    if (saleDone(s, "a") && saleDone(s, "b")) { found.add(s.sold); return; }
    for (const g of ["a", "b"] as const) { const r = saleStep(s, g); if (!r.blocked) walk(r.sale); }
  };
  walk(saleStart(locked));
  return [...found].sort();
}
export const saleProgram = () => ["#include <iostream>", "#include <mutex>", "#include <thread>", "", "int sold = 0;", "std::mutex sold_lock;", "", "void gate() {", "    {",
  ...saleLines(true).slice(0, 4).map((l) => `        ${l}`), "    }", "}", "", "int main() {", "    std::thread a(gate);", "    std::thread b(gate);", "    a.join();", "    b.join();", '    std::cout << sold << "\\n";', "    return 0;", "}"].join("\n");
const SALE_GOALS = [["lost", "Without the mutex, finish both gates with sold = 1."], ["both", "Without the mutex, finish both gates with sold = 2."], ["wait", "With the mutex, make a gate wait."], ["safe", "With the mutex, finish both gates. Can you get anything but 2?"]] as const;
export function LostSaleLabCpp() {
  const [s, setS] = useState(() => saleStart(false));
  const [say, setSay] = useState("Each gate sells one ticket. Two tickets, so sold should end at 2.");
  const [won, setWon] = useState<Won>(new Set());
  const step = (g: Gate) => {
    const r = saleStep(s, g), n = r.sale;
    setS(n); setSay(r.say);
    if (r.blocked && r.say.includes("waits")) add(setWon, "wait");
    if (!r.blocked && saleDone(n, "a") && saleDone(n, "b")) add(setWon, n.locked ? "safe" : n.sold === 1 ? "lost" : "both");
  };
  const restart = (locked: boolean) => { setS(saleStart(locked)); setSay(locked ? "Now each gate must hold the mutex for its three steps." : "No mutex. Every order of steps is possible."); };
  return (
    <section className="box turn lab wide" aria-label="Lose a sale">
      <div className="head"><span>Lose a sale</span>{count(won, SALE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Before each step, say what sold will be at the end.</p>
        <div className="row" role="group" aria-label="Mutex">
          <button type="button" className="btn" aria-pressed={!s.locked} onClick={() => restart(false)}>Without a mutex</button>
          <button type="button" className="btn" aria-pressed={s.locked} onClick={() => restart(true)}>With a mutex</button>
        </div>
        <div className="cpat-cols two">
          {(["a", "b"] as const).map((g) => <Steps key={g} title={`gate ${g}: seen = ${s.seen[g]}`} lines={saleLines(s.locked)} at={s.at[g]} note={saleDone(s, g) ? "finished" : s.owner === g ? "holds the mutex" : undefined} />)}
        </div>
        <div className="row" role="group" aria-label="Next step">
          {(["a", "b"] as const).map((g) => <button key={g} type="button" className="btn" onClick={() => step(g)}>Next step of gate {g}</button>)}
          <button type="button" className="btn quiet" onClick={() => restart(s.locked)}>Start again</button>
        </div>
        <p className="mono cpat-gap">sold = {s.sold}{s.locked ? `, mutex: ${s.owner ? `held by gate ${s.owner}` : "free"}` : ""}</p>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={SALE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- condition variables: the website and the printer ---------- */
export type PrinterState = "running" | "asleep" | "woken" | "finished" | "broken";
export interface Desk { condition: boolean; queue: number[]; next: number; closed: boolean; printer: PrinterState; printed: number[]; lostBell: boolean }
export type DeskMove = "push" | "notify" | "close" | "printer" | "spurious";
export const deskStart = (condition: boolean): Desk => ({ condition, queue: [], next: 1, closed: false, printer: "running", printed: [], lostBell: false });
export const printerLines = (condition: boolean) => condition
  ? ["std::unique_lock<std::mutex> lock(m);", "bell.wait(lock, [] { return !bookings.empty() || closed; });", "if (bookings.empty()) break;", "print(bookings.front()); bookings.pop();"]
  : ["std::unique_lock<std::mutex> lock(m);", "bell.wait(lock);", "print(bookings.front()); bookings.pop();"];
export function deskMove(d: Desk, move: DeskMove): { desk: Desk; say: string } {
  const wake = (all: boolean) => d.printer === "asleep" ? { printer: "woken" as const, lostBell: false } : { lostBell: d.printer === "running" && !all ? true : d.lostBell };
  if (d.printer === "broken") return { desk: d, say: "The printer took a booking from an empty list. That is undefined behaviour: the program is broken. Start again." };
  if (move === "push") {
    if (d.closed) return { desk: d, say: "The list is closed. No more bookings come." };
    return { desk: { ...d, queue: [...d.queue, d.next], next: d.next + 1 }, say: `Booking ${d.next} is in the list. Nobody has rung yet.` };
  }
  if (move === "notify") {
    const w = wake(false);
    return { desk: { ...d, ...w }, say: d.printer === "asleep" ? "The bell wakes the printer. It will lock again and look." : "Nobody sleeps, so nobody hears the bell. The ring is gone." };
  }
  if (move === "close") {
    if (d.closed) return { desk: d, say: "The list is already closed." };
    return { desk: { ...d, closed: true, ...wake(true) }, say: `closed = true, and notify_all.${d.printer === "asleep" ? " The printer wakes up." : ""}` };
  }
  if (move === "spurious") {
    if (d.printer !== "asleep") return { desk: d, say: "The printer is not asleep. Only a sleeping thread can wake up." };
    return { desk: { ...d, printer: "woken" }, say: "The system woke the printer, although nobody rang. C++ allows this." };
  }
  // The printer does its next step.
  if (d.printer === "finished") return { desk: d, say: "The printer has stopped." };
  if (d.printer === "asleep") return { desk: d, say: "The printer sleeps. It costs nothing, and it does nothing until somebody rings." };
  const take = (): { desk: Desk; say: string } => {
    if (!d.queue.length) return { desk: { ...d, printer: "broken" }, say: "The printer woke up and took front() of an empty list. Undefined behaviour. Nothing checked whether a booking was there." };
    const [first, ...rest] = d.queue;
    return { desk: { ...d, queue: rest, printed: [...d.printed, first], printer: "running" }, say: `The printer prints the ticket for booking ${first}.` };
  };
  if (d.condition) {
    if (d.queue.length) return take();
    if (d.closed) return { desk: { ...d, printer: "finished" }, say: "The list is empty and closed. The printer stops cleanly." };
    return { desk: { ...d, printer: "asleep" }, say: d.printer === "woken" ? "It looked again: still nothing. Back to sleep, no harm done." : "The condition is false: the printer gives the mutex back and sleeps." };
  }
  if (d.printer === "woken") return take();
  return { desk: { ...d, printer: "asleep" }, say: d.queue.length ? `The printer sleeps without looking, although ${d.queue.length === 1 ? "a booking waits" : `${d.queue.length} bookings wait`}. If nobody rings again, it sleeps forever.` : "The printer sleeps without looking at the list." };
}
const DESK_GOALS = [["print", "Print a ticket."], ["sleep", "With the condition, make the printer sleep on an empty list."], ["lost", "Without the condition, let the printer sleep although a booking waits."], ["broken", "Without the condition, let the printer take from an empty list."], ["finished", "With the condition, print everything and stop the printer cleanly."]] as const;
export function WaitQueueLabCpp() {
  const [d, setD] = useState(() => deskStart(true));
  const [say, setSay] = useState("The printer is about to wait. The list is empty.");
  const [won, setWon] = useState<Won>(new Set());
  const go = (move: DeskMove) => {
    const r = deskMove(d, move), n = r.desk;
    setD(n); setSay(r.say);
    if (n.printed.length > d.printed.length) add(setWon, "print");
    if (n.condition && n.printer === "asleep" && d.printer !== "asleep") add(setWon, "sleep");
    if (!n.condition && n.printer === "asleep" && n.queue.length) add(setWon, "lost");
    if (n.printer === "broken") add(setWon, "broken");
    if (n.printer === "finished" && n.printed.length) add(setWon, "finished");
  };
  const restart = (condition: boolean) => { setD(deskStart(condition)); setSay(condition ? "wait with a condition." : "wait without a condition. Careful."); };
  const state = { running: "about to wait", asleep: "asleep", woken: "woken up", finished: "stopped", broken: "broken" }[d.printer];
  return (
    <section className="box turn lab wide" aria-label="The website and the printer">
      <div className="head"><span>The website and the printer</span>{count(won, DESK_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="How the printer waits">
          <button type="button" className="btn" aria-pressed={d.condition} onClick={() => restart(true)}>wait with a condition</button>
          <button type="button" className="btn" aria-pressed={!d.condition} onClick={() => restart(false)}>wait without a condition</button>
        </div>
        <div className="cpat-gap"><CodeView code={printerLines(d.condition).join("\n")} language="cpp" label="One round of the printer" /></div>
        <div className="row cpat-gap" role="group" aria-label="The website">
          <button type="button" className="btn" onClick={() => go("push")}>Website: add booking {d.next}</button>
          <button type="button" className="btn" onClick={() => go("notify")}>Website: notify_one</button>
          <button type="button" className="btn" onClick={() => go("close")}>Website: close the list</button>
        </div>
        <div className="row" role="group" aria-label="The printer and the system">
          <button type="button" className="btn" onClick={() => go("printer")}>Printer: next step</button>
          <button type="button" className="btn" onClick={() => go("spurious")}>System: wake the printer for no reason</button>
        </div>
        <p className="mono cpat-gap">list: [{d.queue.join(", ")}]{d.closed ? ", closed" : ""} | printer: {state}</p>
        <pre className="out" role="group" aria-label="Printed tickets">{d.printed.map((n) => `Ticket for booking ${n}`).join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={DESK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- atomics: the last seat ---------- */
export type SeatWay = "check" | "cas";
export interface Seats { way: SeatWay; seats: number; at: Record<Gate, number>; seen: Record<Gate, number>; result: Record<Gate, "" | "sold" | "refused">; retries: number }
export const seatLines = (way: SeatWay) => way === "check"
  ? ["if (seats > 0) {", "    seats--; return true;   // sold"]
  : ["int seen = seats.load();", "while (seen > 0) { if (seats.compare_exchange_weak(seen, seen - 1)) return true; }"];
export const seatsStart = (way: SeatWay): Seats => ({ way, seats: 1, at: { a: 0, b: 0 }, seen: { a: 0, b: 0 }, result: { a: "", b: "" }, retries: 0 });
export function seatStep(s: Seats, g: Gate): { seats: Seats; say: string; blocked: boolean } {
  if (s.result[g]) return { seats: s, say: `Gate ${g} has finished: ${s.result[g]}.`, blocked: true };
  const set = (part: Partial<Seats>, say: string) => ({ seats: { ...s, ...part }, say, blocked: false });
  const at = { ...s.at, [g]: s.at[g] + 1 }, seen = { ...s.seen, [g]: s.seats };
  if (s.way === "check") {
    if (s.at[g] === 0) return s.seats > 0 ? set({ at, seen }, `Gate ${g} sees seats = ${s.seats}. It decides to sell.`) : set({ at, seen, result: { ...s.result, [g]: "refused" } }, `Gate ${g} sees no seat left and refuses.`);
    return set({ at, seats: s.seats - 1, result: { ...s.result, [g]: "sold" } }, `Gate ${g} takes a seat: seats = ${s.seats - 1}.${s.seats - 1 < 0 ? " One seat, two tickets." : ""}`);
  }
  if (s.at[g] === 0) return s.seats > 0 ? set({ at, seen }, `Gate ${g} looks: seen = ${s.seats}.`) : set({ at, seen, result: { ...s.result, [g]: "refused" } }, `Gate ${g} looks: no seat. It refuses.`);
  if (s.seats === s.seen[g]) return set({ at, seats: s.seats - 1, result: { ...s.result, [g]: "sold" } }, `seats is still ${s.seen[g]}, so the exchange works: seats = ${s.seats - 1}. Gate ${g} has sold.`);
  if (s.seats <= 0) return set({ at, seen, result: { ...s.result, [g]: "refused" }, retries: s.retries + 1 }, `The exchange fails: seats is ${s.seats} now, not ${s.seen[g]}. seen becomes ${s.seats}, the loop ends, and gate ${g} refuses.`);
  return set({ seen, retries: s.retries + 1 }, `The exchange fails: seats changed to ${s.seats}. Gate ${g} tries again with the fresh value.`);
}
/** Every final count of seats that some order of the steps can give. */
export function seatOutcomes(way: SeatWay): number[] {
  const found = new Set<number>(), walk = (s: Seats) => {
    if (s.result.a && s.result.b) { found.add(s.seats); return; }
    for (const g of ["a", "b"] as const) { const r = seatStep(s, g); if (!r.blocked) walk(r.seats); }
  };
  walk(seatsStart(way));
  return [...found].sort();
}
const SEAT_GOALS = [["oversell", "With check-then-act, sell the last seat twice."], ["fair", "With check-then-act, end with one ticket. Was it luck?"], ["retry", "With compare_exchange, make one exchange fail."], ["safe", "With compare_exchange, let both gates finish. Can you sell twice?"]] as const;
export function LastSeatLabCpp() {
  const [s, setS] = useState(() => seatsStart("check"));
  const [say, setSay] = useState("One seat is left. Both gates want it.");
  const [won, setWon] = useState<Won>(new Set());
  const step = (g: Gate) => {
    const r = seatStep(s, g), n = r.seats;
    setS(n); setSay(r.say);
    if (n.retries > s.retries) add(setWon, "retry");
    if (n.result.a && n.result.b && !r.blocked) add(setWon, n.way === "cas" ? "safe" : n.seats < 0 ? "oversell" : "fair");
  };
  const restart = (way: SeatWay) => { setS(seatsStart(way)); setSay(way === "check" ? "Check, then act: two atomic steps." : "compare_exchange: the check and the change in one step."); };
  return (
    <section className="box turn lab wide" aria-label="The last seat">
      <div className="head"><span>The last seat</span>{count(won, SEAT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="How the gates sell">
          <button type="button" className="btn" aria-pressed={s.way === "check"} onClick={() => restart("check")}>Check, then act</button>
          <button type="button" className="btn" aria-pressed={s.way === "cas"} onClick={() => restart("cas")}>compare_exchange</button>
        </div>
        <div className="cpat-cols two">
          {(["a", "b"] as const).map((g) => <Steps key={g} title={`gate ${g}${s.way === "cas" ? `: seen = ${s.seen[g]}` : ""}`} lines={seatLines(s.way)} at={s.result[g] ? 9 : Math.min(s.at[g], 1)} note={s.result[g] || undefined} />)}
        </div>
        <div className="row" role="group" aria-label="Next step">
          {(["a", "b"] as const).map((g) => <button key={g} type="button" className="btn" onClick={() => step(g)}>Next step of gate {g}</button>)}
          <button type="button" className="btn quiet" onClick={() => restart(s.way)}>Start again</button>
        </div>
        <p className="mono cpat-gap">seats = {s.seats}</p>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={SEAT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- futures: a ticket for a result ---------- */
export type Policy = "async" | "deferred";
export interface Fut { policy: Policy; throws: boolean; started: boolean; task: number; other: number; taken: boolean; out: string[]; ranInMain: boolean }
export type FutMove = "start" | "other" | "task" | "get";
export const TASK_STEPS = 2;
export const futStart = (policy: Policy, throws: boolean): Fut => ({ policy, throws, started: false, task: 0, other: 0, taken: false, out: [], ranInMain: false });
export function futMove(f: Fut, move: FutMove): { fut: Fut; say: string; goal: "overlap" | "wait" | "deferred" | "catch" | "twice" | null } {
  const set = (part: Partial<Fut>, say: string, goal: ReturnType<typeof futMove>["goal"] = null) => ({ fut: { ...f, ...part }, say, goal });
  if (move === "start") return f.started ? set({}, "The task was already started. One std::async, one future.") : set({ started: true }, f.policy === "async" ? "std::async has started a new thread and handed back a future. main goes on at once." : "std::async has handed back a future. The task has not started: it waits for get.");
  if (move === "other") return set({ other: f.other + 1, out: [...f.out, "main: other work"] }, f.started && f.policy === "async" && f.task < TASK_STEPS ? "main works, and the task can work at the same time." : "main does some other work.");
  if (move === "task") {
    if (!f.started) return set({}, "There is no task yet. main must call std::async first.");
    if (f.policy === "deferred") return set({}, "A deferred task does nothing by itself. It runs only when somebody calls get.");
    if (f.task >= TASK_STEPS) return set({}, `The task has finished. Its ${f.throws ? "exception" : "result"} waits in the future.`);
    const task = f.task + 1;
    return set({ task }, task < TASK_STEPS ? "The task does a step of its work, in its own thread." : f.throws ? "The task throws. The future keeps the exception." : "The task has finished. The result, 39, waits in the future.", f.other > 0 && task === 1 ? "overlap" : null);
  }
  if (!f.started) return set({}, "There is no future yet to call get on.");
  if (f.taken) return set({ out: [...f.out, "terminate: std::future_error: No associated state"] }, "The first get moved the result out. The future is empty, and a second get throws std::future_error.", "twice");
  const finish = (ranInMain: boolean) => set({ taken: true, task: TASK_STEPS, ranInMain, out: [...f.out, f.throws ? "caught: no sensor" : "price: 39"] },
    `${ranInMain ? "get ran the whole task now, in main. " : ""}${f.throws ? "get throws the stored exception in main, and the catch around get handles it." : "get gives back 39."}`, ranInMain ? "deferred" : f.throws ? "catch" : null);
  if (f.policy === "deferred") return finish(true);
  if (f.task < TASK_STEPS) return set({}, "main waits at get: the task has not finished yet. Let the task work.", "wait");
  return finish(false);
}
const FUT_GOALS = [["overlap", "With async, let main and the task both work before get."], ["wait", "Make main wait at get."], ["deferred", "Run a deferred task. Which thread runs it?"], ["catch", "Let the task throw, and catch the exception at get."], ["twice", "Call get twice."]] as const;
export function FutureLabCpp() {
  const [f, setF] = useState(() => futStart("async", false));
  const [say, setSay] = useState("main has not started anything yet.");
  const [won, setWon] = useState<Won>(new Set());
  const go = (move: FutMove) => { const r = futMove(f, move); setF(r.fut); setSay(r.say); add(setWon, r.goal); };
  const restart = (policy: Policy, throws: boolean) => { setF(futStart(policy, throws)); setSay(`std::launch::${policy}${throws ? ", and the task will throw" : ""}.`); };
  const task = !f.started ? "not started" : f.policy === "deferred" && !f.taken ? "waits for get" : f.task >= TASK_STEPS ? (f.ranInMain ? "ran in main" : "finished") : `working, step ${f.task} of ${TASK_STEPS}`;
  return (
    <section className="box turn lab wide" aria-label="A ticket for a result">
      <div className="head"><span>A ticket for a result</span>{count(won, FUT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Policy">
          <button type="button" className="btn" aria-pressed={f.policy === "async"} onClick={() => restart("async", f.throws)}>std::launch::async</button>
          <button type="button" className="btn" aria-pressed={f.policy === "deferred"} onClick={() => restart("deferred", f.throws)}>std::launch::deferred</button>
          <button type="button" className="btn" aria-pressed={f.throws} onClick={() => restart(f.policy, !f.throws)}>The task throws: {f.throws ? "yes" : "no"}</button>
        </div>
        <div className="cpat-gap"><CodeView code={[`std::future<int> price = std::async(std::launch::${f.policy}, lookup);`, "// ... other work ...", "try {", "    std::cout << \"price: \" << price.get();", "} catch (const std::runtime_error& e) {", "    std::cout << \"caught: \" << e.what();", "}"].join("\n")} language="cpp" label="main" /></div>
        <div className="row cpat-gap" role="group" aria-label="Steps">
          <button type="button" className="btn" onClick={() => go("start")}>main: std::async</button>
          <button type="button" className="btn" onClick={() => go("other")}>main: other work</button>
          <button type="button" className="btn" onClick={() => go("task")}>task: next step</button>
          <button type="button" className="btn" onClick={() => go("get")}>main: get()</button>
        </div>
        <p className="mono cpat-gap">task: {task} | future: {!f.started ? "none" : f.taken ? "empty" : f.task >= TASK_STEPS ? (f.throws ? "holds an exception" : "holds 39") : "nothing yet"}</p>
        <pre className="out" role="group" aria-label="What happened">{f.out.join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={FUT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- design patterns: which one fits? ---------- */
export const PATTERNS = ["strategy", "observer", "factory", "RAII", "no pattern"] as const;
export type PatternName = (typeof PATTERNS)[number];
export const PATTERN_CARDS: readonly { problem: string; fits: PatternName; why: string }[] = [
  { problem: "The price of a ticket is computed in one of several ways, and the office adds a new way every season.", fits: "strategy", why: "The way of computing changes, the code that sells does not. Pass the rule in." },
  { problem: "When a cabin door opens during the ride, the display, the log and the brake must all react.", fits: "observer", why: "One event, several parts that react, and more may come. The door should not know them all." },
  { problem: "A settings file says cabin, gondola or train, and the program must make the right object.", fits: "factory", why: "One place turns a word into an object. The rest of the program only sees the contract." },
  { problem: "A file of the day must always be closed, also when an exception jumps out of the function.", fits: "RAII", why: "A guard object closes it in its destructor, on every way out of the scope." },
  { problem: "The report adds up the passengers of the day. There is one way to add, and nobody needs another.", fits: "no pattern", why: "A plain function is the best design here. A pattern would only add parts." },
  { problem: "Rafael wants to sort the list of trips by price today, and by time tomorrow, with the same sorting code.", fits: "strategy", why: "The comparison is the strategy. std::sort takes it as a lambda." },
  { problem: "A mutex must be unlocked again, whatever happens in the locked part.", fits: "RAII", why: "std::lock_guard is RAII: it unlocks in its destructor." },
];
export function pickPattern(card: number, choice: PatternName): { right: boolean; say: string } {
  const c = PATTERN_CARDS[card];
  if (choice === c.fits) return { right: true, say: c.why };
  const hint: Record<PatternName, string> = {
    strategy: "A strategy is for one step that can be done in several ways. Is that the problem here?",
    observer: "An observer is for one event that several parts must hear about. Is there such an event?",
    factory: "A factory makes objects from a name or a setting. Is something made here?",
    RAII: "RAII gives something back at the end of a scope. Is there something to give back?",
    "no pattern": "Is there really only one way, with nothing that changes or reacts?",
  };
  return { right: false, say: hint[choice] };
}
export function PatternPickLabCpp() {
  const [card, setCard] = useState(0);
  const [say, setSay] = useState("Read the problem, then choose.");
  const [solved, setSolved] = useState<Won>(new Set());
  const [tries, setTries] = useState(0);
  const pick = (p: PatternName) => {
    const r = pickPattern(card, p);
    setTries((t) => t + 1); setSay(r.right ? `Right. ${r.say}` : r.say);
    if (r.right) setSolved((w) => new Set(w).add(String(card)));
  };
  const go = (n: number) => { setCard((n + PATTERN_CARDS.length) % PATTERN_CARDS.length); setSay("Read the problem, then choose."); };
  const goals = PATTERN_CARDS.map((_, i) => [String(i), `Card ${i + 1}`] as const);
  return (
    <section className="box turn lab wide" aria-label="Which pattern fits?">
      <div className="head"><span>Which pattern fits?</span>{count(solved, goals)}</div>
      <div className="pad">
        <p className="lead-in">Card {card + 1} of {PATTERN_CARDS.length}</p>
        <p className="cpat-card">{PATTERN_CARDS[card].problem}</p>
        <div className="row" role="group" aria-label="Patterns">{PATTERNS.map((p) => <button key={p} type="button" className="btn" onClick={() => pick(p)}>{p}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row">
          <button type="button" className="btn quiet" onClick={() => go(card - 1)}>Previous card</button>
          <button type="button" className="btn quiet" onClick={() => go(card + 1)}>Next card</button>
          <small className="muted">{tries} choices so far</small>
        </div>
        <Goals items={goals} won={solved} />
      </div>
    </section>
  );
}

/* ---------- stable interfaces: does the old caller still build? ---------- */
export const BREAK_CHANGES = {
  none: { label: "No change", header: "int price(int trip);", body: "int price(int trip) {\n    return 20 + trip * 5;\n}" },
  add: { label: "Add a new function price_for_group", header: "int price(int trip);\nint price_for_group(int trip, int people);", body: "int price(int trip) {\n    return 20 + trip * 5;\n}\n\nint price_for_group(int trip, int people) {\n    return price(trip) * people * 8 / 10;\n}" },
  param: { label: "Add a parameter season", header: "int price(int trip, int season);", body: "int price(int trip, int season) {\n    return 20 + trip * 5 + season;\n}" },
  default: { label: "Add a parameter season = 0", header: "int price(int trip, int season = 0);", body: "int price(int trip, int season) {\n    return 20 + trip * 5 + season;\n}" },
  overload: { label: "Add an overload price(trip, season)", header: "int price(int trip);\nint price(int trip, int season);", body: "int price(int trip) {\n    return 20 + trip * 5;\n}\n\nint price(int trip, int season) {\n    return price(trip) + season;\n}" },
  rename: { label: "Rename price to fare", header: "int fare(int trip);", body: "int fare(int trip) {\n    return 20 + trip * 5;\n}" },
  cents: { label: "Give the price in cents", header: "int price(int trip);", body: "int price(int trip) {\n    return (20 + trip * 5) * 100;\n}" },
} as const;
export type BreakChange = keyof typeof BREAK_CHANGES;
export const breakProgram = (c: BreakChange) => [
  "// file: main.cpp", "#include <iostream>", '#include "price.hpp"', "", "int main() {", "    int money = 50;", "    int cost = price(4);",
  '    std::cout << "Trip 4: " << cost << (cost <= money ? ", you can buy it" : ", too expensive") << "\\n";', "    return 0;", "}",
  "// file: price.hpp", "#pragma once", "", BREAK_CHANGES[c].header,
  "// file: price.cpp", '#include "price.hpp"', "", BREAK_CHANGES[c].body, ""].join("\n");
/** What happens to the old caller: an error of the compiler, or what it prints. */
export function breakResult(c: BreakChange): { builds: boolean; out: string; kind: "same" | "loud" | "silent"; say: string } {
  if (c === "param") return { builds: false, out: "error: too few arguments to function 'int price(int, int)'", kind: "loud", say: "The old call passes one value, and the function wants two. Loud, and it points to the caller. Nothing wrong reaches a customer." };
  if (c === "rename") return { builds: false, out: "error: 'price' was not declared in this scope", kind: "loud", say: "No function called price exists any more. Every caller must change." };
  if (c === "cents") return { builds: true, out: "Trip 4: 4000, too expensive", kind: "silent", say: "It builds without a warning, and it is wrong. The caller still thinks in whole units. This is the most dangerous kind of change." };
  return { builds: true, out: "Trip 4: 40, you can buy it", kind: "same", say: { none: "The old caller, as it was written.", add: "Something new beside the old. The old caller does not even know it exists.", default: "The compiler puts in 0 for the season. The old call means what it always meant.", overload: "The call with one value finds the old form. The new form reuses it." }[c] };
}
const BREAK_GOALS = [["same", "Make a change that the old caller does not notice."], ["loud", "Make a change that the compiler refuses."], ["silent", "Make a change that builds, and is wrong."], ["all", "Try all six changes."]] as const;
export function BreakLabCpp() {
  const [c, setC] = useState<BreakChange>("none");
  const [tried, setTried] = useState<Set<BreakChange>>(new Set());
  const [won, setWon] = useState<Won>(new Set());
  const r = breakResult(c);
  const pick = (n: BreakChange) => {
    setC(n);
    const t = new Set(tried).add(n); setTried(t);
    if (n !== "none") add(setWon, breakResult(n).kind);
    if ((Object.keys(BREAK_CHANGES) as BreakChange[]).every((k) => k === "none" || t.has(k))) add(setWon, "all");
  };
  return (
    <section className="box turn lab wide" aria-label="Does the old caller still build?">
      <div className="head"><span>Does the old caller still build?</span>{count(won, BREAK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">main.cpp was written by another team, and nobody will change it. You change only price.hpp and price.cpp. Say what happens before you look.</p>
        <div className="settings"><label>The change <select value={c} onChange={(e) => pick(e.target.value as BreakChange)}>{(Object.keys(BREAK_CHANGES) as BreakChange[]).map((k) => <option key={k} value={k}>{BREAK_CHANGES[k].label}</option>)}</select></label></div>
        <div className="cpat-gap"><CodeView code={breakProgram(c)} language="cpp" label="The three files" /></div>
        <pre className="out" role="group" aria-label="What happens">{r.out}</pre>
        <p className="lab-says" aria-live="polite">{r.say}</p>
        <Goals items={BREAK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- value types: does the compiler catch the mix-up? ---------- */
export const STRONG_CALLS = ["speed(way, time)", "speed(time, way)", "speed(1200, 150)", "speed(Metres(1200), Seconds(150))"] as const;
export type StrongCall = (typeof STRONG_CALLS)[number];
export type StrongKind = "int" | "explicit" | "implicit";
export interface Strong { kind: StrongKind; call: StrongCall }
const wrapper = (name: string, explicit: boolean) => [`class ${name} {`, "public:", `    ${explicit ? "explicit " : ""}${name}(int value) : value_(value) {}`, "    int value() const { return value_; }", "private:", "    int value_ = 0;", "};", ""];
export const strongProgram = ({ kind, call }: Strong) => ["#include <iostream>", "",
  ...(kind === "int" ? ["int speed(int way, int time) {", "    return way / time;", "}"] : [...wrapper("Metres", kind === "explicit"), ...wrapper("Seconds", kind === "explicit"), "int speed(Metres way, Seconds time) {", "    return way.value() / time.value();", "}"]),
  "", "int main() {", ...(!call.includes("way") ? [] : kind === "int" ? ["    int way = 1200;", "    int time = 150;"] : ["    Metres way(1200);", "    Seconds time(150);"]), `    std::cout << ${call} << "\\n";`, "    return 0;", "}"].join("\n");
/** What the compiler and the program do: the error, or the printed speed. */
export function strongResult({ kind, call }: Strong): { builds: boolean; out: string; say: string } {
  if (kind === "int") {
    if (call === STRONG_CALLS[3]) return { builds: false, out: "error: 'Metres' was not declared in this scope", say: "With plain int, there is no type Metres at all." };
    if (call === STRONG_CALLS[1]) return { builds: true, out: "0", say: "It builds, and it is wrong: 150 / 1200 is 0. For the compiler, an int is an int." };
    return { builds: true, out: "8", say: call === STRONG_CALLS[2] ? "It builds, and it is right today. Nothing says which number is which." : "Right, because the order happens to be right." };
  }
  if (call === STRONG_CALLS[1]) return { builds: false, out: "error: could not convert 'time' from 'Seconds' to 'Metres'", say: "The mix-up is a compile error now. Nothing wrong can reach a cabin." };
  if (call === STRONG_CALLS[2] && kind === "explicit") return { builds: false, out: "error: could not convert '1200' from 'int' to 'Metres'", say: "explicit: a plain number does not become Metres by itself. Write Metres(1200) on purpose." };
  if (call === STRONG_CALLS[2]) return { builds: true, out: "8", say: "Without explicit, 1200 quietly becomes Metres and 150 becomes Seconds. Swap them, and it still compiles. The protection has a hole." };
  return { builds: true, out: "8", say: call === STRONG_CALLS[3] ? "Every number says what it is, right in the call." : "The types fit the parameters." };
}
const STRONG_GOALS = [["silent", "Get a wrong speed that the compiler did not stop."], ["caught", "Let the compiler refuse the swapped call."], ["hole", "Find a call that only explicit stops."], ["clear", "Build a call that says in itself what each number is."]] as const;
export function StrongLabCpp() {
  const [s, setS] = useState<Strong>({ kind: "int", call: STRONG_CALLS[1] });
  const [won, setWon] = useState<Won>(new Set());
  const r = strongResult(s);
  const change = (part: Partial<Strong>) => {
    const n = { ...s, ...part }, nr = strongResult(n);
    setS(n);
    if (nr.builds && nr.out === "0") add(setWon, "silent");
    if (!nr.builds && n.call === STRONG_CALLS[1] && n.kind !== "int") add(setWon, "caught");
    if (!nr.builds && n.call === STRONG_CALLS[2]) add(setWon, "hole");
    if (nr.builds && n.call === STRONG_CALLS[3]) add(setWon, "clear");
  };
  return (
    <section className="box turn lab wide" aria-label="Does the compiler catch the mix-up?">
      <div className="head"><span>Does the compiler catch the mix-up?</span>{count(won, STRONG_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The types <select value={s.kind} onChange={(e) => change({ kind: e.target.value as StrongKind })}><option value="int">plain int</option><option value="explicit">Metres and Seconds, explicit</option><option value="implicit">Metres and Seconds, without explicit</option></select></label>
          <label>The call <select className="mono" value={s.call} onChange={(e) => change({ call: e.target.value as StrongCall })}>{STRONG_CALLS.map((c) => <option key={c}>{c}</option>)}</select></label>
        </div>
        <div className="cpat-gap"><CodeView code={strongProgram(s)} language="cpp" label="The program" /></div>
        <pre className="out" role="group" aria-label="What happens">{r.out}</pre>
        <p className="lab-says" aria-live="polite">{r.say}</p>
        <Goals items={STRONG_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- error design: which tool for which failure? ---------- */
export const ERROR_TOOLS = ["assert", "std::optional", "variant with a reason", "exception"] as const;
export type ErrorTool = (typeof ERROR_TOOLS)[number];
export const ERROR_CARDS: readonly { failure: string; fits: ErrorTool; why: string }[] = [
  { failure: "The list of free seats has more seats than the cabin, although the code should never allow that.", fits: "assert", why: "A broken rule of the program is a bug. Stop, and fix the code." },
  { failure: "A customer asks for cabin 42, and there is no cabin 42. No reason is needed: it simply does not exist.", fits: "std::optional", why: "Normal, close to the caller, and one way to fail: maybe a value." },
  { failure: "A booking line can miss the name, have too many seats or name a trip that does not exist, and the customer must see which.", fits: "variant with a reason", why: "Expected, and the caller must know why. Carry the reason in the result." },
  { failure: "The database refuses to store a booking, five calls below the loop that handles requests.", fits: "exception", why: "Rare, deep, and only the loop over requests can react. Let it fly to the boundary." },
  { failure: "The constructor of Seconds gets 0, which is not a valid time.", fits: "exception", why: "A constructor has no return value. Throwing is the way to refuse to make an object." },
  { failure: "The word that a customer typed is not a number. It happens many times a day.", fits: "std::optional", why: "Common and close. An exception would be slow and hide the normal path. (A variant would also be fine if you want to say why.)" },
  { failure: "The network connection to the website drops in the middle of reading a request.", fits: "exception", why: "Rare, and the reading code deep down cannot fix it. The request handler reports it and goes on with the next customer." },
];
export function chooseTool(card: number, tool: ErrorTool): { right: boolean; say: string } {
  const c = ERROR_CARDS[card];
  if (tool === c.fits) return { right: true, say: c.why };
  const hint: Record<ErrorTool, string> = {
    assert: "assert is for bugs: a rule of the program that a correct program never breaks. Is this a mistake in the code?",
    "std::optional": "An optional says only \"no value\". Does the caller need more, or is this not normal at all?",
    "variant with a reason": "A reason in the result helps when failing is normal and the caller must know why. Is that the case here?",
    exception: "An exception is for rare failures that only a part far up can handle. Is it rare, and is the caller far away?",
  };
  return { right: false, say: hint[tool] };
}
export function ErrorChoiceLabCpp() {
  const [card, setCard] = useState(0);
  const [say, setSay] = useState("Read the failure. How often does it happen, and who can fix it?");
  const [solved, setSolved] = useState<Won>(new Set());
  const pick = (t: ErrorTool) => { const r = chooseTool(card, t); setSay(r.right ? `Right. ${r.say}` : r.say); if (r.right) setSolved((w) => new Set(w).add(String(card))); };
  const go = (n: number) => { setCard((n + ERROR_CARDS.length) % ERROR_CARDS.length); setSay("Read the failure. How often does it happen, and who can fix it?"); };
  const goals = ERROR_CARDS.map((_, i) => [String(i), `Card ${i + 1}`] as const);
  return (
    <section className="box turn lab wide" aria-label="Which tool for which failure?">
      <div className="head"><span>Which tool for which failure?</span>{count(solved, goals)}</div>
      <div className="pad">
        <p className="lead-in">Card {card + 1} of {ERROR_CARDS.length}</p>
        <p className="cpat-card">{ERROR_CARDS[card].failure}</p>
        <div className="row" role="group" aria-label="Tools">{ERROR_TOOLS.map((t) => <button key={t} type="button" className="btn mono" onClick={() => pick(t)}>{t}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row">
          <button type="button" className="btn quiet" onClick={() => go(card - 1)}>Previous card</button>
          <button type="button" className="btn quiet" onClick={() => go(card + 1)}>Next card</button>
        </div>
        <Goals items={goals} won={solved} />
      </div>
    </section>
  );
}
