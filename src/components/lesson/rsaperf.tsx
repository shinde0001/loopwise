"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust Advanced modules "Performance" and "Unsafe Rust".
   The programs and their results are exported, so tests/unit/rsaperf.test.ts checks them against the real compiler. */

type Result = { ok: true; out: string } | { ok: false; error: string };

function Screen({ r }: { r: Result }) {
  return r.ok
    ? <pre className="out" aria-label="What the program prints">{r.out}</pre>
    : <pre className="out" aria-label="What Rust says">{`error: ${r.error}`}</pre>;
}

function Pick<T extends string>({ label, value, options, set }: { label: string; value: T; options: readonly T[]; set: (v: T) => void }) {
  return (
    <div className="row" role="group" aria-label={label}>
      {options.map((o) => <button key={o} type="button" className="btn" aria-pressed={o === value} style={o === value ? { outline: "2px solid var(--ink)" } : undefined} onClick={() => set(o)}>{o}</button>)}
    </div>
  );
}

/* ---------- measuring: count the looks of two searches ---------- */
export type Method = "linear" | "binary";
export type Target = "first" | "middle" | "last" | "missing";
export const SIZES = [10, 1000, 100000] as const;
export const METHODS: readonly Method[] = ["linear", "binary"];
export const TARGETS: readonly Target[] = ["first", "middle", "last", "missing"];

export const wantOf = (n: number, t: Target) => (t === "first" ? 0 : t === "middle" ? Math.floor(n / 2) * 3 : t === "last" ? (n - 1) * 3 : 1);

const LINEAR_FN = `fn search(list: &[u32], want: u32) -> u32 {
    let mut steps = 0;
    for item in list {
        steps += 1;
        if *item == want {
            break;
        }
    }
    steps
}`;
const BINARY_FN = `fn search(list: &[u32], want: u32) -> u32 {
    let mut low = 0;
    let mut high = list.len();
    let mut steps = 0;
    while low < high {
        steps += 1;
        let mid = (low + high) / 2;
        if list[mid] == want {
            break;
        }
        if list[mid] < want {
            low = mid + 1;
        } else {
            high = mid;
        }
    }
    steps
}`;

export function countProgram(n: number, m: Method, t: Target) {
  return `${m === "linear" ? LINEAR_FN : BINARY_FN}

fn main() {
    let mut bookings: Vec<u32> = Vec::new();
    for i in 0..${n} {
        bookings.push(i * 3);
    }
    println!("{} steps", search(&bookings, ${wantOf(n, t)}));
}
`;
}

export function countSteps(n: number, m: Method, t: Target) {
  const want = wantOf(n, t);
  let steps = 0;
  if (m === "linear") {
    for (let i = 0; i < n; i++) { steps++; if (i * 3 === want) break; }
    return steps;
  }
  let low = 0, high = n;
  while (low < high) {
    steps++;
    const mid = Math.floor((low + high) / 2);
    if (mid * 3 === want) break;
    if (mid * 3 < want) low = mid + 1; else high = mid;
  }
  return steps;
}

const COUNT_GOALS = [["big", "Search 100000 bookings with fewer than 20 looks."], ["tie", "Find a case where the linear search needs only one look."]] as const;

export function CountLabRsa() {
  const [n, setN] = useState<number>(1000);
  const [m, setM] = useState<Method>("linear");
  const [t, setT] = useState<Target>("last");
  const [won, setWon] = useState(new Set<string>());
  const steps = countSteps(n, m, t);
  const go = (n2: number, m2: Method, t2: Target) => {
    setN(n2); setM(m2); setT(t2);
    const s = countSteps(n2, m2, t2);
    const w = new Set(won);
    if (n2 === 100000 && s < 20) w.add("big");
    if (m2 === "linear" && s === 1) w.add("tie");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Count the looks of a search">
      <div className="head"><span>Looks, not seconds</span>{count(won, COUNT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The list holds the bookings 0, 3, 6 and so on, in order. Choose how many there are, which search runs, and which booking it looks for.</p>
        <Pick label="Number of bookings" value={String(n)} options={SIZES.map(String)} set={(v) => go(Number(v), m, t)} />
        <Pick label="Kind of search" value={m} options={METHODS} set={(v) => go(n, v, t)} />
        <Pick label="Booking to find" value={t} options={TARGETS} set={(v) => go(n, m, v)} />
        <CodeView code={countProgram(n, m, t)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: `${steps} steps\n` }} />
        <p className="lab-says" aria-live="polite">{m === "linear" ? `The linear search looks at items from the start, so the work grows with the list: ${steps} of ${n}.` : `The binary search halves the part that is left at each look, so even ${n} bookings need only ${steps}.`}</p>
        <Goals items={COUNT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- allocation: a list that grows, and a list that was planned ---------- */
export const PUSHES = [1, 5, 17, 100] as const;
export type Plan = "Vec::new()" | "with_capacity";
export const PLANS: readonly Plan[] = ["Vec::new()", "with_capacity"];

export function growProgram(n: number, plan: Plan) {
  return `fn main() {
    let mut seats: Vec<u32> = ${plan === "Vec::new()" ? "Vec::new()" : `Vec::with_capacity(${n})`};
    let mut room = seats.capacity();
    println!("start: room for {}", room);
    let mut changes = 0;
    for i in 1..=${n} {
        seats.push(i);
        if seats.capacity() != room {
            room = seats.capacity();
            changes += 1;
            println!("after {} pushes: room for {}", i, room);
        }
    }
    println!("changes: {}", changes);
}
`;
}

export function growOutput(n: number, plan: Plan) {
  if (plan === "with_capacity") return `start: room for ${n}\nchanges: 0\n`;
  let out = "start: room for 0\n";
  let room = 0, changes = 0;
  for (let i = 1; i <= n; i++) {
    if (i > room) { room = room === 0 ? 4 : room * 2; changes++; out += `after ${i} pushes: room for ${room}\n`; }
  }
  return `${out}changes: ${changes}\n`;
}

const GROW_GOALS = [["many", "See a list that grows six times for 100 pushes."], ["none", "See a planned list that never grows."]] as const;

export function GrowLabRsa() {
  const [n, setN] = useState<number>(100);
  const [plan, setPlan] = useState<Plan>("Vec::new()");
  const [won, setWon] = useState(new Set<string>());
  const out = growOutput(n, plan);
  const go = (n2: number, p2: Plan) => {
    setN(n2); setPlan(p2);
    const w = new Set(won);
    if (n2 === 100 && p2 === "Vec::new()") w.add("many");
    if (p2 === "with_capacity" && n2 > 4) w.add("none");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="A list that grows">
      <div className="head"><span>Growing or planned</span>{count(won, GROW_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The program pushes the numbers 1 to n and prints each time that the room changes. Each change is one request to the heap.</p>
        <Pick label="Number of pushes" value={String(n)} options={PUSHES.map(String)} set={(v) => go(Number(v), plan)} />
        <Pick label="How the list is made" value={plan} options={PLANS} set={(v) => go(n, v)} />
        <CodeView code={growProgram(n, plan)} language="rust" label="The program" />
        <Screen r={{ ok: true, out }} />
        <p className="lab-says" aria-live="polite">{plan === "Vec::new()" ? "The room starts at 0 and doubles each time it is full (in today's standard library, from 4). Every change moves all items to a new block." : `The room for ${n} was asked for once, before the first push. No push had to ask again.`}</p>
        <Goals items={GROW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- zero-cost: a lazy pipe does the work item by item, and stops early ---------- */
export const FARES = [80, 120, 60, 200, 150, 90, 300, 40, 110, 500] as const;
export type Take = "all" | "take(2)" | "take(5)";
export const TAKES: readonly Take[] = ["all", "take(2)", "take(5)"];
export type Pipe = { filter: boolean; map: boolean; take: Take };

export function pipeProgram(p: Pipe) {
  const n = p.take === "all" ? 0 : Number(p.take.slice(5, -1));
  return `fn main() {
    let fares = [${FARES.join(", ")}];
${p.filter ? "    let mut filter_runs = 0;\n" : ""}${p.map ? "    let mut map_runs = 0;\n" : ""}    let total: u32 = fares
        .iter()
${p.filter ? "        .filter(|&&f| {\n            filter_runs += 1;\n            f > 100\n        })\n" : ""}${p.map ? "        .map(|&f| {\n            map_runs += 1;\n            f / 2\n        })\n" : ""}${n ? `        .take(${n})\n` : ""}        .sum();
    println!("total {}", total);
${p.filter ? "    println!(\"filter ran {} times\", filter_runs);\n" : ""}${p.map ? "    println!(\"map ran {} times\", map_runs);\n" : ""}}
`;
}

export function pipeOutput(p: Pipe) {
  const n = p.take === "all" ? Infinity : Number(p.take.slice(5, -1));
  let total = 0, taken = 0, fr = 0, mr = 0;
  for (const f of FARES) {
    if (taken >= n) break;
    if (p.filter) { fr++; if (!(f > 100)) continue; }
    let v: number = f;
    if (p.map) { mr++; v = Math.floor(f / 2); }
    total += v; taken++;
  }
  return `total ${total}\n${p.filter ? `filter ran ${fr} times\n` : ""}${p.map ? `map ran ${mr} times\n` : ""}`;
}

const PIPE_GOALS = [["early", "Make the filter run fewer than 10 times."], ["fewer", "Make map run fewer times than filter."]] as const;

export function PassLabRsa() {
  const [p, setP] = useState<Pipe>({ filter: true, map: true, take: "all" });
  const [won, setWon] = useState(new Set<string>());
  const go = (q: Pipe) => {
    setP(q);
    const out = pipeOutput(q);
    const f = Number(out.match(/filter ran (\d+)/)?.[1] ?? NaN);
    const m = Number(out.match(/map ran (\d+)/)?.[1] ?? NaN);
    const w = new Set(won);
    if (f < 10) w.add("early");
    if (m < f) w.add("fewer");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="A lazy pipe">
      <div className="head"><span>One item at a time</span>{count(won, PIPE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Ten fares go through the pipe. Each stage counts how often it ran. Add and remove stages, and watch the counts.</p>
        <Pick label="Filter" value={p.filter ? "filter" : "no filter"} options={["filter", "no filter"]} set={(v) => go({ ...p, filter: v === "filter" })} />
        <Pick label="Map" value={p.map ? "map" : "no map"} options={["map", "no map"]} set={(v) => go({ ...p, map: v === "map" })} />
        <Pick label="Take" value={p.take} options={TAKES} set={(v) => go({ ...p, take: v })} />
        <CodeView code={pipeProgram(p)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: pipeOutput(p) }} />
        <p className="lab-says" aria-live="polite">{p.take === "all" ? "Without take, every fare goes through every stage. Still no list is made between the stages." : "take stops the pipe as soon as it has enough items. The fares behind that point are never looked at."}</p>
        <Goals items={PIPE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- choosing collections: how many comparisons does one lookup need ---------- */
export const BOOKINGS = [10, 1000, 100000] as const;
export type Kind = "Vec contains" | "sorted Vec" | "BTreeSet";
export const KINDS: readonly Kind[] = ["Vec contains", "sorted Vec", "BTreeSet"];

/** Measured with the program below (the numbers belong to today's standard library). */
export const LOOKS_TABLE: Record<Kind, Record<number, number>> = {
  "Vec contains": { 10: 10, 1000: 1000, 100000: 100000 },
  "sorted Vec": { 10: 5, 1000: 11, 100000: 18 },
  BTreeSet: { 10: 10, 1000: 22, 100000: 33 },
};

const lookPrelude = (tree: boolean) => `use std::cmp::Ordering;
${tree ? "use std::collections::BTreeSet;\n" : ""}use std::sync::atomic::{AtomicU32, Ordering as Atomic};

static LOOKS: AtomicU32 = AtomicU32::new(0);

#[derive(Clone, Copy)]
struct Booking(u32);

impl PartialEq for Booking {
    fn eq(&self, other: &Booking) -> bool {
        LOOKS.fetch_add(1, Atomic::Relaxed);
        self.0 == other.0
    }
}

impl Eq for Booking {}

impl PartialOrd for Booking {
    fn partial_cmp(&self, other: &Booking) -> Option<Ordering> {
        Some(self.cmp(other))
    }
}

impl Ord for Booking {
    fn cmp(&self, other: &Booking) -> Ordering {
        LOOKS.fetch_add(1, Atomic::Relaxed);
        self.0.cmp(&other.0)
    }
}
`;

export function lookProgram(n: number, k: Kind) {
  const find = k === "Vec contains" ? "list.contains(&want)" : k === "sorted Vec" ? "list.binary_search(&want).is_ok()" : "set.contains(&want)";
  return `${lookPrelude(k === "BTreeSet")}
fn main() {
    let list: Vec<Booking> = (0..${n}).map(Booking).collect();
${k === "BTreeSet" ? "    let set: BTreeSet<Booking> = list.iter().cloned().collect();\n" : ""}    let want = Booking(${n - 1});
    let before = LOOKS.load(Atomic::Relaxed);
    let found = ${find};
    let looks = LOOKS.load(Atomic::Relaxed) - before;
    println!("found {}, {} comparisons", found, looks);
}
`;
}

export const lookOutput = (n: number, k: Kind) => `found true, ${LOOKS_TABLE[k][n]} comparisons\n`;

const LOOK_GOALS = [["tree", "Find the last of 100000 bookings in under 100 comparisons."], ["small", "Find a size where the plain Vec needs only 10 comparisons."]] as const;

export function PickLabRsa() {
  const [n, setN] = useState<number>(1000);
  const [k, setK] = useState<Kind>("Vec contains");
  const [won, setWon] = useState(new Set<string>());
  const go = (n2: number, k2: Kind) => {
    setN(n2); setK(k2);
    const w = new Set(won);
    if (n2 === 100000 && LOOKS_TABLE[k2][n2] < 100) w.add("tree");
    if (LOOKS_TABLE[k2][n2] === 10 && k2 === "Vec contains") w.add("small");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Comparisons in three collections">
      <div className="head"><span>Where is booking number n?</span>{count(won, LOOK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The bookings are the numbers 0 to n. The program looks for the last one, and counts every comparison that the collection makes.</p>
        <Pick label="Number of bookings" value={String(n)} options={BOOKINGS.map(String)} set={(v) => go(Number(v), k)} />
        <Pick label="Collection" value={k} options={KINDS} set={(v) => go(n, v)} />
        <CodeView code={lookProgram(n, k)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: lookOutput(n, k) }} />
        <p className="lab-says" aria-live="polite">{k === "Vec contains" ? "A Vec has no order to use, so it looks at the items one by one." : k === "sorted Vec" ? "A sorted Vec can halve the part that is left at each comparison. You must keep it sorted yourself." : "A BTreeSet is a tree of small sorted blocks. It keeps itself sorted, and a lookup needs few comparisons."}</p>
        <Goals items={LOOK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- unsafe-basics: what unsafe unlocks, and what it does not ---------- */
export type UnsafeOp = "read a raw pointer" | "call an unsafe fn" | "read a static mut" | "make a raw pointer" | "add two numbers" | "borrow twice as mutable";
export const UNSAFE_OPS: readonly UnsafeOp[] = ["read a raw pointer", "call an unsafe fn", "read a static mut", "make a raw pointer", "add two numbers", "borrow twice as mutable"];

const wrap = (code: string, w: boolean) => (w ? `unsafe { ${code} }` : code);

export function unsafeProgram(op: UnsafeOp, wrapped: boolean) {
  switch (op) {
    case "read a raw pointer":
      return `fn main() {
    let seats = 120;
    let pointer = &seats as *const i32;
    let value = ${wrap("*pointer", wrapped)};
    println!("{}", value);
}
`;
    case "call an unsafe fn":
      return `unsafe fn double(x: i32) -> i32 {
    x * 2
}

fn main() {
    let value = ${wrap("double(60)", wrapped)};
    println!("{}", value);
}
`;
    case "read a static mut":
      return `static mut COUNTER: u32 = 120;

fn main() {
    let value = ${wrap("COUNTER", wrapped)};
    println!("{}", value);
}
`;
    case "make a raw pointer":
      return `fn main() {
    let seats = 120;
    let pointer = ${wrap("&seats as *const i32", wrapped)};
    println!("{}", pointer.is_null());
}
`;
    case "add two numbers":
      return `fn main() {
    let seats = 120;
    let value = ${wrap("seats + 1", wrapped)};
    println!("{}", value);
}
`;
    case "borrow twice as mutable":
      return `fn main() {
    let mut ports = vec![String::from("Ash Bay")];
    ${wrapped ? "unsafe {" : "{"}
        let a = &mut ports;
        let b = &mut ports;
        a.push(String::from("Old Mill"));
        b.push(String::from("Reed Point"));
    }
    println!("{}", ports.len());
}
`;
  }
}

export type UnsafeResult = { ok: true; out: string; warning: string | null } | { ok: false; error: string };

const NEEDS = "is unsafe and requires unsafe function or block";
export function unsafeResult(op: UnsafeOp, wrapped: boolean): UnsafeResult {
  const unneeded = "unnecessary `unsafe` block";
  switch (op) {
    case "read a raw pointer": return wrapped ? { ok: true, out: "120\n", warning: null } : { ok: false, error: `dereference of raw pointer ${NEEDS}` };
    case "call an unsafe fn": return wrapped ? { ok: true, out: "120\n", warning: null } : { ok: false, error: `call to unsafe function \`double\` ${NEEDS}` };
    case "read a static mut": return wrapped ? { ok: true, out: "120\n", warning: null } : { ok: false, error: `use of mutable static ${NEEDS}` };
    case "make a raw pointer": return { ok: true, out: "false\n", warning: wrapped ? unneeded : null };
    case "add two numbers": return { ok: true, out: "121\n", warning: wrapped ? unneeded : null };
    case "borrow twice as mutable": return { ok: false, error: "cannot borrow `ports` as mutable more than once at a time" };
  }
}

const UNSAFE_GOALS = [["refused", "Make Rust refuse an operation without `unsafe`."], ["still", "Find the operation that unsafe does not allow."], ["extra", "Find an operation where unsafe is not needed."]] as const;

export function UnsafeLabRsa() {
  const [op, setOp] = useState<UnsafeOp>("read a raw pointer");
  const [wrapped, setWrapped] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const r = unsafeResult(op, wrapped);
  const go = (o: UnsafeOp, w: boolean) => {
    setOp(o); setWrapped(w);
    const x = unsafeResult(o, w);
    const s = new Set(won);
    if (!x.ok && !w && o !== "borrow twice as mutable") s.add("refused");
    if (!x.ok && w && o === "borrow twice as mutable") s.add("still");
    if (x.ok && !w && (o === "make a raw pointer" || o === "add two numbers")) s.add("extra");
    setWon(s);
  };
  return (
    <section className="box turn lab" aria-label="What unsafe unlocks">
      <div className="head"><span>Does it need unsafe?</span>{count(won, UNSAFE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose one operation, and choose whether it stands inside an <code>unsafe</code> block. The messages below come from the real compiler (they are copied here, and a test checks them).</p>
        <Pick label="Operation" value={op} options={UNSAFE_OPS} set={(v) => go(v, wrapped)} />
        <Pick label="Inside unsafe" value={wrapped ? "inside unsafe" : "no unsafe"} options={["no unsafe", "inside unsafe"]} set={(v) => go(op, v === "inside unsafe")} />
        <CodeView code={unsafeProgram(op, wrapped)} language="rust" label="The program" />
        <Screen r={r.ok ? { ok: true, out: r.out } : r} />
        <p className="lab-says" aria-live="polite">{r.ok ? (r.warning ? `It runs, but Rust warns: ${r.warning}. unsafe on something that is already safe is only noise.` : wrapped ? "The block is the signature: you say that you checked what the compiler cannot check." : "This operation is safe on its own.") : op === "borrow twice as mutable" ? "unsafe does not switch the borrow checker off. Two writers at once stay refused, inside the block, too." : "These five things are only allowed in an unsafe block or function. The compiler wants your signature."}</p>
        <Goals items={UNSAFE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- raw-pointers: move a pointer along an array ---------- */
export const SEATS = [10, 20, 30, 40, 50] as const;
export const OFFSETS = [0, 2, 4, 5, 7] as const;
export type PtrOp = "read" | "write 99";
export const PTR_OPS: readonly PtrOp[] = ["read", "write 99"];

export function pointerProgram(k: number, op: PtrOp) {
  return `fn main() {
    let mut seats = [${SEATS.join(", ")}];
    let start = seats.as_mut_ptr();
    unsafe {
        let p = start.add(${k});
${op === "read" ? '        println!("read {}", *p);' : "        *p = 99;"}
    }
    println!("{:?}", seats);
}
`;
}

/** Offsets 0 to 4 are inside the array. 5 is one past the end, and 7 is far outside: those are never run. */
export type PointerResult = { run: true; out: string } | { run: false; why: string };
export function pointerResult(k: number, op: PtrOp): PointerResult {
  if (k === 5) return { run: false, why: op === "read" ? "start.add(5) is allowed: a pointer may point one place after the end, to say where the array ends. But reading or writing there is undefined behaviour: that place is not part of the array." : "start.add(5) is allowed, as an end mark. Writing there is undefined behaviour: that place is not part of the array." };
  if (k > 5) return { run: false, why: "start.add(7) is already undefined behaviour: a pointer may only be moved inside the array, or to the place right after it. Even a pointer that is never read must not go further." };
  const v = [...SEATS] as number[];
  if (op === "read") return { run: true, out: `read ${v[k]}\n[${v.join(", ")}]\n` };
  v[k] = 99;
  return { run: true, out: `[${v.join(", ")}]\n` };
}

const PTR_GOALS = [["write", "Write 99 through a pointer, and see which place changed."], ["edge", "Find the place where the real program is never run."]] as const;

export function PointerLabRsa() {
  const [k, setK] = useState<number>(2);
  const [op, setOp] = useState<PtrOp>("read");
  const [won, setWon] = useState(new Set<string>());
  const r = pointerResult(k, op);
  const go = (k2: number, o2: PtrOp) => {
    setK(k2); setOp(o2);
    const w = new Set(won);
    const x = pointerResult(k2, o2);
    if (x.run && o2 === "write 99") w.add("write");
    if (!x.run) w.add("edge");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="A pointer on an array">
      <div className="head"><span>Move the pointer</span>{count(won, PTR_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">An array of five seats and a pointer to its first place. <code>add(k)</code> moves the pointer by k places (not bytes). Choose k, and read or write there.</p>
        <Pick label="Places to move" value={String(k)} options={OFFSETS.map(String)} set={(v) => go(Number(v), op)} />
        <Pick label="Operation" value={op} options={PTR_OPS} set={(v) => go(k, v)} />
        <CodeView code={pointerProgram(k, op)} language="rust" label="The program" />
        {r.run ? <Screen r={{ ok: true, out: r.out }} /> : <pre className="out" aria-label="Not run">{"Not run: this would be undefined behaviour."}</pre>}
        <p className="lab-says" aria-live="polite">{r.run ? `Place ${k} is inside the array, so the pointer is valid. Seats are numbered from 0.` : r.why}</p>
        <Goals items={PTR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- memory-layout: field order, padding and repr(C) ---------- */
export type LayoutField = "class" | "seat" | "deck" | "open";
export const LAYOUT_FIELDS: Record<LayoutField, { type: string; size: number; align: number }> = {
  class: { type: "u8", size: 1, align: 1 },
  seat: { type: "u32", size: 4, align: 4 },
  deck: { type: "u16", size: 2, align: 2 },
  open: { type: "bool", size: 1, align: 1 },
};
const roundUp = (n: number, to: number) => Math.ceil(n / to) * to;

export function layoutProgram(order: LayoutField[], c: boolean) {
  return `use std::mem::{${c ? "align_of, offset_of, size_of" : "align_of, size_of"}};

#[allow(dead_code)]
${c ? "#[repr(C)]\n" : ""}struct Ticket {
${order.map((f) => `    ${f}: ${LAYOUT_FIELDS[f].type},`).join("\n")}
}

fn main() {
    println!("size {}", size_of::<Ticket>());
    println!("align {}", align_of::<Ticket>());
${c ? order.map((f) => `    println!("${f} at {}", offset_of!(Ticket, ${f}));`).join("\n") + "\n" : ""}}
`;
}

export function layoutOutput(order: LayoutField[], c: boolean) {
  const widest = Math.max(...order.map((f) => LAYOUT_FIELDS[f].align));
  if (!c) {
    const sum = order.reduce((s, f) => s + LAYOUT_FIELDS[f].size, 0);
    return `size ${roundUp(sum, widest)}\nalign ${widest}\n`;
  }
  let off = 0;
  const lines: string[] = [];
  for (const f of order) {
    off = roundUp(off, LAYOUT_FIELDS[f].align);
    lines.push(`${f} at ${off}`);
    off += LAYOUT_FIELDS[f].size;
  }
  return `size ${roundUp(off, widest)}\nalign ${widest}\n${lines.join("\n")}\n`;
}

const LAYOUT_GOALS = [["tight", "Find a repr(C) order with size 8, which wastes no byte."], ["same", "See that a normal struct is 8 bytes in a bad order, too."]] as const;

export function LayoutLabRsa() {
  const [order, setOrder] = useState<LayoutField[]>(["class", "seat", "deck", "open"]);
  const [c, setC] = useState(true);
  const [won, setWon] = useState(new Set<string>());
  const judge = (o: LayoutField[], cc: boolean) => {
    const w = new Set(won);
    const size = Number(layoutOutput(o, cc).match(/size (\d+)/)![1]);
    if (cc && size === 8) w.add("tight");
    if (!cc && size === 8 && o[0] !== "seat") w.add("same");
    setWon(w);
  };
  const up = (i: number) => {
    const n = [...order];
    [n[i - 1], n[i]] = [n[i], n[i - 1]];
    setOrder(n);
    judge(n, c);
  };
  const out = layoutOutput(order, c);
  return (
    <section className="box turn lab" aria-label="Field order and size">
      <div className="head"><span>Order of the fields</span>{count(won, LAYOUT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The fields add up to 8 bytes. Move them around, and switch between a <code>repr(C)</code> struct and a normal one.</p>
        <div className="row" role="group" aria-label="Move a field up">
          {order.map((f, i) => <button key={f} type="button" className="btn" disabled={i === 0} onClick={() => up(i)}>Move {f} up</button>)}
        </div>
        <Pick label="Layout rules" value={c ? "repr(C)" : "normal"} options={["repr(C)", "normal"]} set={(v) => { setC(v === "repr(C)"); judge(order, v === "repr(C)"); }} />
        <CodeView code={layoutProgram(order, c)} language="rust" label="The program" />
        <Screen r={{ ok: true, out }} />
        <p className="lab-says" aria-live="polite">{c ? "repr(C) keeps the fields in the order written. Each field starts at a multiple of its alignment, so gaps (padding) appear, and the size is rounded up to the biggest alignment." : "A normal Rust struct may be reordered by the compiler, so the order that you write does not decide. The layout is not promised, but today it wastes as little as it can."}</p>
        <Goals items={LAYOUT_GOALS} won={won} />
      </div>
    </section>
  );
}
