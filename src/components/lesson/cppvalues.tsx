"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ module "Storing data". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false | undefined)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);

/* ---------- Variables: which value fits into which type? ---------- */
export const TYPES = ["int", "double", "std::string"] as const;
export const GIVEN = ["12", "78.5", '"12"', '"Car 7"'] as const;
export type Fit = { kind: "fits" | "cut" | "refused"; holds: string };
/** What `TYPE ride = VALUE;` leaves in the variable, as std::cout shows it. */
export function fit(type: (typeof TYPES)[number], value: (typeof GIVEN)[number]): Fit {
  const text = value[0] === '"', bare = value.replace(/"/g, "");
  if (text !== (type === "std::string")) return { kind: "refused", holds: "" };
  if (type === "int" && value.includes(".")) return { kind: "cut", holds: String(Math.trunc(Number(value))) };
  return { kind: "fits", holds: bare };
}
const FIT_GOALS = [["whole", "Store the number 12 in the type for whole numbers."], ["text", "Store 12 as text, not as a number."], ["refused", "Find a line that the compiler refuses."], ["cut", "Find the dangerous line: accepted, but a part of the value is lost."]] as const;

export function FitLabCpp() {
  const [s, setS] = useState<{ type: (typeof TYPES)[number]; value: (typeof GIVEN)[number] }>({ type: "double", value: "78.5" });
  const [won, setWon] = useState(new Set<string>());
  const r = fit(s.type, s.value);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = fit(n.type, n.value);
    setS(n);
    setWon((w) => plus(w, [n.type === "int" && n.value === "12" && "whole", n.value === '"12"' && x.kind === "fits" && "text", x.kind === "refused" && "refused", x.kind === "cut" && "cut"]));
  };
  return (
    <section className="box turn lab" aria-label="Type desk">
      <div className="head"><span>Type desk</span>{count(won, FIT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a type and a value. Guess what the compiler says before you look.</p>
        <div className="row" role="group" aria-label="Type">{TYPES.map((t) => <button key={t} type="button" className="btn mono" aria-pressed={t === s.type} onClick={() => change({ type: t })}>{t}</button>)}</div>
        <div className="row cv-gap" role="group" aria-label="Value">{GIVEN.map((v) => <button key={v} type="button" className="btn mono" aria-pressed={v === s.value} onClick={() => change({ value: v })}>{v}</button>)}</div>
        <pre className="codeview cv-gap"><code>{`${s.type} ride = ${s.value};`}</code></pre>
        <div className="two-places cv-gap"><div><span className="mono">ride</span><Flap text={r.kind === "refused" ? "-" : r.holds} /></div></div>
        <p className="lab-says" aria-live="polite">{r.kind === "refused" ? (s.type === "std::string" ? "The compiler refuses this line. A number without quotes is not text." : "The compiler refuses this line. Double quotes make text, even around digits, and text is not a number.")
          : r.kind === "cut" ? "Accepted, without any warning here. But an int has no room for .5, so only 78 is stored. The half is gone."
          : s.type === "std::string" ? `Accepted. ride holds text with ${r.holds.length} characters.${s.value === '"12"' ? " It looks like a number, but you cannot calculate with it." : ""}` : s.type === "double" && s.value === "12" ? "Accepted. A double can also hold a whole number." : "Accepted. The value fits exactly."}</p>
        <Goals items={FIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Numbers: the same digits in an int and in a double ---------- */
/** Writes a double like std::cout does without further settings: six digits. */
export function coutDouble(n: number): string {
  if (n === 0) return Object.is(n, -0) ? "-0" : "0";
  // 100 digits are enough to write every number of the lab exactly. So a tie can be seen, and it goes to the even digit.
  const [m, e] = Math.abs(n).toExponential(99).split("e"), all = m.replace(".", "");
  let exp = Number(e), head = Number(all.slice(0, 6));
  const rest = all.slice(6), half = "5" + "0".repeat(rest.length - 1);
  if (rest > half || (rest === half && head % 2 === 1)) head++;
  if (head === 1_000_000) { head = 100_000; exp++; }
  const digits = String(head).replace(/0+$/, ""), sign = n < 0 ? "-" : "";
  if (exp < -4 || exp >= 6) return `${sign}${digits[0]}${digits.length > 1 ? `.${digits.slice(1)}` : ""}e${exp < 0 ? "-" : "+"}${String(Math.abs(exp)).padStart(2, "0")}`;
  if (exp < 0) return `${sign}0.${"0".repeat(-exp - 1)}${digits}`;
  const padded = digits.padEnd(exp + 1, "0");
  return `${sign}${padded.slice(0, exp + 1)}${padded.length > exp + 1 ? `.${padded.slice(exp + 1)}` : ""}`;
}
export type Seen =
  | { kind: "none" | "refused"; say: string; goal?: string }
  | { kind: "number"; asInt: string | null; asDouble: string; exact: string; near: boolean; goals: string[]; say: string };
const INT_MAX = 2_147_483_647, INT_MIN = -2_147_483_648;
export function readNumberCpp(text: string): Seen {
  if (!text) return { kind: "none", say: "Type a number, the way you would write it in a program." };
  if (!/^[-\d.,' ]+$/.test(text) || text.length > 16) return { kind: "none", say: "This lab knows digits, a minus at the front, a point, a comma, ' and spaces. At most 16 signs." };
  if (text.includes(",")) return { kind: "refused", goal: "refused", say: "The compiler refuses this. C++ wants a point for decimals, and ' to group the digits." };
  if (/\d \d/.test(text)) return { kind: "refused", goal: "refused", say: "The compiler refuses this. A number has no spaces inside. Use ' to group the digits." };
  const body = text.replace(/^-/, "");
  if (/''|'$|^'|'\.|\.'/.test(body)) return { kind: "refused", goal: "refused", say: "The compiler refuses this. Each ' must stand between two digits." };
  if ((body.match(/\./g) ?? []).length > 1) return { kind: "refused", goal: "refused", say: "The compiler refuses this. A number has at most one point." };
  if (!/^\d[\d']*(\.\d+)?$/.test(body)) return { kind: "none", say: "Go on: digits, and if you like a point with digits after it." };
  if (/^0[\d']/.test(body) && !body.includes(".")) return { kind: "none", say: "Leave out the 0 at the front. C++ reads such a whole number in another way: it counts in eights." };
  const clean = text.replace(/'/g, ""), n = Number(clean), whole = Math.trunc(n) + 0;
  const exact = n.toFixed(60).replace(/0+$/, "").replace(/\.$/, "");
  const typed = clean.includes(".") ? clean.replace(/0+$/, "").replace(/\.$/, "").replace(/^(-?)0+(?=\d)/, "$1") : clean;
  const near = exact !== typed, fits = whole <= INT_MAX && whole >= INT_MIN, cut = n % 1 !== 0;
  return {
    kind: "number", asInt: fits ? String(whole) : null, asDouble: coutDouble(n), exact, near,
    goals: [n === 1_000_000 && body.includes("'") && "million", cut && fits && "cut", !fits && "big", near && "near", cut && !near && "exact"].filter((x): x is string => !!x),
    say: `${!fits ? "Too large for an int: its limit is a little over two billion, in both directions. " : cut ? "The int loses everything after the point. " : "The int holds it exactly. "}${near ? "The double holds the nearest number that it has, and std::cout rounds it to six digits." : cut ? "The double holds exactly this number: it can be built from halves, quarters, eighths and so on." : "The double holds it exactly too."}`,
  };
}
const NUMBER_GOALS = [["million", "Write one million so that a tired person can read it."], ["cut", "Make the int lose something."], ["big", "Find a number that is too large for an int."], ["near", "Find a number that the double holds only nearly."], ["exact", "Find a number with decimals that the double holds exactly."], ["refused", "Write a number that the compiler refuses."]] as const;

export function NumberLabCpp() {
  const [text, setText] = useState("12");
  const [won, setWon] = useState(new Set<string>());
  const r = readNumberCpp(text.trim());
  const type = (t: string) => { const x = readNumberCpp(t.trim()); setText(t); setWon((w) => plus(w, x.kind === "number" ? x.goals : [x.goal])); };
  return (
    <section className="box turn lab" aria-label="Number lab">
      <div className="head"><span>Number lab</span>{count(won, NUMBER_GOALS)}</div>
      <div className="pad">
        <label>Your number: <input type="text" className="mono long" value={text} maxLength={18} autoComplete="off" onChange={(e) => type(e.target.value)} /></label>
        <div className="kept"><span>An int shows</span><pre className="out">{r.kind !== "number" ? "?" : r.asInt ?? "does not fit"}</pre></div>
        <div className="kept"><span>A double shows</span><pre className="out">{r.kind !== "number" ? "?" : r.asDouble}</pre></div>
        {r.kind === "number" && <p className="small cv-exact">The double really holds <span className="mono">{r.exact}</span></p>}
        <p className="lab-says" aria-live="polite">{r.say}</p>
        <Goals items={NUMBER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Text: what + does, depending on both sides ---------- */
export const SIDES = ["car", '"5"', "5"] as const;
export type Side = (typeof SIDES)[number];
export type Joined = { kind: "text" | "number"; value: string } | { kind: "refused" | "lost" };
/** The result of A + B, with `std::string car = "Car ";` above it. */
export function join(a: Side, b: Side): Joined {
  if (a === "5" && b === "5") return { kind: "number", value: "10" };
  if (a === "car" || b === "car") {
    if (a === "5" || b === "5") return { kind: "refused" };
    return { kind: "text", value: [a, b].map((x) => (x === "car" ? "Car " : "5")).join("") };
  }
  return { kind: a === b ? "refused" : "lost" };
}
const JOIN_GOALS = [["Car 5", "Get the text Car 5."], ["10", "Get the number 10."], ["quotes", "Find two texts that + cannot join."], ["number", "Find out what happens to a std::string and a number."], ["lost", "Find the line that is accepted but makes no sense."]] as const;

export function JoinLabCpp() {
  const [s, setS] = useState<{ a: Side; b: Side }>({ a: "car", b: "car" });
  const [won, setWon] = useState(new Set<string>());
  const r = join(s.a, s.b);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = join(n.a, n.b);
    setS(n);
    setWon((w) => plus(w, ["value" in x ? x.value : x.kind === "lost" ? "lost" : n.a === n.b ? "quotes" : "number"].filter((g) => JOIN_GOALS.some(([id]) => id === g))));
  };
  const pick = (key: "a" | "b", label: string) => <select className="cv-pick" aria-label={label} value={s[key]} onChange={(e) => change({ [key]: e.target.value as Side })}>{SIDES.map((x) => <option key={x}>{x}</option>)}</select>;
  return (
    <section className="box turn lab" aria-label="Joining lab">
      <div className="head"><span>Joining lab</span>{count(won, JOIN_GOALS)}</div>
      <div className="pad">
        <pre className="codeview"><code>{'std::string car = "Car ";'}</code></pre>
        <div className="line cv-gap"><span>std::cout &lt;&lt;</span>{pick("a", "Left side")}<span>+</span>{pick("b", "Right side")}<span>;</span></div>
        <div className="kept"><span>{r.kind === "refused" ? "Compiler" : "Screen"}</span><pre className="out">{"value" in r ? r.value : r.kind === "refused" ? "error" : "no promise"}</pre></div>
        <p className="lab-says" aria-live="polite">{r.kind === "text" ? `Joined to one text with ${r.value.length} characters. The space inside car counts too.` : r.kind === "number" ? "Two numbers, so + adds them."
          : r.kind === "lost" ? "The compiler accepts this, but nothing is joined and nothing is added. C++ makes no promise about the result. Never write it."
          : s.a === s.b ? "Refused. Two texts in quotes, and neither of them is a std::string. At least one side must be one." : "Refused. A std::string joins only with text or with a character, not with a number."}</p>
        <Goals items={JOIN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Characters and bool: one sign, three meanings ---------- */
export const THINGS = ["7", "'7'", "'A'", "true"] as const;
export type Thing = (typeof THINGS)[number];
export const USES = [
  { name: "Print it", code: (v: string) => `std::cout << ${v};` },
  { name: "Print it with boolalpha", code: (v: string) => `std::cout << std::boolalpha << ${v};` },
  { name: "Print it + 1", code: (v: string) => `std::cout << ${v} + 1;` },
  { name: "Store it + 1 in a char", code: (v: string) => `char next = ${v} + 1;\nstd::cout << next;` },
] as const;
/** What is printed. The number behind a char is its ASCII code. */
export function show(v: Thing, use: number): string {
  const code = v[0] === "'" ? v.charCodeAt(1) : v === "true" ? 1 : Number(v);
  if (use === 2) return String(code + 1);
  if (use === 3) return String.fromCharCode(code + 1);
  return v === "true" ? (use === 1 ? "true" : "1") : v.replace(/'/g, "");
}
const SHOW_GOALS = [["1", "Print a bool and see a 1."], ["true", "Print the word true."], ["8", "Get the number 8."], ["56", "Get 56 out of a 7."], ["B", "Get the letter B."]] as const;

export function CharLabCpp() {
  const [s, setS] = useState<{ v: Thing; use: number }>({ v: "7", use: 0 });
  const [won, setWon] = useState(new Set<string>());
  const out = show(s.v, s.use), hidden = out < " ", char = s.v[0] === "'";
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = show(n.v, n.use);
    setS(n);
    setWon((w) => plus(w, [x === "8" ? n.use === 2 && "8" : SHOW_GOALS.some(([id]) => id === x) && x]));
  };
  return (
    <section className="box turn lab" aria-label="Character lab">
      <div className="head"><span>Character lab</span>{count(won, SHOW_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Value">{THINGS.map((v) => <button key={v} type="button" className="btn mono" aria-pressed={v === s.v} onClick={() => change({ v })}>{v}</button>)}</div>
        <div className="row cv-gap" role="group" aria-label="What to do with it">{USES.map((u, i) => <button key={u.name} type="button" className="btn" aria-pressed={i === s.use} onClick={() => change({ use: i })}>{u.name}</button>)}</div>
        <pre className="codeview cv-gap"><code>{USES[s.use].code(s.v)}</code></pre>
        <div className="kept"><span>Screen</span><pre className="out">{hidden ? "nothing to see" : out}</pre></div>
        <p className="lab-says" aria-live="polite">{s.use === 3 ? (hidden ? `The char now holds the number ${out.charCodeAt(0)}. No visible sign belongs to it.` : `${s.v} has the number ${out.charCodeAt(0) - 1}. One more is ${out.charCodeAt(0)}, and that is the number of ${out}. A char shows the sign.`)
          : s.use === 2 ? (char ? `To calculate, C++ takes the number behind the character. ${s.v} has the number ${Number(out) - 1}.` : s.v === "true" ? "In a calculation, true counts as 1." : "Two numbers, so + adds them.")
          : s.v === "true" ? (s.use ? "boolalpha makes std::cout print a bool as a word." : "Without boolalpha, a bool is printed as 1 or 0.") : `${s.use ? "boolalpha changes only how a bool is printed. " : ""}${char ? "A char is printed as its sign, without the quotes." : "A number is printed as it is."}`}</p>
        <Goals items={SHOW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- auto: the student is the compiler ---------- */
export const KINDS = ["int", "double", "char", "bool", "std::string", "none of these"] as const;
export const AUTOS: readonly { value: string; type: (typeof KINDS)[number]; why: string }[] = [
  { value: "12", type: "int", why: "A whole number is an int." },
  { value: "12.0", type: "double", why: "The point decides, not the value. A number with a point is a double." },
  { value: "'B'", type: "char", why: "Single quotes: one character." },
  { value: "false", type: "bool", why: "true and false are the two values of bool." },
  { value: "guests", type: "int", why: "guests is an int, so its copy is an int too." },
  { value: "guests + 0.5", type: "double", why: "An int plus a double gives a double." },
  { value: 'car + "!"', type: "std::string", why: "car is a std::string, and so is the joined text." },
  { value: '"Car 7"', type: "none of these", why: "Text in quotes alone is not yet a std::string. auto takes an older, simpler type here, which has no size(). For text, write std::string yourself." },
];
export function DeduceCpp() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(new Set<number>());
  const [say, setSay] = useState("You are the compiler. Look only at the value on the right side.");
  const a = AUTOS[n], known = done.has(n);
  const go = (i: number) => { setN(i); setSay(done.has(i) ? AUTOS[i].why : "Which type does x get?"); };
  const answer = (k: (typeof KINDS)[number]) => {
    if (k !== a.type) return setSay(`Not ${k === "none of these" ? "that: one of the five fits" : k}. Look at the signs of the value: quotes, a point, names that you know from above.`);
    setDone((d) => new Set(d).add(n)); setSay(`Right. ${a.why}`);
  };
  return (
    <section className="box turn lab" aria-label="Which type does auto take?">
      <div className="head"><span>Which type does auto take?</span><small className="muted">{done.size} of {AUTOS.length} solved</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a line">{AUTOS.map((x, i) => <button key={x.value} type="button" aria-pressed={i === n} aria-label={`Line ${i + 1}${done.has(i) ? ", solved" : ""}`} onClick={() => go(i)}>{i + 1}{done.has(i) ? " ✓" : ""}</button>)}</div>
        <pre className="codeview"><code>{`int guests = 12;\nstd::string car = "Car 7";\n\nauto x = ${a.value};`}</code></pre>
        <div className="row cv-gap" role="group" aria-label="Type of x">{KINDS.map((k) => <button key={k} type="button" className="btn mono" disabled={known} aria-pressed={known && k === a.type} onClick={() => answer(k)}>{k}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        {known && n < AUTOS.length - 1 && <button type="button" className="btn" onClick={() => go(n + 1)}>Next line</button>}
      </div>
    </section>
  );
}
