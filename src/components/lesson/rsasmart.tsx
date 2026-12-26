"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust Advanced modules "Smart pointers" and "Advanced traits".
   The programs and their results are exported, so tests/unit/rsasmart.test.ts checks them against the real compiler. */

export type Result = { ok: true; out: string; fails?: string } | { ok: false; error: string };

function Screen({ r }: { r: Result }) {
  if (!r.ok) return <pre className="out" aria-label="What Rust says">{`error: ${r.error}`}</pre>;
  return <pre className="out" aria-label="What the program prints">{r.out + (r.fails ? `\nThe program panicked: ${r.fails}` : "")}</pre>;
}

function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return <label className="btn" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} />{label}</label>;
}

/* ---------- box: stops added at the front of a chain ---------- */
export const CHAIN_PORTS = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"] as const;

export function chainProgram(names: string[]) {
  const adds = names.map((n) => `    route = add("${n}", route);\n`).join("");
  return `struct Stop {
    name: String,
    next: Option<Box<Stop>>,
}

${names.length ? `fn add(name: &str, next: Option<Box<Stop>>) -> Option<Box<Stop>> {
    Some(Box::new(Stop { name: String::from(name), next }))
}

` : ""}fn main() {
    let ${names.length ? "mut " : ""}route: Option<Box<Stop>> = None;
${adds}    let mut current = &route;
    while let Some(stop) = current {
        println!("{}", stop.name);
        current = &stop.next;
    }
}
`;
}
export const chainOutput = (names: string[]) => [...names].reverse().map((n) => n + "\n").join("");

const CHAIN_GOALS = [["three", "Build a route of three stops."], ["again", "Add the same port twice, and see that the chain simply gets longer."]] as const;

export function BoxChainLabRsa() {
  const [names, setNames] = useState<string[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const add = (n: string) => {
    const next = [...names, n];
    setNames(next);
    const w = new Set(won);
    if (next.length >= 3) w.add("three");
    if (next.filter((x) => x === n).length >= 2) w.add("again");
    setWon(w);
  };
  const front = [...names].reverse();
  return (
    <section className="box turn lab" aria-label="A chain of boxes">
      <div className="head"><span>Stops in a chain</span>{count(won, CHAIN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each button runs <code>route = add(name, route)</code>. The new stop goes in front. It <strong>owns</strong> the old route through its Box.</p>
        <div className="row" role="group" aria-label="Add a stop">
          {CHAIN_PORTS.map((p) => <button key={p} type="button" className="btn" onClick={() => add(p)}>Add {p}</button>)}
          <button type="button" className="btn" onClick={() => setNames([])}>Start again</button>
        </div>
        <ol aria-label="The stops, from the first">
          {front.length ? front.map((n, i) => <li key={i}><strong>{n}</strong> {i < front.length - 1 ? <>owns a Box with the stop <em>{front[i + 1]}</em> inside</> : <>has <code>next: None</code>, the end</>}</li>) : <li>(an empty route is <code>None</code>)</li>}
        </ol>
        <CodeView code={chainProgram(names)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: chainOutput(names) || "(nothing)" }} />
        <p className="lab-says" aria-live="polite">{names.length ? `The route has ${names.length} stop${names.length === 1 ? "" : "s"}. The first stop owns all the others, one inside the next.` : "No stops yet. Add one."}</p>
        <Goals items={CHAIN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- rc: counting the owners ---------- */
export type CountOp = "give" | "close";

export function countProgram(ops: CountOp[]) {
  const lines = ops.map((o) => o === "give"
    ? `    ports.push(Rc::clone(&heron));\n    println!("given to a port: {} owners", Rc::strong_count(&heron));\n`
    : `    ports.pop();\n    println!("a port closed: {} owners", Rc::strong_count(&heron));\n`).join("");
  return `use std::rc::Rc;

fn main() {
    let heron = Rc::new(String::from("Heron"));
${ops.length ? "    let mut ports: Vec<Rc<String>> = Vec::new();\n" : ""}    println!("start: {} owner", Rc::strong_count(&heron));
${lines}    println!("{} is still here", heron);
}
`;
}
export function countOutput(ops: CountOp[]) {
  let n = 1, ports = 0, out = "start: 1 owner\n";
  for (const o of ops) {
    if (o === "give") { n++; ports++; out += `given to a port: ${n} owners\n`; }
    else { if (ports > 0) { n--; ports--; } out += `a port closed: ${n} owners\n`; }
  }
  return out + "Heron is still here\n";
}

const COUNT_GOALS = [["three", "Give the boat to three ports."], ["back", "Close a port, and watch the count go down."], ["one", "Close every port: the boat has one owner again."]] as const;

export function RcCountLabRsa() {
  const [ops, setOps] = useState<CountOp[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const ports = ops.reduce((n, o) => (o === "give" ? n + 1 : Math.max(0, n - 1)), 0);
  const run = (o: CountOp) => {
    const next = [...ops, o];
    setOps(next);
    const p = next.reduce((n, x) => (x === "give" ? n + 1 : Math.max(0, n - 1)), 0);
    const w = new Set(won);
    if (p >= 3) w.add("three");
    if (o === "close" && ports > 0) w.add("back");
    if (o === "close" && p === 0 && ports > 0 && next.includes("give")) w.add("one");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Owners of one boat">
      <div className="head"><span>Many owners, one boat</span>{count(won, COUNT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The boat <code>heron</code> is one value on the heap. Each owner is an <code>Rc</code>. <code>Rc::strong_count</code> counts them.</p>
        <div className="row" role="group" aria-label="Change the owners">
          <button type="button" className="btn" onClick={() => run("give")}>Give it to a port</button>
          <button type="button" className="btn" onClick={() => run("close")} disabled={ports === 0}>A port closes</button>
          <button type="button" className="btn" onClick={() => setOps([])}>Start again</button>
        </div>
        <p>Owners now: <strong>{1 + ports}</strong> (the variable <code>heron</code>{ports ? ` and ${ports} port${ports === 1 ? "" : "s"}` : ""}). The boat is dropped only when this reaches 0.</p>
        <CodeView code={countProgram(ops)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: countOutput(ops) }} />
        <p className="lab-says" aria-live="polite">{ports ? `${1 + ports} owners share one boat. Nothing was copied.` : "Only `heron` owns the boat."}</p>
        <Goals items={COUNT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- refcell: borrowing checked while running ---------- */
export type Hold = "read" | "write";

export function borrowProgram(first: Hold, second: Hold, tryIt: boolean) {
  const f = first === "read"
    ? `    let first = delay.borrow();\n    println!("first reads {}", *first);\n`
    : `    let mut first = delay.borrow_mut();\n    *first += 1;\n    println!("first writes");\n`;
  const call = second === "read" ? "borrow" : "borrow_mut";
  const s = tryIt
    ? `    let attempt = delay.try_${call}();\n    match attempt {\n        Ok(_) => println!("second got in"),\n        Err(_) => println!("second must wait"),\n    }\n`
    : second === "read"
      ? `    let second = delay.borrow();\n    println!("second reads {}", *second);\n`
      : `    let mut second = delay.borrow_mut();\n    *second += 1;\n    println!("second writes");\n`;
  return `use std::cell::RefCell;

fn main() {
    let delay = RefCell::new(5);
${f}${s}}
`;
}
export function borrowResult(first: Hold, second: Hold, tryIt: boolean): Result {
  const a = first === "read" ? "first reads 5\n" : "first writes\n";
  const clash = first === "write" || second === "write";
  if (tryIt) return { ok: true, out: a + (clash ? "second must wait\n" : "second got in\n") };
  if (clash) return { ok: true, out: a, fails: "already borrowed" };
  return { ok: true, out: a + "second reads 5\n" };
}

const BORROW_GOALS = [["panic", "Make the program panic."], ["two", "Let two readers in at the same time."], ["try", "Use try_borrow to refuse politely, without a panic."]] as const;

export function CellBorrowLabRsa() {
  const [first, setFirst] = useState<Hold>("read");
  const [second, setSecond] = useState<Hold>("write");
  const [tryIt, setTry] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const mark = (f: Hold, s: Hold, t: boolean) => {
    const w = new Set(won);
    const r = borrowResult(f, s, t);
    if (r.ok && r.fails) w.add("panic");
    if (f === "read" && s === "read" && !t) w.add("two");
    if (t && (f === "write" || s === "write")) w.add("try");
    setWon(w);
  };
  const pick = (f: Hold, s: Hold, t: boolean) => { setFirst(f); setSecond(s); setTry(t); mark(f, s, t); };
  const r = borrowResult(first, second, tryIt);
  const kinds: Hold[] = ["read", "write"];
  return (
    <section className="box turn lab" aria-label="Two borrows of one RefCell">
      <div className="head"><span>The RefCell checks while running</span>{count(won, BORROW_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The first borrow is kept alive. Then a second one asks. Rust cannot see this when building: the <code>RefCell</code> checks it <strong>while the program runs</strong>.</p>
        <div className="row" role="group" aria-label="The first borrow">
          {kinds.map((k) => <button key={k} type="button" className="btn" aria-pressed={first === k} onClick={() => pick(k, second, tryIt)}>First: {k === "read" ? "borrow()" : "borrow_mut()"}</button>)}
        </div>
        <div className="row" role="group" aria-label="The second borrow">
          {kinds.map((k) => <button key={k} type="button" className="btn" aria-pressed={second === k} onClick={() => pick(first, k, tryIt)}>Second: {k === "read" ? "borrow()" : "borrow_mut()"}</button>)}
          <Toggle label="ask with try_" on={tryIt} set={(v) => pick(first, second, v)} />
        </div>
        <CodeView code={borrowProgram(first, second, tryIt)} language="rust" label="The program" />
        <Screen r={r} />
        <p className="lab-says" aria-live="polite">{r.ok && r.fails ? "The rule is the same as for & and &mut: many readers, or one writer. But it is checked now, and a break stops the program." : r.ok && tryIt && (first === "write" || second === "write") ? "try_ gives back an Err instead of panicking, so the program can choose what to do." : "Two readers at the same time are fine."}</p>
        <Goals items={BORROW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- weak: a cycle of strong links is never freed ---------- */
export function weakProgram(weak: boolean) {
  const home = weak ? "RefCell<Weak<Port>>" : "RefCell<Option<Rc<Port>>>";
  const init = weak ? "RefCell::new(Weak::new())" : "RefCell::new(None)";
  const link = weak ? "Rc::downgrade(&port)" : "Some(Rc::clone(&port))";
  return `use std::cell::RefCell;
use std::rc::${weak ? "{Rc, Weak}" : "Rc"};

struct Port {
    name: String,
    boats: RefCell<Vec<Rc<Boat>>>,
}

struct Boat {
    name: String,
    home: ${home},
}

impl Drop for Port {
    fn drop(&mut self) {
        println!("{} closed", self.name);
    }
}

impl Drop for Boat {
    fn drop(&mut self) {
        println!("{} sold", self.name);
    }
}

fn main() {
    let port = Rc::new(Port { name: String::from("Ash Bay"), boats: RefCell::new(Vec::new()) });
    let boat = Rc::new(Boat { name: String::from("Heron"), home: ${init} });
    port.boats.borrow_mut().push(Rc::clone(&boat));
    *boat.home.borrow_mut() = ${link};
    println!("port: {} strong, {} weak", Rc::strong_count(&port), Rc::weak_count(&port));
    println!("boat: {} strong, {} weak", Rc::strong_count(&boat), Rc::weak_count(&boat));
}
`;
}
export const weakOutput = (weak: boolean) => weak
  ? "port: 1 strong, 1 weak\nboat: 2 strong, 0 weak\nAsh Bay closed\nHeron sold\n"
  : "port: 2 strong, 0 weak\nboat: 2 strong, 0 weak\n";

const WEAK_GOALS = [["leak", "Run the program with a strong link back, and see that nothing is cleaned up."], ["free", "Run it with a weak link back, and see both lines of clean-up."]] as const;

export function WeakLinkLabRsa() {
  const [weak, setWeak] = useState<boolean | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const choose = (w: boolean) => { setWeak(w); const s = new Set(won); s.add(w ? "free" : "leak"); setWon(s); };
  const shown = weak ?? false;
  return (
    <section className="box turn lab" aria-label="A strong and a weak link back">
      <div className="head"><span>The link from the boat back to its port</span>{count(won, WEAK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A port owns its boats. A boat wants to know its home port. Which kind of link goes back?</p>
        <div className="row" role="group" aria-label="The kind of link">
          <button type="button" className="btn" aria-pressed={weak === false} onClick={() => choose(false)}>A strong link: Rc</button>
          <button type="button" className="btn" aria-pressed={weak === true} onClick={() => choose(true)}>A weak link: Weak</button>
        </div>
        {weak === null ? <p className="lab-says" aria-live="polite">Choose a link to run the program.</p> : <>
          <CodeView code={weakProgram(shown)} language="rust" label="The program" />
          <Screen r={{ ok: true, out: weakOutput(shown) }} />
          <p className="lab-says" aria-live="polite">{shown ? "At the end of main the last strong owner of the port goes. The port closes, and its boat loses its last owner too." : "The port and the boat each own the other. When main ends, each still has one owner, so neither is ever dropped. The memory is lost until the program ends."}</p>
        </>}
        <Goals items={WEAK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- drop: values end in reverse order ---------- */
export const DROP_NAMES = ["Ash Bay", "Old Mill", "Reed Point"] as const;

export function dropProgram(early: number[]) {
  const early_ = early.map((i) => `    drop(_p${i});\n`).join("");
  return `struct Port(&'static str);

impl Drop for Port {
    fn drop(&mut self) {
        println!("{} closed", self.0);
    }
}

fn main() {
${DROP_NAMES.map((n, i) => `    let _p${i} = Port("${n}");\n`).join("")}${early_}    println!("end of main");
}
`;
}
export function dropOutput(early: number[]) {
  const rest = [2, 1, 0].filter((i) => !early.includes(i));
  return [...early.map((i) => `${DROP_NAMES[i]} closed`), "end of main", ...rest.map((i) => `${DROP_NAMES[i]} closed`)].join("\n") + "\n";
}

const DROP_GOALS = [["reverse", "Close nobody early, and see the reverse order."], ["early", "Close the first port early with drop."], ["all", "Close all three early, so that main ends in silence."]] as const;

export function DropOrderLabRsa() {
  const [early, setEarly] = useState<number[]>([]);
  const [won, setWon] = useState(new Set<string>(["reverse"]));
  const close = (i: number) => {
    const next = [...early, i];
    setEarly(next);
    const w = new Set(won);
    if (i === 0) w.add("early");
    if (next.length === 3) w.add("all");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="The order in which values are dropped">
      <div className="head"><span>Who is dropped first</span>{count(won, DROP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Three ports are made in order. Each one says so when it is dropped. Close some of them early with <code>drop(...)</code>, then read the order.</p>
        <div className="row" role="group" aria-label="Close a port early">
          {DROP_NAMES.map((n, i) => <button key={n} type="button" className="btn" disabled={early.includes(i)} onClick={() => close(i)}>drop({`_p${i}`}) for {n}</button>)}
          <button type="button" className="btn" onClick={() => setEarly([])}>Start again</button>
        </div>
        <CodeView code={dropProgram(early)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: dropOutput(early) }} />
        <p className="lab-says" aria-live="polite">{early.length ? "A value you drop yourself is closed at once. The others wait for the end of main, newest first." : "At the end of main, the values are dropped in the reverse order: the one made last is dropped first."}</p>
        <Goals items={DROP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- operator-overloading: which impls exist ---------- */
export type OpSet = { add: boolean; sub: boolean; mul: boolean; eq: boolean; ord: boolean };
export type OpExpr = "a + b" | "a - b" | "a * 2" | "a == b" | "a < b";
export const OP_EXPRS: OpExpr[] = ["a + b", "a - b", "a * 2", "a == b", "a < b"];

export function opProgram(s: OpSet, e: OpExpr) {
  const derive = [s.eq ? "PartialEq" : "", s.ord ? "PartialOrd" : ""].filter(Boolean);
  const d = derive.length ? `#[derive(${derive.join(", ")})]\n` : "";
  const parts = [
    s.add ? `impl Add for Cents {\n    type Output = Cents;\n    fn add(self, other: Cents) -> Cents {\n        Cents(self.0 + other.0)\n    }\n}\n\n` : "",
    s.sub ? `impl Sub for Cents {\n    type Output = Cents;\n    fn sub(self, other: Cents) -> Cents {\n        Cents(self.0 - other.0)\n    }\n}\n\n` : "",
    s.mul ? `impl Mul<u32> for Cents {\n    type Output = Cents;\n    fn mul(self, times: u32) -> Cents {\n        Cents(self.0 * times)\n    }\n}\n\n` : "",
  ].join("");
  const ops = ["Add", "Sub", "Mul"].filter((_, i) => [s.add, s.sub, s.mul][i]);
  const use_ = ops.length ? `use std::ops::${ops.length === 1 ? ops[0] : `{${ops.join(", ")}}`};\n\n` : "";
  const show = e === "a == b" || e === "a < b" ? `println!("{}", ${e});` : `println!("{}", (${e}).0);`;
  return `${use_}${d}struct Cents(u32);

${parts}fn main() {
    let a = Cents(300);
    let b = Cents(250);
    ${show}
}
`;
}
export function opResult(s: OpSet, e: OpExpr): Result {
  const bad = (m: string): Result => ({ ok: false, error: m });
  if (e === "a + b") return s.add ? { ok: true, out: "550\n" } : bad("cannot add `Cents` to `Cents`");
  if (e === "a - b") return s.sub ? { ok: true, out: "50\n" } : bad("cannot subtract `Cents` from `Cents`");
  if (e === "a * 2") return s.mul ? { ok: true, out: "600\n" } : bad("cannot multiply `Cents` by `{integer}`");
  if (e === "a == b") return s.eq ? { ok: true, out: "false\n" } : bad("binary operation `==` cannot be applied to type `Cents`");
  if (!s.eq && s.ord) return bad("can't compare `Cents` with `Cents`");
  return s.ord ? { ok: true, out: "false\n" } : bad("binary operation `<` cannot be applied to type `Cents`");
}

const OP_GOALS = [["refuse", "See Rust refuse an operator that has no impl."], ["work", "Add the impl, and see the same line work."], ["pair", "Ask for `<` with PartialOrd but without PartialEq."]] as const;

export function OperatorLabRsa() {
  const [s, setS] = useState<OpSet>({ add: false, sub: false, mul: false, eq: false, ord: false });
  const [e, setE] = useState<OpExpr>("a + b");
  const [won, setWon] = useState(new Set<string>());
  const update = (ns: OpSet, ne: OpExpr) => {
    setS(ns); setE(ne);
    const r = opResult(ns, ne);
    const w = new Set(won);
    if (!r.ok) w.add("refuse"); else if (won.has("refuse")) w.add("work");
    if (ne === "a < b" && ns.ord && !ns.eq) w.add("pair");
    setWon(w);
  };
  const r = opResult(s, e);
  const flags: [keyof OpSet, string][] = [["add", "impl Add"], ["sub", "impl Sub"], ["mul", "impl Mul<u32>"], ["eq", "derive PartialEq"], ["ord", "derive PartialOrd"]];
  return (
    <section className="box turn lab" aria-label="Which operators a type has">
      <div className="head"><span>An operator is a trait</span>{count(won, OP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what <code>Cents</code> can do, and which expression <code>main</code> uses. The compiler answers.</p>
        <div className="row" role="group" aria-label="What Cents implements">
          {flags.map(([k, label]) => <Toggle key={k} label={label} on={s[k]} set={(v) => update({ ...s, [k]: v }, e)} />)}
        </div>
        <div className="row" role="group" aria-label="The expression">
          {OP_EXPRS.map((x) => <button key={x} type="button" className="btn" aria-pressed={e === x} onClick={() => update(s, x)}>{x}</button>)}
        </div>
        <CodeView code={opProgram(s, e)} language="rust" label="The program" />
        <Screen r={r} />
        <p className="lab-says" aria-live="polite">{r.ok ? "The operator calls a method of the trait, and the method gives the result." : "No impl, no operator. Rust does not guess what + or < should mean for your type."}</p>
        <Goals items={OP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- conversions: try_from checks, as does not ---------- */
export const CONV_VALUES = [40, 255, 256, -3] as const;

export function convProgram(v: number) {
  return `fn main() {
    let fare: i32 = ${v};
    println!("{:?}", u8::try_from(fare));
    println!("{:?}", u16::try_from(fare));
    println!("{}", fare as u8);
    println!("{}", i64::from(fare));
}
`;
}
export function convOutput(v: number) {
  const t = (max: number) => (v >= 0 && v <= max ? `Ok(${v})` : `Err(TryFromIntError(${v < 0 ? "NegOverflow" : "PosOverflow"}))`);
  return `${t(255)}\n${t(65535)}\n${((v % 256) + 256) % 256}\n${v}\n`;
}

const CONV_GOALS = [["fits", "Convert a number that fits."], ["big", "Convert 256 into a u8, and see the Err."], ["wrap", "Compare `as` with try_from for the same number."]] as const;

export function ConvertLabRsa() {
  const [v, setV] = useState<number | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const pick = (n: number) => {
    setV(n);
    const w = new Set(won);
    if (n >= 0 && n <= 255) w.add("fits");
    if (n === 256) w.add("big");
    if (n < 0 || n > 255) w.add("wrap");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Safe and unsafe conversions">
      <div className="head"><span>try_from or as</span>{count(won, CONV_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A fare is an <code>i32</code>. Choose its value, and see what four conversions do with it.</p>
        <div className="row" role="group" aria-label="The fare">
          {CONV_VALUES.map((n) => <button key={n} type="button" className="btn" aria-pressed={v === n} onClick={() => pick(n)}>fare = {n}</button>)}
        </div>
        {v === null ? <p className="lab-says" aria-live="polite">Choose a fare.</p> : <>
          <CodeView code={convProgram(v)} language="rust" label="The program" />
          <Screen r={{ ok: true, out: convOutput(v) }} />
          <p className="lab-says" aria-live="polite">{v >= 0 && v <= 255 ? "The number fits in a u8, so every line agrees." : "try_from says Err when the number does not fit. `as` gives a different number without a word. `i64::from` always works, because every i32 fits in an i64."}</p>
        </>}
        <Goals items={CONV_GOALS} won={won} />
      </div>
    </section>
  );
}
