"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust Intermediate modules "Traits and generics" and "Collections in depth".
   The programs and their results are exported, so tests/unit/rsitraits.test.ts checks them against the real compiler. */

type Result = { ok: true; out: string } | { ok: false; error: string };

function Check({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return <label className="btn" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}><input type="checkbox" checked={on} onChange={(e) => set(e.target.checked)} />{label}</label>;
}

function Screen({ r }: { r: Result }) {
  return r.ok
    ? <pre className="out" aria-label="What the program prints">{r.out}</pre>
    : <pre className="out" aria-label="What Rust says">{`error: ${r.error}`}</pre>;
}

/* ---------- traits: which impls exist, and which headline runs ---------- */
export type ImplSet = { delay: boolean; weather: boolean; own: boolean };

export function implProgram(s: ImplSet) {
  return `trait Report {
    fn summary(&self) -> String;

    fn headline(&self) -> String {
        format!("== {} ==", self.summary())
    }
}

struct Delay {
    ferry: String,
    minutes: u32,
}

struct Weather {
    wind: u32,
}
${s.delay ? `
impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} is {} minutes late", self.ferry, self.minutes)
    }
}
` : ""}${s.weather ? `
impl Report for Weather {
    fn summary(&self) -> String {
        format!("Wind {} km/h", self.wind)
    }
${s.own ? `
    fn headline(&self) -> String {
        format!("WEATHER: {}", self.summary())
    }
` : ""}}
` : ""}
fn print_board(item: &impl Report) {
    println!("{}", item.headline());
}

fn main() {
    let late = Delay { ferry: String::from("Heron"), minutes: 15 };
    let today = Weather { wind: 22 };
    print_board(&late);
    print_board(&today);
}
`;
}

export function implResult(s: ImplSet): Result {
  if (!s.delay) return { ok: false, error: "the trait bound `Delay: Report` is not satisfied" };
  if (!s.weather) return { ok: false, error: "the trait bound `Weather: Report` is not satisfied" };
  return { ok: true, out: `== Heron is 15 minutes late ==\n${s.own ? "WEATHER: Wind 22 km/h" : "== Wind 22 km/h =="}\n` };
}

function implSay(s: ImplSet) {
  if (!s.delay && !s.weather) return "Neither type keeps the promise. Rust stops at the first call that needs it, print_board(&late).";
  if (!s.delay) return "print_board asks for a Report, and Delay has no impl. Rust refuses before anything runs, and names the type that is missing.";
  if (!s.weather) return "Delay is fine, but Weather has no impl Report. One missing impl, and the whole program is refused.";
  return s.own ? "Weather overrides headline. Delay keeps the default from the trait. Both headlines call the summary of their own type." : "Both types keep the default headline from the trait. Each one fills it with its own summary.";
}

const IMPL_GOALS = [["refused", "Make Rust refuse the program."], ["both", "Get one default headline and one of its own."]] as const;

export function ImplLabRsi() {
  const [s, setS] = useState<ImplSet>({ delay: true, weather: false, own: false });
  const [won, setWon] = useState(new Set<string>());
  const r = implResult(s);
  const change = (n: ImplSet) => {
    setS(n);
    const w = new Set(won);
    const nr = implResult(n);
    if (!nr.ok) w.add("refused");
    if (nr.ok && n.own) w.add("both");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Which impls exist">
      <div className="head"><span>Keeping the promise</span>{count(won, IMPL_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each switch adds or removes a block of the program. The board calls <code>print_board</code> for a Delay and for a Weather.</p>
        <div className="row" role="group" aria-label="Blocks of the program">
          <Check label="impl Report for Delay" on={s.delay} set={(v) => change({ ...s, delay: v })} />
          <Check label="impl Report for Weather" on={s.weather} set={(v) => change({ ...s, weather: v })} />
          <Check label="Weather writes its own headline" on={s.own} set={(v) => change({ ...s, own: v })} />
        </div>
        <CodeView code={implProgram(s)} language="rust" label="The program" />
        <Screen r={r} />
        <p className="lab-says" aria-live="polite">{s.own && !s.weather ? "The own headline lives inside impl Report for Weather. Without that impl, it is not in the program at all. " : ""}{implSay(s)}</p>
        <Goals items={IMPL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- standard-traits: the order of the fields is the order of the sort ---------- */
export type TripField = "port" | "hour" | "ferry";
export const TRIPS = [
  { port: "Ash Bay", hour: 14, ferry: "Swan" },
  { port: "Old Mill", hour: 9, ferry: "Heron" },
  { port: "Ash Bay", hour: 9, ferry: "Wren" },
  { port: "Old Mill", hour: 14, ferry: "Egret" },
] as const;
const FIELD_TYPE: Record<TripField, string> = { port: "String", hour: "u32", ferry: "String" };
const lit = (f: TripField, v: string | number) => (f === "hour" ? String(v) : `String::from("${v}")`);

export function orderProgram(fields: TripField[]) {
  return `#[derive(PartialEq, Eq, PartialOrd, Ord)]
struct Trip {
${fields.map((f) => `    ${f}: ${FIELD_TYPE[f]},`).join("\n")}
}

fn main() {
    let mut trips = vec![
${TRIPS.map((t) => `        Trip { ${fields.map((f) => `${f}: ${lit(f, t[f])}`).join(", ")} },`).join("\n")}
    ];
    trips.sort();
    for t in &trips {
        println!("{} {} {}", t.port, t.hour, t.ferry);
    }
}
`;
}

const byte = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
export function orderOutput(fields: TripField[]) {
  const sorted = [...TRIPS].sort((a, b) => {
    for (const f of fields) {
      const c = f === "hour" ? a.hour - b.hour : byte(a[f], b[f]);
      if (c) return c;
    }
    return 0;
  });
  return sorted.map((t) => `${t.port} ${t.hour} ${t.ferry}\n`).join("");
}

const ORDER_GOALS = [["hour", "Sort the trips by hour first."], ["ferry", "Sort the trips by ferry first."]] as const;

export function OrderLabRsi() {
  const [fields, setFields] = useState<TripField[]>(["port", "hour", "ferry"]);
  const [won, setWon] = useState(new Set<string>());
  const [say, setSay] = useState("The fields stand as port, hour, ferry. So the port decides first.");
  const up = (i: number) => {
    const n = [...fields];
    [n[i - 1], n[i]] = [n[i], n[i - 1]];
    setFields(n);
    if (n[0] !== "port") setWon(new Set([...won, n[0]]));
    setSay(`Now ${n[0]} decides first. Only when two trips have the same ${n[0]}, ${n[1]} decides, and then ${n[2]}.`);
  };
  return (
    <section className="box turn lab" aria-label="Field order and sort">
      <div className="head"><span>The order of the fields</span>{count(won, ORDER_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The struct derives <code>Ord</code>. Move a field up, and the same four trips sort in a new order.</p>
        <div className="row" role="group" aria-label="Move a field up">
          {fields.map((f, i) => <button key={f} type="button" className="btn" disabled={i === 0} onClick={() => up(i)}>Move {f} up</button>)}
        </div>
        <CodeView code={orderProgram(fields)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: orderOutput(fields) }} />
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={ORDER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- generics: one copy for each type that is used ---------- */
export type MonoCall = "fares" | "ports" | "delays";
export const MONO: Record<MonoCall, { make: string; type: string; out: string }> = {
  fares: { make: "let fares: Vec<u32> = vec![450, 600, 700];", type: "u32", out: "Some(700)" },
  ports: { make: "let ports: Vec<String> = vec![String::from(\"Ash Bay\"), String::from(\"Old Mill\")];", type: "String", out: "Some(\"Old Mill\")" },
  delays: { make: "let delays: Vec<Delay> = vec![Delay { ferry: String::from(\"Heron\"), minutes: 15 }];", type: "Delay", out: "Some(Delay { ferry: \"Heron\", minutes: 15 })" },
};
const MONO_ORDER: MonoCall[] = ["fares", "ports", "delays"];

export function monoProgram(calls: MonoCall[]) {
  const used = MONO_ORDER.filter((c) => calls.includes(c));
  return `${used.includes("delays") ? `#[derive(Debug)]
struct Delay {
    ferry: String,
    minutes: u32,
}

` : ""}fn newest<T>(log: &Vec<T>) -> Option<&T> {
    if log.is_empty() {
        None
    } else {
        Some(&log[log.len() - 1])
    }
}

fn main() {
${used.map((c) => `    ${MONO[c].make}\n`).join("")}${calls.map((c) => `    println!("{:?}", newest(&${c}));\n`).join("")}}
`;
}
export const monoOutput = (calls: MonoCall[]) => calls.map((c) => MONO[c].out + "\n").join("");
export const monoCopies = (calls: MonoCall[]) => MONO_ORDER.filter((c) => calls.includes(c)).map((c) => MONO[c].type);

const MONO_GOALS = [["three", "Make the compiler build three copies."], ["share", "Call newest twice with the same type."]] as const;

export function MonoLabRsi() {
  const [calls, setCalls] = useState<MonoCall[]>(["fares"]);
  const [won, setWon] = useState(new Set<string>());
  const copies = monoCopies(calls);
  const add = (c: MonoCall) => {
    const n = [...calls, c];
    setCalls(n);
    const w = new Set(won);
    if (monoCopies(n).length === 3) w.add("three");
    if (n.length > monoCopies(n).length) w.add("share");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Copies of a generic function">
      <div className="head"><span>What the compiler builds</span>{count(won, MONO_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each button adds a call of <code>newest</code> to main. Watch which copies of the function the compiler writes.</p>
        <div className="row" role="group" aria-label="Add a call">
          {MONO_ORDER.map((c) => <button key={c} type="button" className="btn" onClick={() => add(c)}>Call with {c} (Vec&lt;{MONO[c].type}&gt;)</button>)}
          <button type="button" className="btn" onClick={() => setCalls([])}>Remove all calls</button>
        </div>
        <CodeView code={monoProgram(calls)} language="rust" label="The program you write" />
        <p className="lab-says" aria-live="polite">{copies.length === 0
          ? "No call, no copy. The compiler builds nothing for newest, and warns that it is never used."
          : `The compiler builds ${copies.length} ${copies.length === 1 ? "copy" : "copies"}: ${copies.map((t) => `newest::<${t}>`).join(", ")}. ${calls.length > copies.length ? "Calls with the same type share one copy." : "One for each type that is used."}`}</p>
        <Screen r={{ ok: true, out: monoOutput(calls) || "(nothing)" }} />
        <Goals items={MONO_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- trait-bounds: the body and the call are both checked against the bound ---------- */
export type BoundSet = { ord: boolean; display: boolean; debug: boolean; weather: boolean };

export function boundProgram(s: BoundSet) {
  const bounds = [s.ord && "PartialOrd", s.display && "Display", s.debug && "Debug"].filter(Boolean) as string[];
  const uses = [s.display && "Display", s.debug && "Debug"].filter(Boolean) as string[];
  const use = uses.length === 2 ? "use std::fmt::{Debug, Display};\n\n" : uses.length ? `use std::fmt::${uses[0]};\n\n` : "";
  return `${use}${s.weather ? "struct Weather {\n    wind: u32,\n}\n\n" : ""}fn report<T${bounds.length ? `: ${bounds.join(" + ")}` : ""}>(items: &Vec<T>) {
    let mut best = &items[0];
    for item in items {
        if item > best {
            best = item;
        }
    }
    println!("Largest: {}", best);
}

fn main() {
    report(&vec![40, 95, 12]);
${s.weather ? "    report(&vec![Weather { wind: 22 }]);\n" : ""}}
`;
}

export function boundResult(s: BoundSet): Result & { where: "body" | "call" | "none" } {
  if (!s.ord) return { ok: false, where: "body", error: "binary operation `>` cannot be applied to type `&T`" };
  if (!s.display) return { ok: false, where: "body", error: "`T` doesn't implement `std::fmt::Display`" };
  if (s.weather) return { ok: false, where: "call", error: "can't compare `Weather` with `Weather`" };
  return { ok: true, where: "none", out: "Largest: 95\n" };
}

function boundSay(s: BoundSet) {
  const r = boundResult(s);
  if (r.where === "body") return `The body uses something that the bound does not promise. Rust points into report, before it even looks at the calls.${s.debug ? " Debug does not help: {} asks for Display." : ""}`;
  if (r.where === "call") return "The body is fine now. But the second call passes a Weather, which keeps neither promise. Rust points at the call, not at report.";
  return `report may compare and print, and i32 keeps both promises.${s.debug ? " Debug is promised too, but nothing uses it: an extra bound only shuts out types." : ""}`;
}

const BOUND_GOALS = [["builds", "Make the program build."], ["call", "Get an error at the call, not in the body."]] as const;

export function BoundLabRsi() {
  const [s, setS] = useState<BoundSet>({ ord: false, display: false, debug: false, weather: false });
  const [won, setWon] = useState(new Set<string>());
  const r = boundResult(s);
  const change = (n: BoundSet) => {
    setS(n);
    const nr = boundResult(n);
    const w = new Set(won);
    if (nr.ok) w.add("builds");
    if (nr.where === "call") w.add("call");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Trait bounds">
      <div className="head"><span>What the bound promises</span>{count(won, BOUND_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The body of <code>report</code> compares with <code>&gt;</code> and prints with <code>{"{}"}</code>. Choose the bounds of T, and whether main also passes a list of Weather.</p>
        <div className="row" role="group" aria-label="Bounds and calls">
          <Check label="T: PartialOrd" on={s.ord} set={(v) => change({ ...s, ord: v })} />
          <Check label="T: Display" on={s.display} set={(v) => change({ ...s, display: v })} />
          <Check label="T: Debug" on={s.debug} set={(v) => change({ ...s, debug: v })} />
          <Check label="Also call with Vec<Weather>" on={s.weather} set={(v) => change({ ...s, weather: v })} />
        </div>
        <CodeView code={boundProgram(s)} language="rust" label="The program" />
        <Screen r={r} />
        <p className="lab-says" aria-live="polite">{boundSay(s)}</p>
        <Goals items={BOUND_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- trait-objects: boxes of different types in one list ---------- */
export type Kind = "Delay" | "Weather" | "Closed";
const KIND_DEF: Record<Kind, string> = {
  Delay: `struct Delay {
    minutes: u32,
}

impl Report for Delay {
    fn summary(&self) -> String {
        format!("{} minutes late", self.minutes)
    }
}
`,
  Weather: `struct Weather {
    wind: u32,
}

impl Report for Weather {
    fn summary(&self) -> String {
        format!("Wind {} km/h", self.wind)
    }
}
`,
  Closed: `struct Closed {
    port: String,
}

impl Report for Closed {
    fn summary(&self) -> String {
        format!("{} is closed", self.port)
    }
}
`,
};
const KIND_VALUES: Record<Kind, readonly (string | number)[]> = { Delay: [15, 5, 40], Weather: [22, 8], Closed: ["Old Mill", "Ash Bay"] };
const KINDS: Kind[] = ["Delay", "Weather", "Closed"];

/** The value of the n-th box: each kind cycles through its own values. */
export function boardItems(pushes: Kind[]) {
  const seen: Record<Kind, number> = { Delay: 0, Weather: 0, Closed: 0 };
  return pushes.map((k) => {
    const v = KIND_VALUES[k][seen[k]++ % KIND_VALUES[k].length];
    const make = k === "Delay" ? `Delay { minutes: ${v} }` : k === "Weather" ? `Weather { wind: ${v} }` : `Closed { port: String::from("${v}") }`;
    const text = k === "Delay" ? `${v} minutes late` : k === "Weather" ? `Wind ${v} km/h` : `${v} is closed`;
    return { kind: k, make, text };
  });
}

export function boardProgram(pushes: Kind[]) {
  const used = KINDS.filter((k) => pushes.includes(k));
  return `trait Report {
    fn summary(&self) -> String;
}

${used.map((k) => KIND_DEF[k] + "\n").join("")}fn main() {
    let ${pushes.length ? "mut " : ""}board: Vec<Box<dyn Report>> = Vec::new();
${boardItems(pushes).map((i) => `    board.push(Box::new(${i.make}));\n`).join("")}    for item in &board {
        println!("{}", item.summary());
    }
}
`;
}
export const boardOutput = (pushes: Kind[]) => boardItems(pushes).map((i) => i.text + "\n").join("");

const BOARD_GOALS = [["three", "Have all three kinds on one board."], ["mixed", "Put the same kind on the board twice, with another kind between."]] as const;

export function DispatchLabRsi() {
  const [pushes, setPushes] = useState<Kind[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const items = boardItems(pushes);
  const push = (k: Kind) => {
    const n = [...pushes, k];
    setPushes(n);
    const w = new Set(won);
    if (KINDS.every((x) => n.includes(x))) w.add("three");
    if (n.some((x, i) => n.slice(i + 2).includes(x) && n.slice(i + 1).some((y) => y !== x))) w.add("mixed");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="A board of boxes">
      <div className="head"><span>One list, many types</span>{count(won, BOARD_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each button pushes a box onto <code>board</code>. The list holds only boxes. Each box remembers which <code>summary</code> belongs to its value.</p>
        <div className="row" role="group" aria-label="Push a box">
          {KINDS.map((k) => <button key={k} type="button" className="btn" onClick={() => push(k)}>Push a {k}</button>)}
          <button type="button" className="btn" onClick={() => setPushes([])}>Empty the board</button>
        </div>
        <ol aria-label="The boxes in the list">
          {items.length ? items.map((i, n) => <li key={n}><code>Box</code> holding <code>{i.make}</code>, its table points to the summary of <strong>{i.kind}</strong></li>) : <li>(no boxes yet)</li>}
        </ol>
        <CodeView code={boardProgram(pushes)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: boardOutput(pushes) || "(nothing)" }} />
        <p className="lab-says" aria-live="polite">{pushes.length ? `The loop is one piece of code. For each box it looks up summary in that box's table: ${items.map((i) => i.kind).join(", ")}.` : "An empty board prints nothing. Push a box."}</p>
        <Goals items={BOARD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- entry-api: one look finds the place, and fills it if it is empty ---------- */
export const GROUP_TRIPS = [["Ash Bay", "Lena"], ["Old Mill", "Omar"], ["Ash Bay", "Yuki"], ["Reed Point", "Ade"], ["Old Mill", "Sven"]] as const;

export function groupProgram(picked: number[]) {
  return `use std::collections::hash_map::Entry;
use std::collections::HashMap;

fn main() {
    let trips: Vec<(&str, &str)> = vec![${picked.map((i) => `("${GROUP_TRIPS[i][0]}", "${GROUP_TRIPS[i][1]}")`).join(", ")}];
    let mut groups: HashMap<&str, Vec<&str>> = HashMap::new();
    for (port, name) in trips {
        match groups.entry(port) {
            Entry::Vacant(place) => {
                println!("{}: Vacant, a new Vec for {}", port, name);
                place.insert(vec![name]);
            }
            Entry::Occupied(mut place) => {
                println!("{}: Occupied, {} joins", port, name);
                place.get_mut().push(name);
            }
        }
    }
    let mut ports: Vec<&&str> = groups.keys().collect();
    ports.sort();
    for port in ports {
        println!("{} -> {:?}", port, groups[*port]);
    }
}
`;
}

export function groupRun(picked: number[]) {
  const groups = new Map<string, string[]>();
  const log: string[] = [];
  for (const i of picked) {
    const [port, name] = GROUP_TRIPS[i];
    if (groups.has(port)) { log.push(`${port}: Occupied, ${name} joins`); groups.get(port)!.push(name); }
    else { log.push(`${port}: Vacant, a new Vec for ${name}`); groups.set(port, [name]); }
  }
  const table = [...groups.entries()].sort(([a], [b]) => byte(a, b));
  return { log, table, out: [...log, ...table.map(([p, ns]) => `${p} -> [${ns.map((n) => `"${n}"`).join(", ")}]`)].map((l) => l + "\n").join("") };
}

const GROUP_GOALS = [["occupied", "Make entry find an Occupied place."], ["three", "Have three ports in the table."]] as const;

export function GroupLabRsi() {
  const [picked, setPicked] = useState<number[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const r = groupRun(picked);
  const add = (i: number) => {
    const n = [...picked, i];
    setPicked(n);
    const nr = groupRun(n);
    const w = new Set(won);
    if (nr.log.some((l) => l.includes("Occupied"))) w.add("occupied");
    if (nr.table.length >= 3) w.add("three");
    setWon(w);
  };
  return (
    <section className="box turn lab" aria-label="Grouping with entry">
      <div className="head"><span>Vacant or Occupied</span>{count(won, GROUP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each button adds a trip. For each trip, <code>entry</code> looks once and finds the place of the port: empty or filled.</p>
        <div className="row" role="group" aria-label="Add a trip">
          {GROUP_TRIPS.map(([p, n], i) => <button key={i} type="button" className="btn" onClick={() => add(i)}>{n} to {p}</button>)}
          <button type="button" className="btn" onClick={() => setPicked([])}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">{r.log.length ? r.log[r.log.length - 1] : "The table is empty."}</p>
        <table>
          <caption className="sr">The groups, sorted by port</caption>
          <thead><tr><th scope="col">Key (port)</th><th scope="col">Value (names)</th></tr></thead>
          <tbody>{r.table.length ? r.table.map(([p, ns]) => <tr key={p}><td>{p}</td><td>{ns.join(", ")}</td></tr>) : <tr><td colSpan={2}>(empty)</td></tr>}</tbody>
        </table>
        <CodeView code={groupProgram(picked)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: r.out || "(nothing)" }} />
        <Goals items={GROUP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- sets-and-btreemap: two sets compared ---------- */
export const SET_PORTS = ["Ash Bay", "North Pier", "Old Mill", "Reed Point", "Stonehaven"] as const;
const setLit = (s: string[]) => `BTreeSet::from([${s.map((p) => `"${p}"`).join(", ")}])`;

export function setProgram(heron: string[], swan: string[]) {
  return `use std::collections::BTreeSet;

fn main() {
    let heron: BTreeSet<&str> = ${setLit(heron)};
    let swan: BTreeSet<&str> = ${setLit(swan)};
    println!("both: {:?}", heron.intersection(&swan).collect::<Vec<_>>());
    println!("only Heron: {:?}", heron.difference(&swan).collect::<Vec<_>>());
    println!("only Swan: {:?}", swan.difference(&heron).collect::<Vec<_>>());
    println!("any: {:?}", heron.union(&swan).collect::<Vec<_>>());
}
`;
}

export function setResults(heron: string[], swan: string[]) {
  const sorted = (xs: string[]) => [...new Set(xs)].sort(byte);
  const h = new Set(heron), s = new Set(swan);
  return {
    both: sorted(heron.filter((p) => s.has(p))),
    onlyHeron: sorted(heron.filter((p) => !s.has(p))),
    onlySwan: sorted(swan.filter((p) => !h.has(p))),
    any: sorted([...heron, ...swan]),
  };
}
const dbg = (xs: string[]) => `[${xs.map((x) => `"${x}"`).join(", ")}]`;
export function setOutput(heron: string[], swan: string[]) {
  const r = setResults(heron, swan);
  return `both: ${dbg(r.both)}\nonly Heron: ${dbg(r.onlyHeron)}\nonly Swan: ${dbg(r.onlySwan)}\nany: ${dbg(r.any)}\n`;
}

const SET_GOALS = [["same", "Give both ferries exactly the same ports."], ["apart", "Make the two routes share nothing, with ports on both."]] as const;

export function SetLabRsi() {
  const [heron, setHeron] = useState<string[]>(["Ash Bay", "Old Mill", "Stonehaven"]);
  const [swan, setSwan] = useState<string[]>(["Old Mill", "Reed Point", "Stonehaven"]);
  const [won, setWon] = useState(new Set<string>());
  const order = (xs: string[]) => SET_PORTS.filter((p) => xs.includes(p));
  const change = (h: string[], s: string[]) => {
    setHeron(h); setSwan(s);
    const r = setResults(h, s);
    const w = new Set(won);
    if (h.length && r.onlyHeron.length === 0 && r.onlySwan.length === 0) w.add("same");
    if (h.length && s.length && r.both.length === 0) w.add("apart");
    setWon(w);
  };
  const toggle = (list: string[], p: string) => order(list.includes(p) ? list.filter((x) => x !== p) : [...list, p]);
  const r = setResults(heron, swan);
  return (
    <section className="box turn lab" aria-label="Comparing two sets">
      <div className="head"><span>Two routes, four questions</span>{count(won, SET_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the ports of each ferry. The four answers are the results of <code>intersection</code>, <code>difference</code> both ways, and <code>union</code>.</p>
        <div className="row" role="group" aria-label="Ports of the Heron">{SET_PORTS.map((p) => <Check key={p} label={`Heron: ${p}`} on={heron.includes(p)} set={() => change(toggle(heron, p), swan)} />)}</div>
        <div className="row" role="group" aria-label="Ports of the Swan">{SET_PORTS.map((p) => <Check key={p} label={`Swan: ${p}`} on={swan.includes(p)} set={() => change(heron, toggle(swan, p))} />)}</div>
        <CodeView code={setProgram(heron, swan)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: setOutput(heron, swan) }} />
        <p className="lab-says" aria-live="polite">{`Both serve ${r.both.length} ports, together ${r.any.length}. A BTreeSet gives every answer sorted.`}</p>
        <Goals items={SET_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- vecdeque: a queue with two ends ---------- */
export type QueueOp = { kind: "back" | "front"; name: string } | { kind: "pop" };
export const QUEUE_NAMES = ["Lena", "Omar", "Yuki", "Sven", "Ade"] as const;

export function queueRun(ops: QueueOp[]) {
  const q: string[] = [];
  const out: string[] = [];
  for (const op of ops) {
    if (op.kind === "back") q.push(op.name);
    else if (op.kind === "front") q.unshift(op.name);
    else { const x = q.shift(); out.push(x === undefined ? "None" : `Some("${x}")`); }
  }
  out.push(`[${q.map((n) => `"${n}"`).join(", ")}]`);
  return { q, out: out.map((l) => l + "\n").join("") };
}

const queueLine = (op: QueueOp) => op.kind === "pop" ? `println!("{:?}", queue.pop_front());` : `queue.push_${op.kind}("${op.name}");`;
export function queueProgram(ops: QueueOp[]) {
  return `use std::collections::VecDeque;

fn main() {
    let ${ops.some((o) => o.kind !== "pop") || ops.length ? "mut " : ""}queue: VecDeque<&str> = VecDeque::new();
${ops.map((o) => `    ${queueLine(o)}\n`).join("")}    println!("{:?}", queue);
}
`;
}

const QUEUE_GOALS = [["none", "Take from an empty queue."], ["front", "Let somebody go before a person who came earlier."]] as const;

export function QueueLabRsi() {
  const [ops, setOps] = useState<QueueOp[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const next = QUEUE_NAMES[ops.filter((o) => o.kind !== "pop").length % QUEUE_NAMES.length];
  const r = queueRun(ops);
  const act = (op: QueueOp) => {
    const n = [...ops, op];
    setOps(n);
    const w = new Set(won);
    if (queueRun(n).out.includes("None")) w.add("none");
    if (op.kind === "front" && queueRun(ops).q.length > 0) w.add("front");
    setWon(w);
  };
  const last = ops[ops.length - 1];
  return (
    <section className="box turn lab" aria-label="A queue with two ends">
      <div className="head"><span>The waiting list</span>{count(won, QUEUE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each button runs one line on <code>queue</code>. The front of the queue is on the left.</p>
        <div className="row" role="group" aria-label="Queue actions">
          <button type="button" className="btn" onClick={() => act({ kind: "back", name: next })}>push_back(&quot;{next}&quot;)</button>
          <button type="button" className="btn" onClick={() => act({ kind: "front", name: next })}>push_front(&quot;{next}&quot;)</button>
          <button type="button" className="btn" onClick={() => act({ kind: "pop" })}>pop_front()</button>
          <button type="button" className="btn" onClick={() => setOps([])}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">{!last ? "The queue is empty." : last.kind === "pop" ? `pop_front gave ${r.out.split("\n").at(-3) ?? ""}. Nobody else moved.` : `${last.name} joined at the ${last.kind}. ${r.q.length} waiting.`}</p>
        <ol aria-label="The queue, front first">{r.q.length ? r.q.map((n, i) => <li key={i}>{n}</li>) : <li>(empty)</li>}</ol>
        <CodeView code={queueProgram(ops)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: r.out }} />
        <Goals items={QUEUE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- sorting-by-key: the key decides, ties keep their order ---------- */
export type SortKey = "minutes" | "ferry" | "port";
export const SORT_ROWS = [
  { ferry: "Swan", port: "Old Mill", minutes: 12 },
  { ferry: "Heron", port: "Ash Bay", minutes: 5 },
  { ferry: "Egret", port: "Old Mill", minutes: 12 },
  { ferry: "Wren", port: "Ash Bay", minutes: 40 },
  { ferry: "Avocet", port: "Reed Point", minutes: 5 },
] as const;

export function sortProgram(key: SortKey, reverse: boolean) {
  const ty = key === "minutes" ? "u32" : "String";
  const val = key === "minutes" ? "d.minutes" : `d.${key}.clone()`;
  return `${reverse ? "use std::cmp::Reverse;\n\n" : ""}struct Delay {
    ferry: String,
    port: String,
    minutes: u32,
}

fn key(d: &Delay) -> ${reverse ? `Reverse<${ty}>` : ty} {
    ${reverse ? `Reverse(${val})` : val}
}

fn main() {
    let mut week = vec![
${SORT_ROWS.map((r) => `        Delay { ferry: String::from("${r.ferry}"), port: String::from("${r.port}"), minutes: ${r.minutes} },`).join("\n")}
    ];
    week.sort_by_key(key);
    for d in &week {
        println!("{} {} {}", d.minutes, d.ferry, d.port);
    }
}
`;
}

export function sortRows(key: SortKey, reverse: boolean) {
  return [...SORT_ROWS].sort((a, b) => {
    const c = key === "minutes" ? a.minutes - b.minutes : byte(a[key], b[key]);
    return reverse ? -c : c;
  });
}
export const sortOutput = (key: SortKey, reverse: boolean) => sortRows(key, reverse).map((r) => `${r.minutes} ${r.ferry} ${r.port}\n`).join("");

const SORT_GOALS = [["tie", "Sort by a key where two delays tie, and see that they keep their order."], ["rev", "Put the longest delay first."]] as const;

export function SortLabRsi() {
  const [key, setKey] = useState<SortKey>("minutes");
  const [reverse, setReverse] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const pick = (k: SortKey, r: boolean) => {
    setKey(k); setReverse(r);
    const w = new Set(won);
    if (k !== "ferry") w.add("tie");
    if (k === "minutes" && r) w.add("rev");
    setWon(w);
  };
  const rows = sortRows(key, reverse);
  const ties = rows.filter((r, i) => i > 0 && rows[i - 1][key] === r[key]).length;
  return (
    <section className="box turn lab" aria-label="Sorting by a key">
      <div className="head"><span>Which key?</span>{count(won, SORT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what the key function gives back, and whether it is wrapped in <code>Reverse</code>. The list starts in the order the delays were reported.</p>
        <div className="row tabs" role="group" aria-label="The key">
          {(["minutes", "ferry", "port"] as SortKey[]).map((k) => <button key={k} type="button" className="btn" aria-pressed={key === k} onClick={() => pick(k, reverse)}>key: d.{k}</button>)}
        </div>
        <div className="row" role="group" aria-label="Direction"><Check label="Wrap the key in Reverse" on={reverse} set={(v) => pick(key, v)} /></div>
        <CodeView code={sortProgram(key, reverse)} language="rust" label="The program" />
        <Screen r={{ ok: true, out: sortOutput(key, reverse) }} />
        <p className="lab-says" aria-live="polite">{ties ? `${ties === 1 ? "One pair has" : "Some pairs have"} the same ${key}. They stay in the order they were reported: the sort is stable, also with Reverse.` : `Every ${key} is different, so the key alone decides.`}</p>
        <Goals items={SORT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- slices: a view of positions a..b, or a panic ---------- */
export const SLICE_FARES = [450, 600, 250, 900, 700] as const;
export const SLICE_TEXT = "Åsgard";
const textBytes = (s: string) => Array.from(new TextEncoder().encode(s));

export function sliceProgram(text: boolean, a: number, b: number) {
  return text
    ? `fn main() {
    let port = String::from("${SLICE_TEXT}");
    let start: usize = "${a}".parse().unwrap();
    let end: usize = "${b}".parse().unwrap();
    println!("{} bytes", port.len());
    println!("{:?}", &port[start..end]);
}
`
    : `fn main() {
    let fares = vec![${SLICE_FARES.join(", ")}];
    let start: usize = "${a}".parse().unwrap();
    let end: usize = "${b}".parse().unwrap();
    println!("{} fares", fares.len());
    println!("{:?}", &fares[start..end]);
}
`;
}

/** What the program prints, or the panic message for a list (for a text, only that it panics). */
export function sliceResult(text: boolean, a: number, b: number): { ok: true; out: string } | { ok: false; panic: string } {
  if (!text) {
    const n = SLICE_FARES.length;
    if (a > b) return { ok: false, panic: `slice index starts at ${a} but ends at ${b}` };
    if (b > n) return { ok: false, panic: `range end index ${b} out of range for slice of length ${n}` };
    return { ok: true, out: `${n} fares\n[${SLICE_FARES.slice(a, b).join(", ")}]\n` };
  }
  const bytes = textBytes(SLICE_TEXT);
  const boundary = (i: number) => i === bytes.length || (i < bytes.length && (bytes[i] & 0xc0) !== 0x80);
  if (a > b || b > bytes.length || !boundary(a) || !boundary(b)) return { ok: false, panic: a > b ? "the start is after the end" : b > bytes.length ? "the end is after the last byte" : "a position falls inside a letter" };
  return { ok: true, out: `${bytes.length} bytes\n"${new TextDecoder().decode(new Uint8Array(bytes.slice(a, b)))}"\n` };
}

const SLICE_GOALS = [["empty", "Make an empty slice that does not panic."], ["inside", "Make the text panic in the middle of a letter."]] as const;

export function SliceLabRsi() {
  const [text, setText] = useState(false);
  const [a, setA] = useState(1);
  const [b, setB] = useState(3);
  const [won, setWon] = useState(new Set<string>());
  const max = text ? textBytes(SLICE_TEXT).length + 2 : SLICE_FARES.length + 2;
  const set = (t: boolean, na: number, nb: number) => {
    setText(t); setA(na); setB(nb);
    const r = sliceResult(t, na, nb);
    const w = new Set(won);
    if (r.ok && na === nb) w.add("empty");
    if (t && !r.ok && r.panic.includes("inside")) w.add("inside");
    setWon(w);
  };
  const r = sliceResult(text, a, b);
  const clamp = (x: number) => Math.max(0, Math.min(max, x));
  return (
    <section className="box turn lab" aria-label="Slices">
      <div className="head"><span>A view of positions</span>{count(won, SLICE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose where the slice starts and ends. The end is not included. For the text, positions count bytes, and Å takes two.</p>
        <div className="row tabs" role="group" aria-label="What to slice">
          <button type="button" className="btn" aria-pressed={!text} onClick={() => set(false, 1, 3)}>A Vec of fares</button>
          <button type="button" className="btn" aria-pressed={text} onClick={() => set(true, 0, 2)}>The text {SLICE_TEXT}</button>
        </div>
        <div className="row" role="group" aria-label="Start and end">
          <button type="button" className="btn" onClick={() => set(text, clamp(a - 1), b)}>start − 1</button>
          <button type="button" className="btn" onClick={() => set(text, clamp(a + 1), b)}>start + 1</button>
          <button type="button" className="btn" onClick={() => set(text, a, clamp(b - 1))}>end − 1</button>
          <button type="button" className="btn" onClick={() => set(text, a, clamp(b + 1))}>end + 1</button>
        </div>
        <CodeView code={sliceProgram(text, a, b)} language="rust" label="The program" />
        {r.ok ? <Screen r={{ ok: true, out: r.out }} /> : <pre className="out" aria-label="What happens">{`The program panicked: ${text ? `byte index problem (${r.panic})` : r.panic}`}</pre>}
        <p className="lab-says" aria-live="polite">{r.ok ? (a === b ? "An empty slice: allowed, and it holds nothing." : `The slice holds positions ${a} to ${b - 1}. Nothing was copied.`) : text ? `Rust stops the program: ${r.panic}. A text slice must start and end between letters.` : "Rust checks every slice, and stops the program rather than look outside the Vec."}</p>
        <Goals items={SLICE_GOALS} won={won} />
      </div>
    </section>
  );
}
