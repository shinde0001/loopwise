"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust Advanced modules "Concurrency" and "Data structures and algorithms".
   The programs and rules are exported, so tests/unit/rsaconc.test.ts can check them against the real compiler. */

const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

/* ---------- Threads: many orders, one total ---------- */
export const SCHEDULE_A = [10, 20, 30] as const;
export const SCHEDULE_B = [40, 25, 25] as const;
export const SCHEDULE_TOTAL = [...SCHEDULE_A, ...SCHEDULE_B].reduce((a, b) => a + b, 0);
export const SCHEDULE_PROGRAM = `use std::thread;

fn main() {
    let a = thread::spawn(|| 10 + 20 + 30);
    let b = thread::spawn(|| 40 + 25 + 25);
    let total = a.join().unwrap() + b.join().unwrap();
    println!("Total: {}", total);
}
`;
/** Every way in which two threads of three steps each can take turns: strings of A and B. */
export function interleavings(a = 3, b = 3): string[] {
  if (a === 0) return ["B".repeat(b)];
  if (b === 0) return ["A".repeat(a)];
  return [...interleavings(a - 1, b).map((s) => "A" + s), ...interleavings(a, b - 1).map((s) => "B" + s)];
}
/** The lines that the two machines print, if they take turns as the order says. */
export function schedulePrint(order: string): string[] {
  let a = 0, b = 0;
  return [...order].map((m) => (m === "A" ? `Machine A sold ${SCHEDULE_A[a++]}` : `Machine B sold ${SCHEDULE_B[b++]}`));
}
const SCHEDULES = interleavings();
export const scheduleAt = (run: number) => (run * 7 + 3) % SCHEDULES.length;
const SCHEDULE_GOALS = [["orders", "See three different orders of the same six lines."], ["total", "Run five times, and see that the total after the joins never changes."]] as const;

export function ScheduleLabRsa() {
  const [runs, setRuns] = useState<number[]>([]);
  const last = runs.length ? SCHEDULES[runs[runs.length - 1]] : null;
  const won = new Set<string>();
  if (new Set(runs).size >= 3) won.add("orders");
  if (runs.length >= 5) won.add("total");
  return (
    <section className="box turn lab" aria-label="Two threads that print">
      <div className="head"><span>The same program, run again and again</span>{count(won, SCHEDULE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Two machines print each sale as it happens. Each run, the system lets them take turns in another way. Run the program again.</p>
        <div className="row"><button type="button" className="btn" onClick={() => setRuns([...runs, scheduleAt(runs.length)])}>Run it again</button>{runs.length > 0 && <button type="button" className="btn" onClick={() => setRuns([])}>Start over</button>}</div>
        <div aria-live="polite">{last ? <div className="result">
          <b>Run {runs.length}</b>
          <pre tabIndex={0} className="out" style={wrap}>{schedulePrint(last).join("\n")}</pre>
          <p>After both joins, main adds the two results: <b>Total: {SCHEDULE_TOTAL}</b>. Every run.</p>
          <p className="muted">Different orders seen so far: {new Set(runs).size}. Possible orders: {SCHEDULES.length}.</p>
        </div> : <p className="lab-says">Nothing has run yet.</p>}</div>
        <Goals items={SCHEDULE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- move: what does Rust say to each way of giving a list to a thread? ---------- */
export const moveProgram = (body: string) => `use std::thread;

fn main() {
    let bookings = vec![String::from("Ida"), String::from("Omar")];
${body.split("\n").map((l) => "    " + l).join("\n")}
}
`;
/** `says` is the start of the first error of the compiler; without it, the program prints `shows`. */
export const MOVE_WAYS: readonly { title: string; body: string; says?: string; shows?: string; why: string }[] = [
  { title: "borrow the list", body: "let handle = thread::spawn(|| bookings.len());\nprintln!(\"{}\", handle.join().unwrap());", says: "closure may outlive the current function, but it borrows `bookings`", why: "The thread might run after main's function has ended, and Rust cannot see the join. A thread may not borrow a local value." },
  { title: "move the list, use it later", body: "let handle = thread::spawn(move || bookings.len());\nprintln!(\"{}\", handle.join().unwrap());\nprintln!(\"{}\", bookings.len());", says: "borrow of moved value: `bookings`", why: "move gave the list to the thread. The name `bookings` in main is empty now." },
  { title: "clone, then move the clone", body: "let mine = bookings.clone();\nlet handle = thread::spawn(move || mine.len());\nprintln!(\"{} {}\", handle.join().unwrap(), bookings.len());", shows: "2 2", why: "The thread owns a copy, and main still has the original. It costs one copy of the list." },
  { title: "move only the length (a number)", body: "let count = bookings.len();\nlet handle = thread::spawn(move || count * 10);\nprintln!(\"{} {}\", handle.join().unwrap(), count);", shows: "20 2", why: "A number is Copy: move gives the thread its own copy, and main keeps its own." },
  { title: "move a borrow of the list", body: "let look = &bookings;\nlet handle = thread::spawn(move || look.len());\nprintln!(\"{}\", handle.join().unwrap());", says: "`bookings` does not live long enough", why: "move takes only the reference into the thread. The list itself still belongs to main, so the borrow may end too late." },
  { title: "move the list in, and give it back", body: "let handle = thread::spawn(move || {\n    let mut more = bookings;\n    more.push(String::from(\"Kai\"));\n    more\n});\nlet back = handle.join().unwrap();\nprintln!(\"{}\", back.len());", shows: "3", why: "The list goes to the thread, the thread changes it and returns it, and join gives it back. Nothing was copied." },
];
const MOVE_GOALS = [["refused", "Find three ways that Rust refuses."], ["right", "Predict four ways correctly at the first try."]] as const;

export function MoveLabRsa() {
  const [at, setAt] = useState(0);
  const [first, setFirst] = useState<Record<number, boolean>>({});
  const w = MOVE_WAYS[at];
  const tried = at in first;
  const won = new Set<string>();
  if (Object.keys(first).filter((k) => MOVE_WAYS[Number(k)].says).length >= 3) won.add("refused");
  if (Object.values(first).filter(Boolean).length >= 4) won.add("right");
  return (
    <section className="box turn lab" aria-label="Ways to give a list to a thread">
      <div className="head"><span>How do you give the list to the thread?</span>{count(won, MOVE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a way. Predict what Rust says, then look.</p>
        <div className="row" role="group" aria-label="Choose the way">{MOVE_WAYS.map((x, i) => <button key={x.title} type="button" className="btn" aria-pressed={i === at} onClick={() => setAt(i)}>{x.title}{i in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={moveProgram(w.body)} language="rust" label={`The program: ${w.title}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [at]: !w.says })}>It builds</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [at]: !!w.says })}>The compiler refuses</button></div>}
        <div aria-live="polite">{tried && <div className={`result${first[at] ? " good" : ""}`}>
          <b>{first[at] ? "You predicted it." : "It is the other way round."}</b>
          <p>{w.says ? "The compiler refuses. It says:" : "It builds, and the program prints:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{w.says ? `error: ${w.says}` : w.shows}</pre>
          <p>{w.why}</p>
        </div>}</div>
        <Goals items={MOVE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Channels: what does recv do? ---------- */
export type Alive = { main: boolean; a: boolean; b: boolean };
export type ChannelState = { queue: string[]; alive: Alive; sent: { a: number; b: number }; say: string; stuck: boolean; closedSeen: boolean };
export type RecvKind = "message" | "waits" | "stuck" | "closed";
export const aliveCount = (al: Alive) => Number(al.main) + Number(al.a) + Number(al.b);
/** What recv does: a waiting message is always delivered; an empty channel waits while a sender lives, and is closed when none is left. */
export function recvKind(queueLen: number, alive: Alive): RecvKind {
  if (queueLen > 0) return "message";
  const n = aliveCount(alive);
  if (n === 0) return "closed";
  return n === 1 && alive.main ? "stuck" : "waits";
}
export const channelStart = (): ChannelState => ({ queue: [], alive: { main: true, a: true, b: true }, sent: { a: 0, b: 0 }, say: "The channel is empty. Three senders exist: main's own, and one clone in each machine.", stuck: false, closedSeen: false });
export type ChannelAction = "sendA" | "sendB" | "endA" | "endB" | "dropMain" | "recv";
export function channelStep(s: ChannelState, action: ChannelAction): ChannelState {
  const next: ChannelState = { ...s, queue: [...s.queue], alive: { ...s.alive }, sent: { ...s.sent } };
  if (action === "sendA" && s.alive.a) { next.sent.a++; next.queue.push(`A: sale ${next.sent.a}`); next.say = "Machine A sent a message."; }
  else if (action === "sendB" && s.alive.b) { next.sent.b++; next.queue.push(`B: sale ${next.sent.b}`); next.say = "Machine B sent a message."; }
  else if (action === "endA") { next.alive.a = false; next.say = "Machine A is finished, and its sender is dropped."; }
  else if (action === "endB") { next.alive.b = false; next.say = "Machine B is finished, and its sender is dropped."; }
  else if (action === "dropMain") { next.alive.main = false; next.say = "main dropped its own sender."; }
  else if (action === "recv") {
    const kind = recvKind(s.queue.length, s.alive);
    if (kind === "message") { next.say = `The office got "${next.queue.shift()}".`; }
    else if (kind === "closed") { next.say = "recv gives Err: the channel is empty and every sender is gone. The loop `for message in rx` ends here."; next.closedSeen = true; }
    else if (kind === "stuck") { next.say = "The office waits, and waits for ever: the only sender left is main's own, and main is the one that waits."; next.stuck = true; }
    else next.say = "The office waits. A machine may still send.";
  }
  return next;
}
const CHANNEL_GOALS = [["stuck", "Make the office wait for ever, with both machines finished."], ["closed", "Let the office read everything and see the channel close."]] as const;

export function ChannelLabRsa() {
  const [s, setS] = useState(channelStart);
  const [won, setWon] = useState<Set<string>>(new Set());
  const act = (a: ChannelAction) => {
    const n = channelStep(s, a);
    const w = new Set(won);
    if (n.stuck && !n.alive.a && !n.alive.b) w.add("stuck");
    if (n.closedSeen) w.add("closed");
    setS(n); setWon(w);
  };
  const b = (a: ChannelAction, text: string, off = false) => <button type="button" className="btn" disabled={off} onClick={() => act(a)}>{text}</button>;
  return (
    <section className="box turn lab" aria-label="Machines send, the office reads">
      <div className="head"><span>The pipe to the office</span>{count(won, CHANNEL_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Press the buttons in any order. The office calls <code>recv()</code>.</p>
        <div className="row" role="group" aria-label="Machine A">{b("sendA", "A sends a sale", !s.alive.a)}{b("endA", "A finishes", !s.alive.a)}</div>
        <div className="row" role="group" aria-label="Machine B">{b("sendB", "B sends a sale", !s.alive.b)}{b("endB", "B finishes", !s.alive.b)}</div>
        <div className="row" role="group" aria-label="main and the office">{b("dropMain", "main drops its own sender", !s.alive.main)}{b("recv", "The office calls recv()")}<button type="button" className="btn" onClick={() => { setS(channelStart()); setWon(new Set()); }}>Start over</button></div>
        <p>In the pipe: <code>{s.queue.length ? s.queue.join(" | ") : "(empty)"}</code></p>
        <p>Senders alive: <b>{aliveCount(s.alive)}</b> ({s.alive.main ? "main " : ""}{s.alive.a ? "A " : ""}{s.alive.b ? "B" : ""})</p>
        <p className="lab-says" aria-live="polite">{s.say}</p>
        <Goals items={CHANNEL_GOALS} won={won} />
      </div>
    </section>
  );
}
/** A program that makes the state `messages` waiting, `alive` senders left, and asks try_recv (which never waits). */
export const channelProgram = (messages: number, alive: number) => `use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel::<u32>();
    let mut senders = vec![tx.clone(), tx];
    for n in 0..${messages} {
        senders[0].send(n).unwrap();
    }
    senders.truncate(${alive});
    println!("{:?}", rx.try_recv());
}
`;

/* ---------- Mutex: a lost update, step by step ---------- */
export type Who = "A" | "B";
export type LockState = { board: number; pc: Record<Who, number>; reg: Record<Who, number>; holder: Who | null };
export const lockStart = (): LockState => ({ board: 10, pc: { A: 0, B: 0 }, reg: { A: 0, B: 0 }, holder: null });
export const LOCK_STEPS = ["read the free seats", "write the free seats minus one"] as const;
/** One step of one machine. Returns null if the machine is finished, or waits for the lock. */
export function lockStep(s: LockState, who: Who, useLock: boolean): LockState | null {
  const pc = s.pc[who];
  if (pc >= 2) return null;
  if (useLock && pc === 0 && s.holder !== null && s.holder !== who) return null;
  const next: LockState = { ...s, pc: { ...s.pc }, reg: { ...s.reg } };
  if (pc === 0) { next.reg[who] = s.board; if (useLock) next.holder = who; }
  else { next.board = s.reg[who] - 1; if (useLock) next.holder = null; }
  next.pc[who] = pc + 1;
  return next;
}
/** The final boards of every possible way to take turns, and how many ways give each. */
export function lockOutcomes(useLock: boolean, s: LockState = lockStart()): Record<number, number> {
  const out: Record<number, number> = {};
  const moves = (["A", "B"] as Who[]).map((w) => lockStep(s, w, useLock)).filter((n): n is LockState => n !== null);
  if (moves.length === 0) { out[s.board] = 1; return out; }
  for (const m of moves) for (const [k, v] of Object.entries(lockOutcomes(useLock, m))) out[Number(k)] = (out[Number(k)] ?? 0) + v;
  return out;
}
export const LOCK_PROGRAM = `use std::sync::{Arc, Mutex};
use std::thread;

fn main() {
    let free = Arc::new(Mutex::new(10));
    let mut handles = Vec::new();
    for _ in 0..2 {
        let free = Arc::clone(&free);
        handles.push(thread::spawn(move || {
            let mut seats = free.lock().unwrap();
            *seats -= 1;
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    println!("Free seats: {}", *free.lock().unwrap());
}
`;
const LOCK_GOALS = [["lost", "Lose an update: two sales, and the board shows only one."], ["safe", "Switch the lock on, and sell two seats correctly."]] as const;

export function LockLabRsa() {
  const [s, setS] = useState(lockStart);
  const [useLock, setUseLock] = useState(false);
  const [say, setSay] = useState("Two machines each sell one seat. 10 seats are free.");
  const [won, setWon] = useState<Set<string>>(new Set());
  const done = s.pc.A === 2 && s.pc.B === 2;
  const go = (who: Who) => {
    const n = lockStep(s, who, useLock);
    if (!n) { setSay(s.pc[who] >= 2 ? `Machine ${who} is finished.` : `Machine ${who} waits: the other machine holds the lock.`); return; }
    const w = new Set(won);
    const text = s.pc[who] === 0 ? `Machine ${who} reads ${n.reg[who]}.` : `Machine ${who} writes ${n.board}.`;
    if (n.pc.A === 2 && n.pc.B === 2) {
      if (n.board === 9) w.add("lost");
      if (n.board === 8 && useLock) w.add("safe");
    }
    setS(n); setSay(text); setWon(w);
  };
  const reset = () => { setS(lockStart()); setSay("Two machines each sell one seat. 10 seats are free."); };
  return (
    <section className="box turn lab" aria-label="A lost update">
      <div className="head"><span>Two machines, one number</span>{count(won, LOCK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each machine does two steps: <b>read</b> the free seats, then <b>write</b> that number minus one. You decide who takes the next step.</p>
        <label className="row"><input type="checkbox" checked={useLock} onChange={(e) => { setUseLock(e.target.checked); reset(); }} /> Use a Mutex (a machine takes the lock when it reads, and gives it back when it writes)</label>
        <div className="row" role="group" aria-label="Who takes the next step">
          {(["A", "B"] as Who[]).map((who) => <button key={who} type="button" className="btn" disabled={s.pc[who] >= 2} onClick={() => go(who)}>Machine {who}: {s.pc[who] < 2 ? LOCK_STEPS[s.pc[who]] : "finished"}</button>)}
          <button type="button" className="btn" onClick={reset}>Start over</button>
        </div>
        <p>Free seats on the board: <b>{s.board}</b>. Held in A: {s.pc.A > 0 ? s.reg.A : "-"}, in B: {s.pc.B > 0 ? s.reg.B : "-"}. Lock: {useLock ? (s.holder ? `held by ${s.holder}` : "free") : "not used"}.</p>
        <p className="lab-says" aria-live="polite">{say}{done ? (s.board === 8 ? " Both sales are counted: 8 seats are free." : " Two seats were sold, and only one was counted: 9 are shown. One update was lost.") : ""}</p>
        <Goals items={LOCK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Send and Sync: which type may go into a thread? ---------- */
export const SEND_TYPES = [
  { name: "i32", make: "5" }, { name: "String", make: 'String::from("Ash Bay")' }, { name: "Rc<i32>", make: "std::rc::Rc::new(5)" },
  { name: "Arc<i32>", make: "std::sync::Arc::new(5)" }, { name: "Cell<i32>", make: "std::cell::Cell::new(5)" },
  { name: "RefCell<i32>", make: "std::cell::RefCell::new(5)" }, { name: "Mutex<i32>", make: "std::sync::Mutex::new(5)" },
] as const;
export type SendAction = "move" | "share";
export function sendProgram(type: number, action: SendAction) {
  const make = SEND_TYPES[type].make;
  if (action === "move") return `use std::thread;

fn main() {
    let value = ${make};
    thread::spawn(move || {
        let _look = &value;
    })
    .join()
    .unwrap();
    println!("ok");
}
`;
  return `use std::thread;

fn main() {
    let value = ${make};
    thread::scope(|s| {
        s.spawn(|| {
            let _a = &value;
        });
        s.spawn(|| {
            let _b = &value;
        });
    });
    println!("ok");
}
`;
}
/** The start of the first error of the compiler, or null if the program builds. */
export function sendError(type: number, action: SendAction): string | null {
  const name = SEND_TYPES[type].name;
  if (name === "Rc<i32>") return `\`${name}\` cannot be ${action === "move" ? "sent" : "shared"} between threads safely`;
  if (action === "share" && (name === "Cell<i32>" || name === "RefCell<i32>")) return `\`${name}\` cannot be shared between threads safely`;
  return null;
}
export const SEND_WHY: Record<string, string> = {
  "Rc<i32>": "Rc counts its owners with a plain addition. Two threads could damage the count, so Rc is neither Send nor Sync.",
  "Cell<i32>": "Cell changes its value through a shared reference without any protection. One thread may own it (Send), but two threads may not look at it together (not Sync).",
  "RefCell<i32>": "RefCell checks its borrows with a plain counter. It is Send, but not Sync, for the same reason as Cell.",
  "Arc<i32>": "Arc counts its owners with an atomic step, so it is Send and Sync (when what it holds is Send and Sync).",
  "Mutex<i32>": "Mutex lets one thread at a time in, so a shared reference to it is safe: Sync (and Send).",
  "i32": "Plain data: it may go anywhere and be read by everybody.",
  "String": "Plain owned data: Send and Sync.",
};
const SEND_GOALS = [["refused", "Find three combinations that Rust refuses."], ["right", "Predict four combinations correctly at the first try."]] as const;

export function SendLabRsa() {
  const [type, setType] = useState(2);
  const [action, setAction] = useState<SendAction>("move");
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const key = `${type}-${action}`;
  const err = sendError(type, action);
  const tried = key in first;
  const won = new Set<string>();
  if (Object.keys(first).filter((k) => { const [t, a] = k.split("-"); return sendError(Number(t), a as SendAction); }).length >= 3) won.add("refused");
  if (Object.values(first).filter(Boolean).length >= 4) won.add("right");
  return (
    <section className="box turn lab" aria-label="Which type may go into a thread">
      <div className="head"><span>Send and Sync, by trying</span>{count(won, SEND_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a type and what you do with it. Predict whether Rust builds the program.</p>
        <div className="row" role="group" aria-label="Choose the type">{SEND_TYPES.map((t, i) => <button key={t.name} type="button" className="btn" aria-pressed={i === type} onClick={() => setType(i)}><code>{t.name}</code></button>)}</div>
        <div className="row" role="group" aria-label="Choose the action">
          <button type="button" className="btn" aria-pressed={action === "move"} onClick={() => setAction("move")}>move it into one thread</button>
          <button type="button" className="btn" aria-pressed={action === "share"} onClick={() => setAction("share")}>share a borrow between two scoped threads</button>
        </div>
        <CodeView code={sendProgram(type, action)} language="rust" label={`The program with ${SEND_TYPES[type].name}, ${action}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [key]: !err })}>It builds</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [key]: !!err })}>The compiler refuses</button></div>}
        <div aria-live="polite">{tried && <div className={`result${first[key] ? " good" : ""}`}>
          <b>{first[key] ? "You predicted it." : "It is the other way round."}</b>
          <p>{err ? "The compiler refuses. It says:" : "It builds, and the program prints:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{err ? `error: ${err}` : "ok"}</pre>
          <p>{SEND_WHY[SEND_TYPES[type].name]}</p>
        </div>}</div>
        <Goals items={SEND_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Big O: the steps of three growths ---------- */
export const linearWorst = (n: number) => n;
export const binaryWorst = (n: number) => (n < 1 ? 0 : Math.floor(Math.log2(n)) + 1);
export const pairSteps = (n: number) => (n * (n - 1)) / 2;
export const STEP_SIZES = [10, 100, 1000, 10000, 100000] as const;
/** A program that really runs both searches for every present number, and counts the worst case. */
export const stepsProgram = (sizes: readonly number[]) => `fn linear_steps(list: &[u32], target: u32) -> usize {
    let mut steps = 0;
    for item in list {
        steps += 1;
        if *item == target {
            break;
        }
    }
    steps
}

fn binary_steps(list: &[u32], target: u32) -> usize {
    let mut low = 0;
    let mut high = list.len();
    let mut steps = 0;
    while low < high {
        let middle = (low + high) / 2;
        steps += 1;
        if list[middle] == target {
            break;
        } else if list[middle] < target {
            low = middle + 1;
        } else {
            high = middle;
        }
    }
    steps
}

fn main() {
    for n in [${sizes.join(", ")}] {
        let list: Vec<u32> = (1..=n).collect();
        let mut linear = 0;
        let mut binary = 0;
        for target in 1..=n {
            linear = linear.max(linear_steps(&list, target));
            binary = binary.max(binary_steps(&list, target));
        }
        let mut pairs = 0;
        for first in 0..n {
            for _second in (first + 1)..n {
                pairs += 1;
            }
        }
        println!("{} {} {} {}", n, linear, binary, pairs);
    }
}
`;
const STEPS_GOALS = [["double", "Double the list three times, and watch the binary column grow by only 3."], ["million", "Find the size where the pair check passes a million steps."]] as const;

export function StepsLabRsa() {
  const [n, setN] = useState(100);
  const [doubled, setDoubled] = useState(0);
  const won = new Set<string>();
  if (doubled >= 3) won.add("double");
  if (pairSteps(n) > 1_000_000) won.add("million");
  const rows = [["linear search, worst case", linearWorst(n)], ["binary search, worst case", binaryWorst(n)], ["compare every pair", pairSteps(n)]] as const;
  return (
    <section className="box turn lab" aria-label="How the steps grow">
      <div className="head"><span>How many steps for n bookings?</span>{count(won, STEPS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the size of the list, or double it.</p>
        <div className="row" role="group" aria-label="Size of the list">{STEP_SIZES.map((s) => <button key={s} type="button" className="btn" aria-pressed={s === n} onClick={() => { setN(s); setDoubled(0); }}>{s.toLocaleString("en-US")}</button>)}<button type="button" className="btn" onClick={() => { setN(n * 2); setDoubled(doubled + 1); }}>Double it</button></div>
        <p>n = <b>{n.toLocaleString("en-US")}</b> bookings</p>
        <div className="result" aria-live="polite">{rows.map(([name, steps]) => <p key={name}>{name}: <b>{steps.toLocaleString("en-US")}</b> steps</p>)}</div>
        <Goals items={STEPS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Graphs: breadth-first search, step by step ---------- */
export const PORTS = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point", "Birch Cove", "Pike Landing", "Fern Quay"] as const;
export const ROUTES: readonly (readonly [number, number])[] = [[0, 1], [0, 5], [1, 2], [1, 3], [5, 6], [2, 4], [3, 4], [6, 7], [4, 7]];
export type BfsState = { taken: number | null; queue: number[]; legs: (number | null)[]; found: number[] };
/** The search of the lesson: state 0 is the start, and each next state takes one port out of the queue. */
export function bfsStates(): BfsState[] {
  const next: number[][] = PORTS.map(() => []);
  for (const [a, b] of ROUTES) { next[a].push(b); next[b].push(a); }
  const legs: (number | null)[] = PORTS.map(() => null);
  legs[0] = 0;
  const queue = [0];
  const states: BfsState[] = [{ taken: null, queue: [...queue], legs: [...legs], found: [] }];
  while (queue.length) {
    const port = queue.shift()!;
    const found: number[] = [];
    for (const other of next[port]) if (legs[other] === null) { legs[other] = legs[port]! + 1; queue.push(other); found.push(other); }
    states.push({ taken: port, queue: [...queue], legs: [...legs], found });
  }
  return states;
}
export const BFS_PROGRAM = `use std::collections::VecDeque;

fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point", "Birch Cove", "Pike Landing", "Fern Quay"];
    let routes = [(0, 1), (0, 5), (1, 2), (1, 3), (5, 6), (2, 4), (3, 4), (6, 7), (4, 7)];
    let mut next_to: Vec<Vec<usize>> = vec![Vec::new(); ports.len()];
    for (a, b) in routes {
        next_to[a].push(b);
        next_to[b].push(a);
    }
    let mut legs: Vec<Option<usize>> = vec![None; ports.len()];
    let mut queue = VecDeque::new();
    legs[0] = Some(0);
    queue.push_back(0);
    let mut order = Vec::new();
    while let Some(port) = queue.pop_front() {
        order.push(port);
        for &other in &next_to[port] {
            if legs[other].is_none() {
                legs[other] = Some(legs[port].unwrap() + 1);
                queue.push_back(other);
            }
        }
    }
    let legs: Vec<usize> = legs.iter().map(|l| l.unwrap()).collect();
    println!("{:?}", order);
    println!("{:?}", legs);
}
`;
const BFS_GOALS = [["end", "Run the search until the queue is empty."], ["ring", "Find the step where Fern Quay gets its number of legs."]] as const;

export function BfsLabRsa() {
  const states = bfsStates();
  const [at, setAt] = useState(0);
  const s = states[at];
  const won = new Set<string>();
  if (at === states.length - 1) won.add("end");
  if (states.slice(0, at + 1).some((x) => x.found.includes(7))) won.add("ring");
  return (
    <section className="box turn lab" aria-label="A breadth-first search">
      <div className="head"><span>The search, one port at a time</span>{count(won, BFS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Start: North Pier is in the queue with 0 legs. Each step takes the port at the front of the queue.</p>
        <div className="row"><button type="button" className="btn" disabled={at >= states.length - 1} onClick={() => setAt(at + 1)}>Next step</button><button type="button" className="btn" onClick={() => setAt(0)}>Start over</button></div>
        <p className="lab-says" aria-live="polite">{s.taken === null ? "Nothing has been taken yet." : `Took ${PORTS[s.taken]} (${s.legs[s.taken]} legs). ${s.found.length ? "New: " + s.found.map((p) => `${PORTS[p]} (${s.legs[p]} legs)`).join(", ") + "." : "All its neighbours were already reached."}`}</p>
        <p>Queue, front first: <code>{s.queue.length ? s.queue.map((p) => PORTS[p]).join(" | ") : "(empty)"}</code></p>
        <div className="result">{PORTS.map((name, i) => <p key={name}>{name}: <b>{s.legs[i] === null ? "not reached" : `${s.legs[i]} legs`}</b></p>)}</div>
        <Goals items={BFS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The binary heap: Dijkstra, trip by trip ---------- */
export const MINUTE_ROUTES: readonly (readonly [number, number, number])[] = [[0, 1, 40], [0, 5, 20], [1, 2, 30], [1, 3, 50], [5, 6, 95], [2, 4, 45], [3, 4, 25], [6, 7, 80], [4, 7, 60]];
export type Trip = { minutes: number; port: number };
export type DijkstraStep = { pop: Trip; skipped: boolean; heap: Trip[]; best: (number | null)[] };
/** Heap order of `(Reverse(minutes), port)`: the fewest minutes first, and for equal minutes the larger port number. */
const tripOrder = (a: Trip, b: Trip) => a.minutes - b.minutes || b.port - a.port;
export function dijkstraSteps(): DijkstraStep[] {
  const next: [number, number][][] = PORTS.map(() => []);
  for (const [a, b, m] of MINUTE_ROUTES) { next[a].push([b, m]); next[b].push([a, m]); }
  const best: (number | null)[] = PORTS.map(() => null);
  const heap: Trip[] = [{ minutes: 0, port: 0 }];
  const steps: DijkstraStep[] = [];
  while (heap.length) {
    heap.sort(tripOrder);
    const pop = heap.shift()!;
    const skipped = best[pop.port] !== null;
    if (!skipped) {
      best[pop.port] = pop.minutes;
      for (const [other, leg] of next[pop.port]) if (best[other] === null) heap.push({ minutes: pop.minutes + leg, port: other });
    }
    steps.push({ pop, skipped, heap: [...heap].sort(tripOrder), best: [...best] });
  }
  return steps;
}
export const DIJKSTRA_PROGRAM = `use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn main() {
    let routes = [(0, 1, 40), (0, 5, 20), (1, 2, 30), (1, 3, 50), (5, 6, 95), (2, 4, 45), (3, 4, 25), (6, 7, 80), (4, 7, 60)];
    let mut next_to: Vec<Vec<(usize, u32)>> = vec![Vec::new(); 8];
    for (a, b, minutes) in routes {
        next_to[a].push((b, minutes));
        next_to[b].push((a, minutes));
    }
    let mut best: Vec<Option<u32>> = vec![None; 8];
    let mut heap = BinaryHeap::new();
    heap.push((Reverse(0), 0));
    while let Some((Reverse(minutes), port)) = heap.pop() {
        if best[port].is_some() {
            println!("{} {} skipped", minutes, port);
            continue;
        }
        println!("{} {} final", minutes, port);
        best[port] = Some(minutes);
        for &(other, leg) in &next_to[port] {
            if best[other].is_none() {
                heap.push((Reverse(minutes + leg), other));
            }
        }
    }
}
`;
const minutesText = (m: number | null) => (m === null ? "not final" : `${m} minutes`);
const DJ_GOALS = [["end", "Run the search until the heap is empty."], ["skip", "Find the trip that is skipped, because it is old."]] as const;

export function DijkstraLabRsa() {
  const steps = dijkstraSteps();
  const [at, setAt] = useState(0);
  const s = at > 0 ? steps[at - 1] : null;
  const won = new Set<string>();
  if (at === steps.length) won.add("end");
  if (steps.slice(0, at).some((x) => x.skipped)) won.add("skip");
  const name = (t: Trip) => `${t.minutes} min to ${PORTS[t.port]}`;
  return (
    <section className="box turn lab" aria-label="Dijkstra's method">
      <div className="head"><span>The shortest trip first</span>{count(won, DJ_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The heap starts with one trip: 0 minutes to North Pier. Each step takes the shortest trip out of the heap.</p>
        <div className="row"><button type="button" className="btn" disabled={at >= steps.length} onClick={() => setAt(at + 1)}>Next step</button><button type="button" className="btn" onClick={() => setAt(0)}>Start over</button></div>
        <p className="lab-says" aria-live="polite">{s ? (s.skipped ? `Took ${name(s.pop)}. ${PORTS[s.pop.port]} is final already, so this old trip is skipped.` : `Took ${name(s.pop)}. ${PORTS[s.pop.port]} is final: ${s.pop.minutes} minutes.`) : "Nothing has been taken yet."}</p>
        <p>In the heap, shortest first: <code>{(s ? s.heap : [{ minutes: 0, port: 0 }]).map(name).join(" | ") || "(empty)"}</code></p>
        <div className="result">{PORTS.map((p, i) => <p key={p}>{p}: <b>{minutesText(s ? s.best[i] : null)}</b></p>)}</div>
        <Goals items={DJ_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Dynamic programming: a table of the fewest bundles ---------- */
export const BUNDLES = [1, 5, 12] as const;
export const TABLE_TARGETS = [10, 15, 24, 25, 30, 36] as const;
/** The table of the lesson: `best[a]` is the fewest bundles for `a` passengers, `used[a]` the bundle that gave it. */
export function fewestTable(target: number) {
  const best: number[] = [0];
  const used: number[] = [0];
  for (let amount = 1; amount <= target; amount++) {
    best[amount] = Infinity; used[amount] = 0;
    for (const bundle of BUNDLES) if (bundle <= amount && best[amount - bundle] + 1 < best[amount]) { best[amount] = best[amount - bundle] + 1; used[amount] = bundle; }
  }
  return { best, used };
}
export function greedyCount(target: number) {
  let left = target, total = 0;
  for (const bundle of [...BUNDLES].reverse()) { total += Math.floor(left / bundle); left %= bundle; }
  return total;
}
export const tableProgram = (target: number) => `fn main() {
    let bundles = [1, 5, 12];
    let target = ${target};
    let mut best: Vec<u32> = vec![0; target + 1];
    let mut used: Vec<usize> = vec![0; target + 1];
    for amount in 1..=target {
        best[amount] = u32::MAX;
        for &bundle in &bundles {
            if bundle <= amount && best[amount - bundle] + 1 < best[amount] {
                best[amount] = best[amount - bundle] + 1;
                used[amount] = bundle;
            }
        }
    }
    let mut greedy = 0;
    let mut left = target;
    for &bundle in bundles.iter().rev() {
        greedy += left / bundle;
        left %= bundle;
    }
    println!("{:?}", best);
    println!("{:?}", used);
    println!("{}", greedy);
}
`;
const TABLE_GOALS = [["fill", "Fill a whole table, one amount after the other."], ["greedy", "Find an amount where the biggest bundle first is worse than the table."]] as const;

export function TableLabRsa() {
  const [target, setTarget] = useState<number>(15);
  const [filled, setFilled] = useState(0);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [worse, setWorse] = useState(false);
  const { best, used } = fewestTable(target);
  const won = new Set<string>();
  if (done.size >= 1) won.add("fill");
  if (worse) won.add("greedy");
  const step = (k: number) => {
    const to = Math.min(target, filled + k);
    setFilled(to);
    if (to === target) { setDone(new Set(done).add(target)); if (greedyCount(target) > best[target]) setWorse(true); }
  };
  return (
    <section className="box turn lab" aria-label="A table of the fewest bundles">
      <div className="head"><span>The fewest bundles of 1, 5 and 12</span>{count(won, TABLE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the size of the class. The table is filled from 0 passengers upwards.</p>
        <div className="row" role="group" aria-label="Size of the class">{TABLE_TARGETS.map((t) => <button key={t} type="button" className="btn" aria-pressed={t === target} onClick={() => { setTarget(t); setFilled(0); }}>{t}</button>)}</div>
        <div className="row"><button type="button" className="btn" disabled={filled >= target} onClick={() => step(1)}>Next amount</button><button type="button" className="btn" disabled={filled >= target} onClick={() => step(target)}>Fill it all</button></div>
        <div className="result" aria-live="polite">
          <p><code>{Array.from({ length: filled + 1 }, (_, a) => `${a}:${best[a]}`).join("  ")}</code></p>
          <p>{filled === 0 ? "Amount 0 needs 0 bundles." : `Amount ${filled}: ${best[filled]} bundle${best[filled] === 1 ? "" : "s"}, the last one is ${used[filled]}.`}</p>
          {filled === target && <p>Biggest bundle first would use <b>{greedyCount(target)}</b>. The table says <b>{best[target]}</b>.{greedyCount(target) > best[target] ? " The table wins." : " Here both agree."}</p>}
        </div>
        <Goals items={TABLE_GOALS} won={won} />
      </div>
    </section>
  );
}
