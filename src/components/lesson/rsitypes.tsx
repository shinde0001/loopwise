"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for Rust Intermediate, modules "Your own types in depth" and "Handling errors".
   The programs and rules are exported, so tests/unit/rsitypes.test.ts can check them against the real compiler. */

const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

/* ---------- Will Rust accept it? A list of small programs ---------- */
export type Case = { id: string; name: string; code: string; says?: string; shows?: string; why: string };
const CASE_GOALS = [["all", "Try every case."], ["five", "Predict five cases right at the first try."]] as const;

function CaseLab({ title, cases }: { title: string; cases: readonly Case[] }) {
  const [id, setId] = useState(cases[0].id);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const c = cases.find((x) => x.id === id)!;
  const tried = id in first;
  const won = new Set<string>();
  if (cases.every((x) => x.id in first)) won.add("all");
  if (Object.values(first).filter(Boolean).length >= 5) won.add("five");
  return (
    <section className="box turn lab" aria-label={title}>
      <div className="head"><span>{title}</span>{count(won, CASE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a case. Read the program, and predict: does Rust accept it?</p>
        <div className="row" role="group" aria-label="Choose a case">{cases.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}{x.id in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={c.code} language="rust" label={`Case: ${c.name}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !c.says })}>Rust accepts it</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !!c.says })}>Rust refuses it</button></div>}
        <div aria-live="polite">{tried && <div className={`result${first[id] ? " good" : ""}`}>
          <b>{first[id] ? "You predicted it." : "It is the other way round."}</b>
          <p>{c.says ? "Rust refuses, and no program is made. It says:" : "Rust accepts it. The program shows:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{c.says ? `error: ${c.says}` : c.shows}</pre>
          <p>{c.why}</p>
        </div>}</div>
        <Goals items={CASE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Which line runs? Choose a value, then press the line ---------- */
export type Pick = { id: string; label: string; arm: string; out: string; why: string };
/** The number (from 1) of the first line of the code that contains this text. */
export const lineOf = (code: string, text: string) => code.split("\n").findIndex((l) => l.includes(text)) + 1;
const ARM_GOALS = [["all", "Try every value."], ["four", "Find the right line at the first try four times."]] as const;

function ArmLab({ title, lead, picks, code, ask }: { title: string; lead: string; picks: readonly Pick[]; code: (p: Pick) => string; ask: string }) {
  const [id, setId] = useState(picks[0].id);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const [say, setSay] = useState("");
  const p = picks.find((x) => x.id === id)!;
  const text = code(p);
  const right = lineOf(text, p.arm);
  const done = id in first;
  const won = new Set<string>();
  if (picks.every((x) => x.id in first)) won.add("all");
  if (Object.values(first).filter(Boolean).length >= 4) won.add("four");
  const press = (n: number) => {
    if (done) return;
    setFirst({ ...first, [id]: n === right });
    setSay(n === right ? `Right, line ${n}. ${p.why}` : `Not line ${n}: it is line ${right}. ${p.why}`);
  };
  return (
    <section className="box turn lab" aria-label={title}>
      <div className="head"><span>{title}</span>{count(won, ARM_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">{lead}</p>
        <div className="row" role="group" aria-label="Choose a value">{picks.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => { setId(x.id); setSay(""); }}>{x.label}{x.id in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <p>{ask}</p>
        <CodeView code={text} language="rust" active={done ? right : undefined} onLine={press} label={`The program with ${p.label}. Press a line.`} />
        <div aria-live="polite">{done && <>
          <p className="lab-says">{say}</p>
          <p className="muted">The program shows:</p>
          <pre tabIndex={0} className="out" style={wrap}>{p.out}</pre>
        </>}</div>
        {done && <div className="row"><button type="button" className="btn" onClick={() => { const f = { ...first }; delete f[id]; setFirst(f); setSay(""); }}>Try this value again</button></div>}
        <Goals items={ARM_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Methods: &self, &mut self, self ---------- */
const FERRY = "struct Ferry {\n    seats: u32,\n    on_board: u32,\n}\n\n";
export const SELF_CASES: readonly Case[] = [
  { id: "look", name: "&self on a value without mut", code: `${FERRY}impl Ferry {\n    fn free(&self) -> u32 {\n        self.seats - self.on_board\n    }\n}\n\nfn main() {\n    let swan = Ferry { seats: 120, on_board: 30 };\n    println!("{}", swan.free());\n}\n`, shows: "90\n", why: "free only looks. A & borrow needs no mut, so swan can stay as it is." },
  { id: "change-ref", name: "Change through &self", code: `${FERRY}impl Ferry {\n    fn board(&self, people: u32) {\n        self.on_board += people;\n    }\n}\n\nfn main() {\n    let swan = Ferry { seats: 120, on_board: 0 };\n    swan.board(30);\n    println!("{} of {}", swan.on_board, swan.seats);\n}\n`, says: "cannot assign to `self.on_board`, which is behind a `&` reference", why: "&self promised to only look. The change breaks that promise, so Rust refuses inside the method, before it even looks at main." },
  { id: "no-mut", name: "&mut self on a value without mut", code: `${FERRY}impl Ferry {\n    fn board(&mut self, people: u32) {\n        self.on_board += people;\n    }\n}\n\nfn main() {\n    let swan = Ferry { seats: 120, on_board: 0 };\n    swan.board(30);\n    println!("{} of {}", swan.on_board, swan.seats);\n}\n`, says: "cannot borrow `swan` as mutable, as it is not declared as mutable", why: "The method is fine. But swan.board(30) lends swan for changing, and the owner did not allow changes." },
  { id: "with-mut", name: "&mut self on a let mut", code: `${FERRY}impl Ferry {\n    fn board(&mut self, people: u32) {\n        self.on_board += people;\n    }\n}\n\nfn main() {\n    let mut swan = Ferry { seats: 120, on_board: 0 };\n    swan.board(30);\n    println!("{} of {}", swan.on_board, swan.seats);\n}\n`, shows: "30 of 120\n", why: "The owner allows changes, the method asks for them. The borrow lasts only for the call." },
  { id: "take-twice", name: "A method with self, called twice", code: `${FERRY}impl Ferry {\n    fn free(self) -> u32 {\n        self.seats - self.on_board\n    }\n}\n\nfn main() {\n    let swan = Ferry { seats: 120, on_board: 30 };\n    println!("{}", swan.free());\n    println!("{}", swan.free());\n}\n`, says: "use of moved value: `swan`", why: "self takes the ferry. The first call uses it up, so the second call has nothing. A question like free should borrow with &self." },
  { id: "look-calls-change", name: "&self calls a &mut self method", code: `${FERRY}impl Ferry {\n    fn free(&self) -> u32 {\n        self.seats - self.on_board\n    }\n\n    fn fill(&self) {\n        self.board(self.free());\n    }\n\n    fn board(&mut self, people: u32) {\n        self.on_board += people;\n    }\n}\n\nfn main() {\n    let mut swan = Ferry { seats: 120, on_board: 30 };\n    swan.fill();\n    println!("{}", swan.on_board);\n}\n`, says: "cannot borrow `*self` as mutable, as it is behind a `&` reference", why: "Inside fill, self is only a borrow to look. A reader cannot hand out the right to change. Give fill a &mut self." },
  { id: "change-calls-look", name: "&mut self calls a &self method", code: `${FERRY}impl Ferry {\n    fn free(&self) -> u32 {\n        self.seats - self.on_board\n    }\n\n    fn fill(&mut self) {\n        self.on_board += self.free();\n    }\n}\n\nfn main() {\n    let mut swan = Ferry { seats: 120, on_board: 30 };\n    swan.fill();\n    println!("{} {}", swan.on_board, swan.free());\n}\n`, shows: "120 0\n", why: "A writer may also read. free runs first and gives 90, then the field is changed." },
  { id: "no-self-dot", name: "A field without self.", code: `${FERRY}impl Ferry {\n    fn free(&self) -> u32 {\n        self.seats - on_board\n    }\n}\n\nfn main() {\n    let swan = Ferry { seats: 120, on_board: 30 };\n    println!("{}", swan.free());\n}\n`, says: "cannot find value `on_board` in this scope", why: "Inside a method, a field is not a name on its own. It belongs to a ferry, so it is self.on_board." },
];
export const SelfLabRsi = () => <CaseLab title="Look, change or take?" cases={SELF_CASES} />;

/* ---------- Associated functions and new ---------- */
const FERRY3 = "struct Ferry {\n    name: String,\n    seats: u32,\n    on_board: u32,\n}\n\n";
const NEW_FN = "impl Ferry {\n    fn new(name: &str, seats: u32) -> Ferry {\n        Ferry { name: String::from(name), seats, on_board: 0 }\n    }\n}\n\n";
export const NEW_CASES: readonly Case[] = [
  { id: "new", name: "Ferry::new", code: `${FERRY3}${NEW_FN}fn main() {\n    let swan = Ferry::new("Swan", 120);\n    println!("{} {} {}", swan.name, swan.seats, swan.on_board);\n}\n`, shows: "Swan 120 0\n", why: "new belongs to the type and has no self, so it is called with Ferry:: and the name of the type. It fills on_board itself." },
  { id: "dot-on-value", name: "new with a dot", code: `${FERRY3}${NEW_FN}fn main() {\n    let swan = Ferry::new("Swan", 120);\n    let gull = swan.new("Gull", 30);\n    println!("{} {}", gull.name, gull.seats + swan.on_board);\n}\n`, says: "no method named `new` found for struct `Ferry` in the current scope", why: "The dot is only for methods, which have self. new has no self, so it cannot be called on a value. Rust even adds a note: this is an associated function, not a method." },
  { id: "dot-on-type", name: "Ferry.new", code: `${FERRY3}${NEW_FN}fn main() {\n    let swan = Ferry.new("Swan", 120);\n    println!("{} {} {}", swan.name, swan.seats, swan.on_board);\n}\n`, says: "cannot find value `Ferry` in this scope", why: "Before a dot stands a value. Ferry is a type, not a value. A type and its functions are joined with ::." },
  { id: "missing", name: "new forgets a field", code: `${FERRY3}impl Ferry {\n    fn new(name: &str, seats: u32) -> Ferry {\n        Ferry { name: String::from(name), seats }\n    }\n}\n\nfn main() {\n    let swan = Ferry::new("Swan", 120);\n    println!("{} {} {}", swan.name, swan.seats, swan.on_board);\n}\n`, says: "missing field `on_board` in initializer of `Ferry`", why: "new is an ordinary function. Inside, the struct still needs every field. The good news: you write it once, and Rust checks that one place." },
  { id: "self-type", name: "Self instead of Ferry", code: `${FERRY3}impl Ferry {\n    fn new(name: &str, seats: u32) -> Self {\n        Self { name: String::from(name), seats, on_board: 0 }\n    }\n}\n\nfn main() {\n    let swan = Ferry::new("Swan", 120);\n    println!("{} {} {}", swan.name, swan.seats, swan.on_board);\n}\n`, shows: "Swan 120 0\n", why: "Inside an impl block, Self (capital S) is another name for the type of the block. It is the same as writing Ferry." },
  { id: "checked", name: "A new that can say no", code: `${FERRY3}impl Ferry {\n    fn checked(name: &str, seats: u32) -> Option<Ferry> {\n        if seats == 0 {\n            return None;\n        }\n        Some(Ferry { name: String::from(name), seats, on_board: 0 })\n    }\n}\n\nfn main() {\n    let empty = Ferry::checked("Ghost", 0);\n    match Ferry::checked("Heron", 40) {\n        Some(f) => println!("{} {} {} {}", f.name, f.seats, f.on_board, empty.is_none()),\n        None => println!("refused"),\n    }\n}\n`, shows: "Heron 40 0 true\n", why: "A function that makes a value may also refuse. With Option, the caller must look at both cases, and a ferry with 0 seats never exists." },
];
export const NewLabRsi = () => <CaseLab title="How do you call new?" cases={NEW_CASES} />;

/* ---------- derive: which abilities does the type have? ---------- */
export const DERIVES = ["Debug", "Clone", "Copy", "PartialEq"] as const;
export type Derive = (typeof DERIVES)[number];
export const USES = [
  { id: "debug", needs: "Debug" as Derive, label: "Print it with {:?}", line: "println!(\"{:?}\", a);" },
  { id: "eq", needs: "PartialEq" as Derive, label: "Compare it with ==", line: "println!(\"{}\", a == FARE);" },
  { id: "clone", needs: "Clone" as Derive, label: "Make a second one with clone", line: "let b = a.clone();\n    println!(\"{}\", b.cents);" },
  { id: "copy", needs: "Copy" as Derive, label: "Give it away, then use it again", line: "let b = a;\n    println!(\"{}\", b.cents);" },
] as const;
/** The program with these derives, the port field or not, and one of the uses. */
export function deriveProgram(on: readonly Derive[], port: boolean, use: (typeof USES)[number]["id"]) {
  const value = port ? "Fare { cents: 450, child: false, port: String::from(\"Ash Bay\") }" : "Fare { cents: 450, child: false }";
  const line = USES.find((u) => u.id === use)!.line.replace("FARE", value);
  const list = DERIVES.filter((d) => on.includes(d));
  return `${list.length ? `#[derive(${list.join(", ")})]\n` : ""}struct Fare {\n    cents: u32,\n    child: bool,\n${port ? "    port: String,\n" : ""}}\n\nfn main() {\n    let a = ${value};\n    ${line}\n    println!("{} {}${port ? " {}" : ""}", a.cents, a.child${port ? ", a.port" : ""});\n}\n`;
}
/** What Rust says about that program: the error, or the screen. */
export function deriveResult(on: readonly Derive[], port: boolean, use: (typeof USES)[number]["id"]): { says?: string; shows?: string; why: string } {
  if (on.includes("Copy") && !on.includes("Clone")) return { says: "the trait bound `Fare: Clone` is not satisfied", why: "Copy needs Clone too. A value that can be copied by itself must also be able to be copied on request." };
  if (on.includes("Copy") && port) return { says: "the trait `Copy` cannot be implemented for this type", why: "A String owns its text somewhere else in memory. Copying the bytes of the struct would give two owners of one text, so a struct with a String can never be Copy. Clone is the honest way." };
  const tail = `${port ? "450 false Ash Bay" : "450 false"}\n`;
  switch (use) {
    case "debug": return on.includes("Debug") ? { shows: `Fare { cents: 450, child: false${port ? ", port: \"Ash Bay\"" : ""} }\n${tail}`, why: "derive(Debug) wrote the printing code for you: the name of the type, then every field." } : { says: "`Fare` doesn't implement `Debug`", why: "{:?} needs the Debug ability. Your new type has none until you ask for it." };
    case "eq": return on.includes("PartialEq") ? { shows: `true\n${tail}`, why: "derive(PartialEq) compares field by field. All fields are equal, so the fares are equal." } : { says: "binary operation `==` cannot be applied to type `Fare`", why: "Rust does not guess what equal means for your type. derive(PartialEq) says: equal when every field is equal." };
    case "clone": return on.includes("Clone") ? { shows: `450\n${tail}`, why: "clone makes a second, independent fare. a stays the owner of the first one." } : { says: "no method named `clone` found for struct `Fare` in the current scope", why: "clone is not there by itself. derive(Clone) adds it." };
    case "copy": return on.includes("Copy") ? { shows: `450\n${tail}`, why: "With Copy, let b = a copies the fare, like a number. a can still be used." } : { says: "borrow of moved value: `a`", why: on.includes("Clone") ? "Clone alone does not change what = does: the fare still moves. Only Copy makes = copy." : "Without Copy, let b = a moves the fare, as with a String. The last line uses a, which is empty now." };
  }
}
const DERIVE_GOALS = [["each", "Make each of the four lines work, one after the other."], ["string", "Find out what the String field does to Copy."]] as const;

export function DeriveLabRsi() {
  const [on, setOn] = useState<Derive[]>([]);
  const [port, setPort] = useState(false);
  const [use, setUse] = useState<(typeof USES)[number]["id"]>("debug");
  const [worked, setWorked] = useState<Set<string>>(new Set());
  const [sawString, setSawString] = useState(false);
  const r = deriveResult(on, port, use);
  const flip = (d: Derive) => {
    const next = on.includes(d) ? on.filter((x) => x !== d) : [...on, d];
    setOn(next); note(next, port, use);
  };
  const note = (o: readonly Derive[], p: boolean, u: (typeof USES)[number]["id"]) => {
    const x = deriveResult(o, p, u);
    if (!x.says) setWorked((w) => new Set(w).add(u));
    if (p && o.includes("Copy") && o.includes("Clone")) setSawString(true);
  };
  const won = new Set<string>();
  if (USES.every((u) => worked.has(u.id))) won.add("each");
  if (sawString) won.add("string");
  return (
    <section className="box turn lab" aria-label="Choose the abilities of the type">
      <div className="head"><span>Choose the abilities of the type</span>{count(won, DERIVE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose one line that uses the fare. Then switch derives on and off, and see what the compiler says.</p>
        <div className="row" role="group" aria-label="The line that uses the fare">{USES.map((u) => <button key={u.id} type="button" className="btn" aria-pressed={u.id === use} onClick={() => { setUse(u.id); note(on, port, u.id); }}>{u.label}</button>)}</div>
        <div className="row" role="group" aria-label="The derives">{DERIVES.map((d) => <button key={d} type="button" className="btn" aria-pressed={on.includes(d)} onClick={() => flip(d)}>{d}</button>)}
          <button type="button" className="btn" aria-pressed={port} onClick={() => { setPort(!port); note(on, !port, use); }}>Field port: String</button></div>
        <CodeView code={deriveProgram(on, port, use)} language="rust" label="The program" />
        <div aria-live="polite"><div className={`result${r.says ? "" : " good"}`}>
          <p>{r.says ? "Rust refuses. It says:" : "Rust accepts it. The program shows:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{r.says ? `error: ${r.says}` : r.shows}</pre>
          <p>{r.why}</p>
        </div></div>
        <Goals items={DERIVE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Enums that carry data: which arm runs? ---------- */
export const STATUS_RS = (value: string) => `enum Status {
    OnTime,
    Delayed(u32),
    Moved { to: String, minutes: u32 },
    Cancelled(String),
}

impl Status {
    fn board_text(&self) -> String {
        match self {
            Status::OnTime => String::from("On time"),
            Status::Delayed(minutes) => format!("{} minutes late", minutes),
            Status::Moved { to, minutes } => format!("From {} in {} minutes", to, minutes),
            Status::Cancelled(reason) => format!("Cancelled: {}", reason),
        }
    }
}

fn main() {
    let now = ${value};
    println!("{}", now.board_text());
}
`;
export const STATUS_PICKS: readonly (Pick & { value: string })[] = [
  { id: "on-time", label: "OnTime", value: "Status::OnTime", arm: "Status::OnTime =>", out: "On time\n", why: "OnTime carries nothing, so its arm has nothing to take out." },
  { id: "late", label: "Delayed(25)", value: "Status::Delayed(25)", arm: "Status::Delayed(minutes) =>", out: "25 minutes late\n", why: "The arm fits the variant Delayed, and the name minutes takes the number out of it." },
  { id: "late-zero", label: "Delayed(0)", value: "Status::Delayed(0)", arm: "Status::Delayed(minutes) =>", out: "0 minutes late\n", why: "The variant decides the arm, not the number. Delayed(0) is still Delayed. If 0 should mean on time, the code that makes the value must choose OnTime." },
  { id: "moved", label: "Moved to Old Mill", value: "Status::Moved { to: String::from(\"Old Mill\"), minutes: 40 }", arm: "Status::Moved { to, minutes }", out: "From Old Mill in 40 minutes\n", why: "A variant with named fields is taken apart by name: to and minutes." },
  { id: "cancelled", label: "Cancelled", value: "Status::Cancelled(String::from(\"storm\"))", arm: "Status::Cancelled(reason)", out: "Cancelled: storm\n", why: "This variant carries a String. In the arm, reason borrows it, because the match looks at &self." },
];
export const StatusLabRsi = () => <ArmLab title="Which arm runs?" lead="Choose a status for the next crossing." ask="Which line of the match runs? Press it." picks={STATUS_PICKS} code={(p) => STATUS_RS((p as (typeof STATUS_PICKS)[number]).value)} />;

/* ---------- Patterns in depth: the first arm that fits ---------- */
export const ADVICE_RS = (wind: number, late: number | null) => `fn advice(wind: u32, late: Option<u32>) -> String {
    match (wind, late) {
        (40.., _) => String::from("Stay in port"),
        (_, Some(m)) if m > 30 => format!("Call the next port: {} minutes late", m),
        (w @ 25..=39, None) => format!("Sail slowly, wind {}", w),
        (_, Some(m)) => format!("{} minutes late", m),
        (_, None) => String::from("All normal"),
    }
}

fn main() {
    println!("{}", advice(${wind}, ${late === null ? "None" : `Some(${late})`}));
}
`;
/** The arm that wins, and the text, worked out by the rules of the match. */
export function advice(wind: number, late: number | null): { arm: string; out: string } {
  if (wind >= 40) return { arm: "(40.., _)", out: "Stay in port" };
  if (late !== null && late > 30) return { arm: "if m > 30", out: `Call the next port: ${late} minutes late` };
  if (wind >= 25 && late === null) return { arm: "(w @ 25..=39", out: `Sail slowly, wind ${wind}` };
  if (late !== null) return { arm: "(_, Some(m)) =>", out: `${late} minutes late` };
  return { arm: "(_, None)", out: "All normal" };
}
export const ADVICE_VALUES: readonly [number, number | null, string][] = [
  [45, 50, "The first arm only asks for wind 40 or more, and _ fits any lateness. The first arm that fits wins, so the other arms are never tried."],
  [10, 50, "Wind 10 is below 40. The second arm fits Some(50), and its guard m > 30 is true."],
  [25, 30, "The second arm fits the shape Some(30), but its guard 30 > 30 is false, so Rust goes on. The third needs None. The fourth fits."],
  [30, null, "No lateness, wind in 25 to 39: the third arm fits, and w @ keeps the number for the text."],
  [39, 31, "31 is more than 30, so the guard of the second arm is true. The third arm would need None anyway."],
  [12, null, "Nothing fits until the last arm: wind below 25 and no lateness."],
];
export const ADVICE_PICKS: readonly (Pick & { wind: number; late: number | null })[] = ADVICE_VALUES.map(([wind, late, why]) => {
  const a = advice(wind, late);
  return { id: `${wind}-${late}`, label: `wind ${wind}, ${late === null ? "None" : `Some(${late})`}`, wind, late, arm: a.arm, out: `${a.out}\n`, why };
});
export const PatternLabRsi = () => <ArmLab title="The first arm that fits" lead="Choose the wind and the lateness of a crossing." ask="Which arm of the match wins? Press its line." picks={ADVICE_PICKS} code={(p) => { const x = p as (typeof ADVICE_PICKS)[number]; return ADVICE_RS(x.wind, x.late); }} />;

/* ---------- Result: what parse really gives back ---------- */
export type IntKind = "Empty" | "InvalidDigit" | "PosOverflow" | "NegOverflow";
export const KIND_TEXT: Record<IntKind, string> = {
  Empty: "cannot parse integer from empty string",
  InvalidDigit: "invalid digit found in string",
  PosOverflow: "number too large to fit in target type",
  NegOverflow: "number too small to fit in target type",
};
const LIMITS = { u8: [0n, 255n], u32: [0n, 4294967295n], i32: [-2147483648n, 2147483647n] } as const;
export type IntType = keyof typeof LIMITS;
/** text.parse::<ty>() as the standard library does it. */
export function parseRs(text: string, ty: IntType): { ok: true; value: string } | { ok: false; kind: IntKind } {
  if (text === "") return { ok: false, kind: "Empty" };
  let s = text;
  let negative = false;
  if (s[0] === "+" || (s[0] === "-" && ty === "i32")) { negative = s[0] === "-"; s = s.slice(1); }
  if (!/^[0-9]+$/.test(s)) return { ok: false, kind: "InvalidDigit" };
  const v = BigInt(s) * (negative ? -1n : 1n);
  const [lo, hi] = LIMITS[ty];
  if (v > hi) return { ok: false, kind: "PosOverflow" };
  if (v < lo) return { ok: false, kind: "NegOverflow" };
  return { ok: true, value: v.toString() };
}
const rustText = (t: string) => `"${t.replace(/\\/g, "\\\\").replace(/"/g, "\\\"")}"`;
export const parseProgram = (text: string, ty: IntType) => `fn main() {
    let r: Result<${ty}, _> = ${rustText(text)}.parse();
    match r {
        Ok(n) => println!("Ok({})", n),
        Err(e) => println!("Err({:?})\\n{}", e, e),
    }
}
`;
export const parseScreen = (text: string, ty: IntType) => { const r = parseRs(text, ty); return r.ok ? `Ok(${r.value})\n` : `Err(ParseIntError { kind: ${r.kind} })\n${KIND_TEXT[r.kind]}\n`; };
const PARSE_GOALS = [["kinds", "Find all four kinds of Err."], ["ok-odd", "Find an Ok that surprises you: a text that is not a plain number, but still works."]] as const;

export function ParseLabRsi() {
  const [text, setText] = useState("12");
  const [ty, setTy] = useState<IntType>("u8");
  const [kinds, setKinds] = useState<Set<string>>(new Set());
  const [odd, setOdd] = useState(false);
  const r = parseRs(text, ty);
  const change = (t: string, y: IntType) => {
    const x = parseRs(t, y);
    if (!x.ok) setKinds((k) => new Set(k).add(x.kind));
    else if (t !== x.value) setOdd(true);
  };
  const won = new Set<string>();
  if (kinds.size === 4) won.add("kinds");
  if (odd) won.add("ok-odd");
  return (
    <section className="box turn lab" aria-label="What parse gives back">
      <div className="head"><span>What parse gives back</span>{count(won, PARSE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Type what Pim might type at the window, and choose the type of the number.</p>
        <div className="row">
          <label>Text: <input value={text} maxLength={24} onChange={(e) => { setText(e.target.value); change(e.target.value, ty); }} aria-label="The text to parse" /></label>
          <span role="group" aria-label="The type">{(Object.keys(LIMITS) as IntType[]).map((y) => <button key={y} type="button" className="btn" aria-pressed={y === ty} onClick={() => { setTy(y); change(text, y); }}>{y}</button>)}</span>
        </div>
        <CodeView code={parseProgram(text, ty)} language="rust" label="The program" />
        <div aria-live="polite">
          <p className="muted">The program shows:</p>
          <pre tabIndex={0} className="out" style={wrap}>{parseScreen(text, ty)}</pre>
          <p className="lab-says">{r.ok ? `Ok: the text is a ${ty} from ${LIMITS[ty][0]} to ${LIMITS[ty][1]}.` : r.kind === "Empty" ? "Nothing at all is not 0. It is its own kind of error." : r.kind === "InvalidDigit" ? "Some character is not a digit here. A space, a point and a minus for a type without sign all count." : `The digits are fine, but the number does not fit into a ${ty}.`}</p>
        </div>
        <Goals items={PARSE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The ? operator: where does the function stop? ---------- */
export const FARE_RS = (adults: string, children: string) => `use std::num::ParseIntError;

fn fare(adults: &str, children: &str) -> Result<u32, ParseIntError> {
    let a: u32 = adults.parse()?;
    let c: u32 = children.parse()?;
    Ok(a * 450 + c * 250)
}

fn main() {
    println!("{:?}", fare(${rustText(adults)}, ${rustText(children)}));
}
`;
export function fareRs(adults: string, children: string): { arm: string; out: string } {
  const a = parseRs(adults, "u32");
  if (!a.ok) return { arm: "let a: u32", out: `Err(ParseIntError { kind: ${a.kind} })` };
  const c = parseRs(children, "u32");
  if (!c.ok) return { arm: "let c: u32", out: `Err(ParseIntError { kind: ${c.kind} })` };
  return { arm: "Ok(a * 450", out: `Ok(${Number(a.value) * 450 + Number(c.value) * 250})` };
}
export const FARE_VALUES: readonly [string, string, string][] = [
  ["2", "1", "Both texts are numbers. Neither ? stops anything, and the last line gives Ok with 2 * 450 + 1 * 250."],
  ["two", "1", "The first parse gives Err. The ? gives that Err back to main at once. The line with children never runs."],
  ["2", "", "The first ? lets 2 through. The second parse gets an empty text, and its ? returns the Err."],
  ["x", "", "Both texts are wrong, but only the first error is reported: the function ends at the first ?."],
  ["0", "0", "0 is a fine number. The fare is Ok(0), not an error."],
  ["-1", "3", "u32 has no sign, so the minus is an invalid digit. The first ? returns."],
];
export const FARE_PICKS: readonly (Pick & { adults: string; children: string })[] = FARE_VALUES.map(([adults, children, why]) => {
  const r = fareRs(adults, children);
  return { id: `${adults}|${children}`, label: `"${adults}", "${children}"`, adults, children, arm: r.arm, out: `${r.out}\n`, why };
});
export const QuestionLabRsi = () => <ArmLab title="Where does the function stop?" lead="Choose what Pim typed for adults and for children." ask="In which line does fare end and give back its result? Press it." picks={FARE_PICKS} code={(p) => { const x = p as (typeof FARE_PICKS)[number]; return FARE_RS(x.adults, x.children); }} />;

/* ---------- Your own error types: what does ? accept? ---------- */
const ERR_ENUM = "#[derive(Debug)]\nenum BookingError {\n    NotANumber(String),\n    TooMany { asked: u32, free: u32 },\n}\n\n";
const PEOPLE_FN = "fn people(text: &str) -> Result<u32, BookingError> {\n    match text.parse() {\n        Ok(n) => Ok(n),\n        Err(_) => Err(BookingError::NotANumber(String::from(text))),\n    }\n}\n\n";
const BOOK_FN = "fn book(text: &str, free: u32) -> Result<u32, BookingError> {\n    let n = people(text)?;\n    if n > free {\n        return Err(BookingError::TooMany { asked: n, free });\n    }\n    Ok(free - n)\n}\n\n";
export const ERROR_CASES: readonly Case[] = [
  { id: "own", name: "Own errors all the way", code: `${ERR_ENUM}${PEOPLE_FN}${BOOK_FN}fn main() {\n    for text in ["50", "fifty", "12"] {\n        match book(text, 40) {\n            Ok(left) => println!("{} seats left", left),\n            Err(BookingError::NotANumber(t)) => println!("Not a number: {}", t),\n            Err(BookingError::TooMany { asked, free }) => println!("{} asked, {} free", asked, free),\n        }\n    }\n}\n`, shows: "50 asked, 40 free\nNot a number: fifty\n28 seats left\n", why: "people and book both give a BookingError, so ? can pass the error of people on as it is. main handles every variant." },
  { id: "parse-direct", name: "? on parse in a BookingError function", code: `${ERR_ENUM}fn people(text: &str) -> Result<u32, BookingError> {\n    let n: u32 = text.parse()?;\n    Ok(n)\n}\n\nfn main() {\n    println!("{:?}", people("4"));\n}\n`, says: "type mismatch resolving `<u32 as FromStr>::Err == BookingError` (expected `BookingError`, found `ParseIntError`)", why: "parse gives a ParseIntError. The function promised a BookingError. ? does not know how to turn one into the other, so you turn it yourself, with a match." },
  { id: "string-in", name: "? on a String error", code: `${ERR_ENUM}fn port(text: &str) -> Result<u32, String> {\n    if text == "Ash Bay" {\n        Ok(2)\n    } else {\n        Err(format!("unknown port {}", text))\n    }\n}\n\nfn trip(text: &str) -> Result<u32, BookingError> {\n    let p = port(text)?;\n    Ok(p)\n}\n\nfn main() {\n    println!("{:?}", trip("Ash Bay"));\n}\n`, says: "`?` couldn't convert the error to `BookingError`", why: "A String is not a BookingError either. One error type for the whole booking code avoids this: add a variant UnknownPort(String)." },
  { id: "no-debug", name: "Printing without Debug", code: `enum BookingError {\n    NotANumber(String),\n}\n\n${PEOPLE_FN}fn main() {\n    println!("{:?}", people("4"));\n}\n`, says: "`BookingError` doesn't implement `Debug`", why: "{:?} of a Result prints what is inside, also the error. Your enum needs derive(Debug) for that." },
  { id: "all-arms", name: "A match that forgets a variant", code: `${ERR_ENUM}${PEOPLE_FN}${BOOK_FN}fn main() {\n    match book("50", 40) {\n        Ok(left) => println!("{} seats left", left),\n        Err(BookingError::NotANumber(t)) => println!("Not a number: {}", t),\n    }\n}\n`, says: "non-exhaustive patterns: `Err(BookingError::TooMany { .. })` not covered", why: "This is the reason for an own enum: every caller who matches must handle every kind of error. Add an arm, and the program is complete." },
];
export const ErrorLabRsi = () => <CaseLab title="What does ? accept?" cases={ERROR_CASES} />;

/* ---------- Option and Result tools ---------- */
export const OPTION_VALUES = ["Some(4)", "Some(5)", "None"] as const;
export const RESULT_VALUES = ["Ok(4)", "Ok(5)", "Err(\"late\")"] as const;
export const TOOLS = {
  option: ["unwrap_or(0)", "map(double)", "and_then(half)", "ok_or(\"none\")", "is_some()"],
  result: ["unwrap_or(0)", "map(double)", "ok()", "map_err(shout)", "is_ok()"],
} as const;
const HELPERS: Record<string, string> = {
  double: "fn double(x: u32) -> u32 {\n    x * 2\n}\n\n",
  half: "fn half(x: u32) -> Option<u32> {\n    if x % 2 == 0 {\n        Some(x / 2)\n    } else {\n        None\n    }\n}\n\n",
  shout: "fn shout(e: &str) -> String {\n    e.to_uppercase()\n}\n\n",
};
export function toolProgram(value: string, tool: string) {
  const kind = value.startsWith("Some") || value === "None" ? "Option<u32>" : "Result<u32, &str>";
  const helper = Object.keys(HELPERS).find((h) => tool.includes(`(${h})`));
  return `${helper ? HELPERS[helper] : ""}fn main() {\n    let v: ${kind} = ${value};\n    println!("{:?}", v.${tool});\n}\n`;
}
/** What {:?} of value.tool shows, worked out by the rules of Option and Result. */
export function toolResult(value: string, tool: string): string {
  const n = /\((\d+)\)/.exec(value)?.[1];
  const good = n !== undefined;
  const x = Number(n);
  const err = value.startsWith("Err");
  switch (tool) {
    case "unwrap_or(0)": return good ? String(x) : "0";
    case "map(double)": return good ? `${err ? "" : value.startsWith("Ok") ? "Ok" : "Some"}(${x * 2})` : value;
    case "and_then(half)": return good && x % 2 === 0 ? `Some(${x / 2})` : "None";
    case "ok_or(\"none\")": return good ? `Ok(${x})` : "Err(\"none\")";
    case "is_some()": return String(good);
    case "ok()": return good ? `Some(${x})` : "None";
    case "map_err(shout)": return good ? value : "Err(\"LATE\")";
    case "is_ok()": return String(good);
  }
  return "?";
}
const TOOL_WHY: Record<string, string> = {
  "unwrap_or(0)": "The value inside, or the fallback 0 when there is none. Never a panic.",
  "map(double)": "map changes only the value inside, and leaves None or Err as they are.",
  "and_then(half)": "and_then calls a function that may fail itself. A None anywhere gives None.",
  "ok_or(\"none\")": "ok_or turns an Option into a Result: Some becomes Ok, None becomes the Err you give.",
  "is_some()": "Only asks. The value stays where it is.",
  "ok()": "ok turns a Result into an Option and throws the error away.",
  "map_err(shout)": "map_err changes only the error, and leaves Ok as it is.",
  "is_ok()": "Only asks. The value stays where it is.",
};
const TOOL_GOALS = [["six", "Try six different pairs of value and tool."], ["none", "Find a tool that turns Some(5) into None."]] as const;

export function ToolLabRsi() {
  const [value, setValue] = useState<string>("Some(4)");
  const [tool, setTool] = useState<string>("unwrap_or(0)");
  const [seen, setSeen] = useState<Set<string>>(new Set([`Some(4) unwrap_or(0)`]));
  const isOption = value.startsWith("Some") || value === "None";
  const tools: readonly string[] = isOption ? TOOLS.option : TOOLS.result;
  const pick = (v: string, t: string) => { setValue(v); setTool(t); setSeen((s) => new Set(s).add(`${v} ${t}`)); };
  const won = new Set<string>();
  if (seen.size >= 6) won.add("six");
  if (seen.has("Some(5) and_then(half)")) won.add("none");
  return (
    <section className="box turn lab" aria-label="Tools for Option and Result">
      <div className="head"><span>Tools for Option and Result</span>{count(won, TOOL_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a value, then a tool. Predict the line on the screen before you look.</p>
        <div className="row" role="group" aria-label="The value">{[...OPTION_VALUES, ...RESULT_VALUES].map((v) => <button key={v} type="button" className="btn" aria-pressed={v === value} onClick={() => { const opt = v.startsWith("Some") || v === "None"; pick(v, (opt ? TOOLS.option : TOOLS.result).includes(tool as never) ? tool : "unwrap_or(0)"); }}>{v}</button>)}</div>
        <div className="row" role="group" aria-label="The tool">{tools.map((t) => <button key={t} type="button" className="btn" aria-pressed={t === tool} onClick={() => pick(value, t)}>{t}</button>)}</div>
        <CodeView code={toolProgram(value, tool)} language="rust" label="The program" />
        <div aria-live="polite">
          <p className="muted">The program shows:</p>
          <pre tabIndex={0} className="out" style={wrap}>{toolResult(value, tool)}</pre>
          <p className="lab-says">{TOOL_WHY[tool]}</p>
        </div>
        <Goals items={TOOL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Panic or Result? ---------- */
export const SITUATIONS: readonly { id: string; text: string; panic: boolean; why: string }[] = [
  { id: "typed", text: "Pim types two instead of 2 for the number of adults.", panic: false, why: "People mistype every day. That is not a bug in your program, so the program should say so and ask again: a Result." },
  { id: "partner", text: "A partner company sends a booking line with a missing comma.", panic: false, why: "Data from outside can be wrong at any time. Return an error, report the line, and go on with the next one." },
  { id: "ticket", text: "Pim asks for ticket 9, and there is no ticket 9.", panic: false, why: "An unknown number is a normal answer: Option or Result, and a message at the window." },
  { id: "own-table", text: "The timetable, written in the program itself, names a port that the fare table, also in the program, does not have.", panic: true, why: "Both tables are your own code. If they disagree, the program itself is wrong, and no user can fix it. A panic with a clear message finds the bug at once." },
  { id: "checked", text: "The line before has just checked that the list is not empty, and now you take its first item.", panic: true, why: "It cannot fail. expect(\"checked above: not empty\") is honest here, and says why." },
  { id: "promise", text: "After leave, the number on board is bigger than the seats, which the methods are written to make impossible.", panic: true, why: "A rule of your own type was broken. Going on would print nonsense. Stop loudly: panic, or an assert." },
  { id: "file", text: "The file with yesterday's bookings is not there this morning.", panic: false, why: "Files go missing for many reasons outside the program. Tell the user in plain words, do not crash." },
];
const JUDGE_GOALS = [["all", "Decide every situation."], ["right", "Get at least six right at the first try."]] as const;

export function JudgeLabRsi() {
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const won = new Set<string>();
  if (SITUATIONS.every((s) => s.id in first)) won.add("all");
  if (Object.values(first).filter(Boolean).length >= 6) won.add("right");
  return (
    <section className="box turn lab" aria-label="Panic or return an error?">
      <div className="head"><span>Panic or return an error?</span>{count(won, JUDGE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">For each situation, decide: is it a mistake in the program (panic), or something that can happen to a correct program (return a Result)?</p>
        <ol className="goals-list">{SITUATIONS.map((s) => <li key={s.id}>
          <p>{s.text}</p>
          {!(s.id in first) ? <div className="row" role="group" aria-label="Your decision">
            <button type="button" className="btn" onClick={() => setFirst({ ...first, [s.id]: !s.panic })}>Return a Result</button>
            <button type="button" className="btn" onClick={() => setFirst({ ...first, [s.id]: s.panic })}>Panic</button>
          </div> : <p className={`result${first[s.id] ? " good" : ""}`} aria-live="polite"><b>{first[s.id] ? "Yes. " : "Not quite. "}{s.panic ? "Panic." : "Return a Result."}</b> {s.why}</p>}
        </li>)}</ol>
        <Goals items={JUDGE_GOALS} won={won} />
      </div>
    </section>
  );
}
