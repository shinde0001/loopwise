"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust Advanced module "Software design".
   The programs and their results are exported, so tests/unit/rsadesign.test.ts checks them against the real compiler. */

type Result = { ok: true; out: string } | { ok: false; error: string };

function Screen({ r }: { r: Result }) {
  return r.ok
    ? <pre tabIndex={0} role="region" className="out" aria-label="What the program prints">{r.out}</pre>
    : <pre tabIndex={0} role="region" className="out" aria-label="What Rust says">{`error: ${r.error}`}</pre>;
}

/* ---------- state-machines: events in any order, one state at a time ---------- */
export type Ev = "board" | "depart" | "arrive";
export type St = { kind: "docked"; port: string; boarded: number } | { kind: "sailing"; to: string; boarded: number };
export const START: St = { kind: "docked", port: "North Pier", boarded: 0 };
const EV_CODE: Record<Ev, string> = { board: "Event::Board(10)", depart: 'Event::Depart(String::from("Ash Bay"))', arrive: "Event::Arrive" };

export function stateStep(s: St, e: Ev): { ok: true; next: St } | { ok: false; error: string } {
  if (s.kind === "docked") {
    if (e === "board") return { ok: true, next: { ...s, boarded: s.boarded + 10 } };
    if (e === "depart") return s.boarded === 0 ? { ok: false, error: "nobody on board" } : { ok: true, next: { kind: "sailing", to: "Ash Bay", boarded: s.boarded } };
    return { ok: false, error: "the ferry is not sailing" };
  }
  if (e === "board") return { ok: false, error: "cannot board while sailing" };
  if (e === "depart") return { ok: false, error: "already sailing" };
  return { ok: true, next: { kind: "docked", port: s.to, boarded: 0 } };
}

export const stateText = (s: St) => (s.kind === "docked" ? `docked at ${s.port} with ${s.boarded} on board` : `sailing to ${s.to} with ${s.boarded} on board`);

export function stateRun(events: Ev[]) {
  let s = START;
  let out = "";
  for (const e of events) {
    const r = stateStep(s, e);
    if (r.ok) s = r.next; else out += `Refused: ${r.error}\n`;
    out += `Now ${stateText(s)}\n`;
  }
  return { state: s, out };
}

export function stateProgram(events: Ev[]) {
  return `enum Status {
    Docked { port: String, boarded: u32 },
    Sailing { to: String, boarded: u32 },
}

enum Event {
    Board(u32),
    Depart(String),
    Arrive,
}

fn next(status: &Status, event: Event) -> Result<Status, String> {
    match (status, event) {
        (Status::Docked { port, boarded }, Event::Board(n)) => Ok(Status::Docked { port: port.clone(), boarded: boarded + n }),
        (Status::Docked { boarded, .. }, Event::Depart(to)) => {
            if *boarded == 0 {
                Err(String::from("nobody on board"))
            } else {
                Ok(Status::Sailing { to, boarded: *boarded })
            }
        }
        (Status::Docked { .. }, Event::Arrive) => Err(String::from("the ferry is not sailing")),
        (Status::Sailing { .. }, Event::Board(_)) => Err(String::from("cannot board while sailing")),
        (Status::Sailing { .. }, Event::Depart(_)) => Err(String::from("already sailing")),
        (Status::Sailing { to, .. }, Event::Arrive) => Ok(Status::Docked { port: to.clone(), boarded: 0 }),
    }
}

fn describe(status: &Status) -> String {
    match status {
        Status::Docked { port, boarded } => format!("docked at {} with {} on board", port, boarded),
        Status::Sailing { to, boarded } => format!("sailing to {} with {} on board", to, boarded),
    }
}

fn main() {
    let mut status = Status::Docked { port: String::from("North Pier"), boarded: 0 };
    let events: Vec<Event> = vec![${events.map((e) => EV_CODE[e]).join(", ")}];
    for event in events {
        match next(&status, event) {
            Ok(new_status) => status = new_status,
            Err(message) => println!("Refused: {}", message),
        }
        println!("Now {}", describe(&status));
    }
}
`;
}

const STATE_GOALS = [["refused", "Get one event refused."], ["round", "Sail to Ash Bay and arrive again."], ["both", "Be refused for two different reasons."]] as const;
const EV_LABEL: Record<Ev, string> = { board: "Board(10)", depart: "Depart to Ash Bay", arrive: "Arrive" };

export function StateLabRsa() {
  const [events, setEvents] = useState<Ev[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const run = stateRun(events);
  const press = (e: Ev) => {
    const n = [...events, e];
    setEvents(n);
    const out = stateRun(n).out;
    const w = new Set(won);
    const reasons = new Set(out.split("\n").filter((l) => l.startsWith("Refused")));
    if (reasons.size > 0) w.add("refused");
    if (reasons.size > 1) w.add("both");
    if (/Now docked at Ash Bay/.test(out)) w.add("round");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="A ferry as a state machine">
      <div className="head"><span>One state at a time</span>{count(won, STATE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each button adds one event to the list in <code>main</code>. The ferry starts docked at North Pier with nobody on board.</p>
        <div className="row" role="group" aria-label="Events">
          {(Object.keys(EV_LABEL) as Ev[]).map((e) => <button key={e} type="button" className="btn" onClick={() => press(e)}>{EV_LABEL[e]}</button>)}
          <button type="button" className="btn" onClick={() => setEvents([])}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">{events.length === 0 ? "No events yet." : `The ferry is ${stateText(run.state)}. It is in one state, and the data of the other state does not exist.`}</p>
        <CodeView code={stateProgram(events)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: run.out }} />
        <Goals items={STATE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- builders: which calls are in the chain, and what build says ---------- */
export type CapacityCall = "none" | "80" | "900" | "0";
export type ChainSet = { name: boolean; capacity: CapacityCall; home: boolean };

export function builderProgram(s: ChainSet) {
  const chain = ["FerryBuilder::new()", s.name ? '.name("Heron")' : "", s.capacity !== "none" ? `.capacity(${s.capacity})` : "", s.home ? '.home("Old Mill")' : "", ".build()"].join("");
  return `#![allow(dead_code)]
struct Ferry {
    name: String,
    capacity: u32,
    home: String,
}

struct FerryBuilder {
    name: Option<String>,
    capacity: u32,
    home: String,
}

impl FerryBuilder {
    fn new() -> FerryBuilder {
        FerryBuilder { name: None, capacity: 100, home: String::from("North Pier") }
    }

    fn name(mut self, name: &str) -> FerryBuilder {
        self.name = Some(String::from(name));
        self
    }

    fn capacity(mut self, capacity: u32) -> FerryBuilder {
        self.capacity = capacity;
        self
    }

    fn home(mut self, home: &str) -> FerryBuilder {
        self.home = String::from(home);
        self
    }

    fn build(self) -> Result<Ferry, String> {
        let name = match self.name {
            Some(name) => name,
            None => return Err(String::from("a ferry needs a name")),
        };
        if self.capacity == 0 || self.capacity > 500 {
            return Err(format!("capacity {} is not from 1 to 500", self.capacity));
        }
        Ok(Ferry { name, capacity: self.capacity, home: self.home })
    }
}

fn main() {
    let result = ${chain};
    match result {
        Ok(ferry) => println!("{} holds {}, home port {}", ferry.name, ferry.capacity, ferry.home),
        Err(message) => println!("Refused: {}", message),
    }
}
`;
}

export function builderResult(s: ChainSet): string {
  if (!s.name) return "Refused: a ferry needs a name\n";
  const cap = s.capacity === "none" ? 100 : Number(s.capacity);
  if (cap === 0 || cap > 500) return `Refused: capacity ${cap} is not from 1 to 500\n`;
  return `Heron holds ${cap}, home port ${s.home ? "Old Mill" : "North Pier"}\n`;
}

const CHAIN_GOALS = [["name", "Get the ferry refused because it has no name."], ["cap", "Get a capacity refused."], ["ok", "Build a ferry with a name and the default capacity."]] as const;

export function BuilderLabRsa() {
  const [s, setS] = useState<ChainSet>({ name: true, capacity: "none", home: false });
  const [won, setWon] = useState(new Set<string>());
  const out = builderResult(s);
  const change = (n: ChainSet) => {
    setS(n);
    const o = builderResult(n);
    const w = new Set(won);
    if (!n.name) w.add("name");
    if (n.name && /capacity/.test(o)) w.add("cap");
    if (n.name && n.capacity === "none" && o.startsWith("Heron")) w.add("ok");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Which calls are in the chain">
      <div className="head"><span>One chain, one build</span>{count(won, CHAIN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose which calls stand in the chain. A part that is left out keeps its default.</p>
        <div className="row" role="group" aria-label="Calls in the chain">
          <label className="btn" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}><input type="checkbox" checked={s.name} onChange={(e) => change({ ...s, name: e.target.checked })} />name(&quot;Heron&quot;)</label>
          <label className="btn" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}><input type="checkbox" checked={s.home} onChange={(e) => change({ ...s, home: e.target.checked })} />home(&quot;Old Mill&quot;)</label>
          <label className="btn" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>capacity
            <select value={s.capacity} onChange={(e) => change({ ...s, capacity: e.target.value as CapacityCall })} aria-label="The call to capacity">
              <option value="none">not called</option>
              <option value="80">80</option>
              <option value="900">900</option>
              <option value="0">0</option>
            </select>
          </label>
        </div>
        <CodeView code={builderProgram(s)} language="rust" label="The program" />
        <Screen r={{ ok: true, out }} />
        <p className="lab-says" aria-live="polite">{out.startsWith("Heron") ? "Every part is there or has a default, and every rule holds. `build` gives back a Ferry." : "`build` looks at all the parts at once, whatever the order of the calls was, and says what is wrong."}</p>
        <Goals items={CHAIN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- error-design: what happens to the error of parse ---------- */
export type Style = "none" | "from" | "map" | "box";
export type Text = "120" | "x" | "900";

export function errorProgram(style: Style, text: Text) {
  const display = `impl fmt::Display for FerryError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        match self {
            FerryError::BadNumber(inner) => write!(f, "not a number ({})", inner),
            FerryError::TooBig(n) => write!(f, "capacity {} is too big", n),
        }
    }
}
`;
  const head = `use std::fmt;
use std::num::ParseIntError;
${style === "box" ? "use std::error::Error;\n" : ""}
#[derive(Debug)]
enum FerryError {
    BadNumber(ParseIntError),
    TooBig(u32),
}

${display}${style === "box" ? "\nimpl Error for FerryError {}\n" : ""}${style === "from" ? `
impl From<ParseIntError> for FerryError {
    fn from(inner: ParseIntError) -> FerryError {
        FerryError::BadNumber(inner)
    }
}
` : ""}
`;
  const conv = style === "map" ? "text.parse::<u32>().map_err(FerryError::BadNumber)?" : "text.parse::<u32>()?";
  const ret = style === "box" ? "Box<dyn Error>" : "FerryError";
  const big = style === "box" ? "Err(Box::new(FerryError::TooBig(n)))" : "Err(FerryError::TooBig(n))";
  return `${head}fn capacity(text: &str) -> Result<u32, ${ret}> {
    let n = ${conv};
    if n > 500 {
        return ${big};
    }
    Ok(n)
}

fn main() {
    match capacity("${text}") {
        Ok(n) => println!("capacity {}", n),
        Err(error) => println!("error: {}", error),
    }
}
`;
}

export function errorResult(style: Style, text: Text): Result {
  if (style === "none") return { ok: false, error: "`?` couldn't convert the error to `FerryError`" };
  if (text === "120") return { ok: true, out: "capacity 120\n" };
  if (text === "900") return { ok: true, out: "error: capacity 900 is too big\n" };
  return { ok: true, out: style === "box" ? "error: invalid digit found in string\n" : "error: not a number (invalid digit found in string)\n" };
}

const ERROR_GOALS = [["refused", "Make Rust refuse the question mark."], ["wrapped", "See the reason of parse inside your own error."], ["boxed", "See the error of parse boxed, with no type of your own."]] as const;
const STYLE_LABEL: Record<Style, string> = { none: "nothing: just `?`", from: "impl From for FerryError", map: "map_err before the `?`", box: "return Box<dyn Error>" };

export function ErrorLabRsa() {
  const [style, setStyle] = useState<Style>("none");
  const [text, setText] = useState<Text>("x");
  const [won, setWon] = useState(new Set<string>());
  const r = errorResult(style, text);
  const change = (st: Style, tx: Text) => {
    setStyle(st);
    setText(tx);
    const nr = errorResult(st, tx);
    const w = new Set(won);
    if (!nr.ok) w.add("refused");
    if (nr.ok && tx === "x" && st !== "box") w.add("wrapped");
    if (nr.ok && tx === "x" && st === "box") w.add("boxed");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="The question mark and the error type">
      <div className="head"><span>What happens to the error</span>{count(won, ERROR_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The function reads a capacity with <code>parse</code> and <code>?</code>. Choose how the error of <code>parse</code> reaches the error type, and which text is read.</p>
        <div className="row" role="group" aria-label="How the error is converted">
          {(Object.keys(STYLE_LABEL) as Style[]).map((st) => <button key={st} type="button" className="btn" aria-pressed={style === st} onClick={() => change(st, text)}>{STYLE_LABEL[st]}</button>)}
        </div>
        <div className="row" role="group" aria-label="The text that is read">
          {(["120", "x", "900"] as Text[]).map((tx) => <button key={tx} type="button" className="btn" aria-pressed={text === tx} onClick={() => change(style, tx)}>read &quot;{tx}&quot;</button>)}
        </div>
        <CodeView code={errorProgram(style, text)} language="rust" label="The program" />
        <Screen r={r} />
        <p className="lab-says" aria-live="polite">{style === "none" ? "`?` turns the error of parse into the error type of the function with `From`. There is no `From<ParseIntError>` for FerryError, so Rust refuses." : style === "box" ? "`Box<dyn Error>` takes any error, with no conversion of your own. The program only gets the message, not the kind." : "The error of parse ends up inside FerryError::BadNumber, so the reason is kept."}</p>
        <Goals items={ERROR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- testing-strategies: which tests catch which bug ---------- */
export type Mutant = "right" | "edge" | "senior" | "bag" | "price";
export const MUTANTS: { id: Mutant; label: string }[] = [
  { id: "right", label: "The right function" },
  { id: "edge", label: "Child below 13, not 12" },
  { id: "senior", label: "Senior above 65, not from 65" },
  { id: "bag", label: "The first bag is not free" },
  { id: "price", label: "A bag costs 40, not 50" },
];
export const CASES = [
  { name: "adult, no bags", age: 30, bags: 0, want: 300 },
  { name: "child", age: 11, bags: 0, want: 150 },
  { name: "senior", age: 70, bags: 0, want: 200 },
  { name: "first bag is free", age: 30, bags: 1, want: 300 },
  { name: "two bags", age: 30, bags: 2, want: 350 },
  { name: "the day they turn 12", age: 12, bags: 0, want: 300 },
  { name: "the day they turn 65", age: 65, bags: 0, want: 200 },
] as const;

export function fareOf(m: Mutant, age: number, bags: number) {
  const child = m === "edge" ? age <= 12 : age < 12;
  const senior = m === "senior" ? age > 65 : age >= 65;
  const base = child ? 150 : senior ? 200 : 300;
  const freeBags = m === "bag" ? bags : Math.max(bags - 1, 0);
  return base + (m === "price" ? 40 : 50) * freeBags;
}

export function testProgram(m: Mutant, on: boolean[]) {
  const age = m === "edge" ? "age <= 12" : "age < 12";
  const sen = m === "senior" ? "age > 65" : "age >= 65";
  const bags = m === "bag" ? "bags" : "bags.saturating_sub(1)";
  const price = m === "price" ? "40" : "50";
  const rows = CASES.filter((_, i) => on[i]).map((c) => `        ("${c.name}", ${c.age}, ${c.bags}, ${c.want}),`).join("\n");
  return `fn fare(age: u32, bags: u32) -> u32 {
    let base = if ${age} {
        150
    } else if ${sen} {
        200
    } else {
        300
    };
    base + ${price} * ${bags}
}

fn main() {
    let cases: Vec<(&str, u32, u32, u32)> = vec![
${rows}
    ];
    let mut failed = 0;
    for (name, age, bags, want) in &cases {
        let got = fare(*age, *bags);
        if got == *want {
            println!("ok   {}", name);
        } else {
            println!("FAIL {}: wanted {}, got {}", name, want, got);
            failed += 1;
        }
    }
    println!("{} of {} failed", failed, cases.len());
}
`;
}

export function testOutput(m: Mutant, on: boolean[]) {
  let out = "";
  let failed = 0;
  let total = 0;
  CASES.forEach((c, i) => {
    if (!on[i]) return;
    total++;
    const got = fareOf(m, c.age, c.bags);
    if (got === c.want) out += `ok   ${c.name}\n`;
    else { out += `FAIL ${c.name}: wanted ${c.want}, got ${got}\n`; failed++; }
  });
  return { out: `${out}${failed} of ${total} failed\n`, failed };
}

const TEST_GOALS = [["caught", "Catch a bug with exactly one test."], ["survived", "Make a wrong function pass every test."], ["all", "Catch all four bugs with the full list of tests."]] as const;

export function TestLabRsa() {
  const [m, setM] = useState<Mutant>("edge");
  const [on, setOn] = useState<boolean[]>(CASES.map(() => true));
  const [won, setWon] = useState(new Set<string>());
  const r = testOutput(m, on);
  const update = (nm: Mutant, no: boolean[]) => {
    setM(nm);
    setOn(no);
    const w = new Set(won);
    const res = testOutput(nm, no);
    if (nm !== "right" && res.failed === 1) w.add("caught");
    if (nm !== "right" && no.some(Boolean) && res.failed === 0) w.add("survived");
    if (no.every(Boolean) && (["edge", "senior", "bag", "price"] as Mutant[]).every((x) => testOutput(x, no).failed > 0)) w.add("all");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Which tests catch which bug">
      <div className="head"><span>Do the tests see the bug?</span>{count(won, TEST_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Pick a version of <code>fare</code>, and the tests that run. A test list is only as good as the bugs it catches.</p>
        <div className="row" role="group" aria-label="Version of the function">
          {MUTANTS.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={m === x.id} onClick={() => update(x.id, on)}>{x.label}</button>)}
        </div>
        <div className="row" role="group" aria-label="Tests that run">
          {CASES.map((c, i) => (
            <label key={c.name} className="btn" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <input type="checkbox" checked={on[i]} onChange={(e) => update(m, on.map((v, j) => (j === i ? e.target.checked : v)))} />{c.name}
            </label>
          ))}
        </div>
        <CodeView code={testProgram(m, on)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: r.out }} />
        <p className="lab-says" aria-live="polite">{m === "right" ? "The right function passes every test. That proves nothing about the tests: switch to a wrong version." : r.failed === 0 ? "This wrong version passes every test that is switched on. The tests are not good enough: a bug lives here." : `${r.failed} test${r.failed === 1 ? "" : "s"} caught this bug.`}</p>
        <Goals items={TEST_GOALS} won={won} />
      </div>
    </section>
  );
}
