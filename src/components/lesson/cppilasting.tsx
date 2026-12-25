"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Intermediate modules "Templates" and "Code that lasts". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };

/* ---------- Function templates: which T does the compiler choose? ---------- */
export const STENCIL_VALUES = [
  { code: "3", type: "int", value: 3 }, { code: "8", type: "int", value: 8 }, { code: "2.5", type: "double", value: 2.5 },
  { code: "1.0", type: "double", value: 1 }, { code: "e", type: "std::string", value: "Edda" }, { code: "r", type: "std::string", value: "Rafael" },
] as const;
export type StencilCode = (typeof STENCIL_VALUES)[number]["code"];
export const STENCIL_NAMED = ["", "int", "double", "std::string"] as const;
export interface Stencil { a: StencilCode; b: StencilCode; named: (typeof STENCIL_NAMED)[number] }
export const stencilProgram = (s: Stencil) => ["#include <iostream>", "#include <string>", "", "template <typename T>", "T bigger(T a, T b) {", "    if (a < b) {", "        return b;", "    }", "    return a;", "}", "",
  "int main() {", '    std::string e = "Edda";', '    std::string r = "Rafael";', `    std::cout << bigger${s.named ? `<${s.named}>` : ""}(${s.a}, ${s.b}) << "\\n";`, "    return 0;", "}"].join("\n");
export type StencilResult = { ok: true; t: string; out: string; lost: boolean } | { ok: false; why: "two" | "convert" };
export function stencil({ a, b, named }: Stencil): StencilResult {
  const x = STENCIL_VALUES.find((v) => v.code === a)!, y = STENCIL_VALUES.find((v) => v.code === b)!;
  const t = named || (x.type === y.type ? x.type : null);
  if (!t) return { ok: false, why: "two" };
  if ((t === "std::string") !== (x.type === "std::string") || (t === "std::string") !== (y.type === "std::string")) return { ok: false, why: "convert" };
  if (t === "std::string") return { ok: true, t, out: String(x.value < y.value ? y.value : x.value), lost: false };
  const conv = (v: number) => (t === "int" ? Math.trunc(v) : v), p = conv(x.value as number), q = conv(y.value as number);
  return { ok: true, t, out: String(p < q ? q : p), lost: conv(x.value as number) !== x.value || conv(y.value as number) !== y.value };
}
const STENCIL_GOALS = [["double", "Let the compiler find double for T by itself."], ["two", "Get a call refused because T would be two types."], ["fixed", "Make a call with an int and a double work."], ["lost", "Lose the part after the decimal point."], ["text", "Get Rafael on the screen."]] as const;
export function StencilLabCpp() {
  const [s, setS] = useState<Stencil>({ a: "3", b: "8", named: "" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Stencil>) => {
    const n = { ...s, ...part }, r = stencil(n), x = STENCIL_VALUES.find((v) => v.code === n.a)!, y = STENCIL_VALUES.find((v) => v.code === n.b)!;
    setS(n);
    if (!r.ok) { if (r.why === "two") add(setWon, "two"); return; }
    if (!n.named && r.t === "double") add(setWon, "double");
    if (x.type !== y.type) add(setWon, "fixed");
    if (r.lost) add(setWon, "lost");
    if (r.out === "Rafael") add(setWon, "text");
  };
  const r = stencil(s);
  const pick = (what: string, key: "a" | "b") => <label>{what} <select className="mono" value={s[key]} onChange={(e) => change({ [key]: e.target.value as StencilCode })}>{STENCIL_VALUES.map((v) => <option key={v.code} value={v.code}>{v.code} ({v.type})</option>)}</select></label>;
  return (
    <section className="box turn lab wide" aria-label="Which type is T?">
      <div className="head"><span>Which type is T?</span>{count(won, STENCIL_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose two values for bigger, and name the type if you want. Before each change, say what T will be.</p>
        <div className="settings">{pick("First value", "a")}{pick("Second value", "b")}
          <label>Type in angle brackets <select className="mono" value={s.named} onChange={(e) => change({ named: e.target.value as Stencil["named"] })}>{STENCIL_NAMED.map((n) => <option key={n} value={n}>{n ? `<${n}>` : "(none: deduce it)"}</option>)}</select></label>
        </div>
        <div className="cif-gap"><CodeView code={stencilProgram(s)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>T is</span><Flap text={r.ok ? r.t : "refused"} /></div><div><span>On the screen</span><Flap text={r.ok ? r.out : "no program"} /></div></div>
        <p className="lab-says" aria-live="polite">{!r.ok ? (r.why === "two" ? "The first value says one type, the second another. T cannot be both, and when deducing, the compiler converts nothing. Name the type in angle brackets."
          : "You named a type, but a value cannot become it: a number is not a text, and a text is not a number.")
          : r.lost ? "With <int>, every value becomes an int before the call. The part after the decimal point is cut off, and the comparison works with what is left."
          : s.named ? `You named ${r.t}, so nothing is deduced. Both values are converted to ${r.t}, as in a normal call.`
          : `Both values are ${r.t}, so T is ${r.t}. The compiler makes bigger for ${r.t}, once.`}</p>
        <Goals items={STENCIL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Class templates: only the members that are called must work ---------- */
export const RECENT_TYPES = { int: ["45", "52", "30"], double: ["-8.5", "-3.0", "-12.0"], "std::string": ['"slow"', '"stop"', '"ok"'], Car: ["Car{4}", "Car{7}", "Car{2}"] } as const;
export type RecentType = keyof typeof RECENT_TYPES;
export const RECENT_CALLS = ["newest", "largest", "total"] as const;
export type RecentCall = (typeof RECENT_CALLS)[number];
export interface RecentChoice { type: RecentType; calls: RecentCall[] }
export const recentProgram = ({ type, calls }: RecentChoice) => ["#include <iostream>", "#include <string>", "#include <vector>", "", "struct Car {", "    int number = 0;", "};", "",
  "template <typename T>", "class Recent {", "public:", "    void add(const T& value) { items_.push_back(value); }", "    std::size_t size() const { return items_.size(); }", "    const T& newest() const { return items_.back(); }",
  "    T largest() const {", "        T best = items_.at(0);", "        for (const T& v : items_) {", "            if (best < v) {", "                best = v;", "            }", "        }", "        return best;", "    }",
  "    T total() const {", "        T sum{};", "        for (const T& v : items_) {", "            sum = sum + v;", "        }", "        return sum;", "    }", "", "private:", "    std::vector<T> items_;", "};", "",
  "int main() {", `    Recent<${type}> r;`, ...RECENT_TYPES[type].map((v) => `    r.add(${v});`), '    std::cout << r.size() << " values\\n";',
  ...RECENT_CALLS.filter((c) => calls.includes(c)).map((c) => `    std::cout << r.${c}()${type === "Car" ? ".number" : ""} << "\\n";`), "    return 0;", "}"].join("\n");
const RECENT_OUT: Record<Exclude<RecentType, "Car">, Record<RecentCall, string>> = {
  int: { newest: "30", largest: "52", total: "127" }, double: { newest: "-12", largest: "-3", total: "-23.5" }, "std::string": { newest: "ok", largest: "stop", total: "slowstopok" },
};
/** null: the compiler refuses, because a called member needs < or + for Car. */
export function recentResult({ type, calls }: RecentChoice): { refused: RecentCall[] } | { refused: null; out: string } {
  if (type === "Car") {
    const bad = calls.filter((c) => c !== "newest");
    return bad.length ? { refused: bad } : { refused: null, out: ["3 values", ...(calls.includes("newest") ? ["2"] : [])].join("\n") };
  }
  return { refused: null, out: ["3 values", ...RECENT_CALLS.filter((c) => calls.includes(c)).map((c) => RECENT_OUT[type][c])].join("\n") };
}
const RECENT_GOALS = [["all-text", "Call all three members on a Recent of texts."], ["car-ok", "Make a Recent<Car> work, with at least one call."], ["car-no", "Get a Recent<Car> refused."], ["join", "Get a total that is not a number."]] as const;
export function RecentLabCpp() {
  const [c, setC] = useState<RecentChoice>({ type: "int", calls: ["newest"] });
  const [won, setWon] = useState<Won>(new Set());
  const change = (n: RecentChoice) => {
    const r = recentResult(n);
    setC(n);
    if (r.refused) { add(setWon, "car-no"); return; }
    if (n.type === "std::string" && n.calls.length === 3) add(setWon, "all-text");
    if (n.type === "std::string" && n.calls.includes("total")) add(setWon, "join");
    if (n.type === "Car" && n.calls.length) add(setWon, "car-ok");
  };
  const r = recentResult(c);
  const toggle = (call: RecentCall) => change({ ...c, calls: c.calls.includes(call) ? c.calls.filter((x) => x !== call) : [...c.calls, call] });
  return (
    <section className="box turn lab wide" aria-label="Which members must work?">
      <div className="head"><span>Which members must work?</span>{count(won, RECENT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what fills the gap of Recent, and which members main calls. largest needs a &lt; for T, total needs a +.</p>
        <div className="settings"><label>Recent&lt;T&gt; with T = <select className="mono" value={c.type} onChange={(e) => change({ ...c, type: e.target.value as RecentType })}>{Object.keys(RECENT_TYPES).map((t) => <option key={t}>{t}</option>)}</select></label></div>
        <div className="row cif-gap" role="group" aria-label="Calls in main">{RECENT_CALLS.map((call) => <button key={call} type="button" className="btn" aria-pressed={c.calls.includes(call)} onClick={() => toggle(call)}>r.{call}(): {c.calls.includes(call) ? "called" : "not called"}</button>)}</div>
        <div className="cif-gap"><CodeView code={recentProgram(c)} language="cpp" label="Your program" /></div>
        <pre className="out cif-gap" role="group" aria-label="What happens">{r.refused ? `error: no match for 'operator${r.refused[0] === "largest" ? "<" : "+"}' (operand types are 'Car' and ...)` : r.out}</pre>
        <p className="lab-says" aria-live="polite">{r.refused ? `The class Recent<Car> itself is fine. But main calls ${r.refused.join(" and ")}, so the compiler makes ${r.refused.length > 1 ? "their bodies" : "its body"} for Car, and a Car has no ${r.refused.map((x) => (x === "largest" ? "<" : "+")).join(" and no ")}.`
          : c.type === "Car" ? "Recent<Car> works: add, size and newest need nothing special from a Car. largest and total exist in the pattern, but nobody calls them, so their bodies are never made for Car."
          : c.type === "std::string" && c.calls.includes("total") ? "For texts, + joins. So total is a long text without spaces, and sum{} started as an empty text." : `Every member that main calls works for ${c.type}.`}</p>
        <Goals items={RECENT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Concepts: yes or no for a type ---------- */
export const CONCEPT_TYPES = ["int", "double", "std::string", "Car", "Cabin"] as const;
export const CONCEPT_NAMES = ["std::integral", "std::floating_point", "Number", "std::equality_comparable", "std::totally_ordered", "Numbered"] as const;
export type ConceptType = (typeof CONCEPT_TYPES)[number];
export type ConceptName = (typeof CONCEPT_NAMES)[number];
export const CONCEPT_TABLE: Record<ConceptName, ConceptType[]> = {
  "std::integral": ["int"], "std::floating_point": ["double"], Number: ["int", "double"],
  "std::equality_comparable": ["int", "double", "std::string", "Cabin"], "std::totally_ordered": ["int", "double", "std::string"], Numbered: ["Cabin"],
};
export const conceptAnswer = (c: ConceptName, t: ConceptType) => CONCEPT_TABLE[c].includes(t);
export const CONCEPT_HEADER = ["#include <concepts>", "#include <iostream>", "#include <string>", "", "struct Car {", "    int number = 0;", "};", "", "class Cabin {", "public:", "    int number() const { return number_; }",
  "    bool operator==(const Cabin& other) const { return number_ == other.number_; }", "", "private:", "    int number_ = 4;", "};", "",
  "template <typename T>", "concept Number = std::integral<T> || std::floating_point<T>;", "", "template <typename T>", "concept Numbered = requires(const T& x) {", "    x.number();", "};", ""].join("\n");
export const conceptProgram = (c: ConceptName, t: ConceptType) => `${CONCEPT_HEADER}\nint main() {\n    std::cout << ${c}<${t}> << "\\n";\n    return 0;\n}`;
const CONCEPT_SAY: Record<ConceptName, string> = {
  "std::integral": "Whole number types only.", "std::floating_point": "Types for numbers with a decimal point.", Number: "Your own rule: integral or floating point.",
  "std::equality_comparable": "Types whose values can be compared with == and !=.", "std::totally_ordered": "Types whose values can be compared with <, >, <= and >=.", Numbered: "Your list of wishes: x.number() must compile.",
};
const CONCEPT_GOALS = [["decimal", "Find a type that is a Number, but not integral."], ["equal-only", "Find a type with == but without <."], ["nothing", "Find the type that says no to all six rules (try them all)."], ["wish", "Find the only type with a function number()."]] as const;
export function ConceptLabCpp() {
  const [c, setC] = useState<ConceptName>("std::integral");
  const [t, setT] = useState<ConceptType>("int");
  const [asked, setAsked] = useState<Set<string>>(new Set());
  const [won, setWon] = useState<Won>(new Set());
  const ask = (nc: ConceptName, nt: ConceptType) => {
    setC(nc); setT(nt);
    const now = new Set(asked).add(`${nc}|${nt}`);
    setAsked(now);
    if (nt === "double" && conceptAnswer("Number", nt) && now.has(`Number|double`) && now.has("std::integral|double")) add(setWon, "decimal");
    if (nt === "Cabin" && now.has("std::equality_comparable|Cabin") && now.has("std::totally_ordered|Cabin")) add(setWon, "equal-only");
    if (CONCEPT_NAMES.every((n) => now.has(`${n}|Car`))) add(setWon, "nothing");
    if (nc === "Numbered" && conceptAnswer(nc, nt)) add(setWon, "wish");
  };
  const yes = conceptAnswer(c, t);
  return (
    <section className="box turn lab wide" aria-label="Does the type fit the rule?">
      <div className="head"><span>Does the type fit the rule?</span>{count(won, CONCEPT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a rule and a type. Say yes or no before you look. The compiler answers before the program even runs.</p>
        <div className="settings">
          <label>Rule <select className="mono" value={c} onChange={(e) => ask(e.target.value as ConceptName, t)}>{CONCEPT_NAMES.map((n) => <option key={n}>{n}</option>)}</select></label>
          <label>Type <select className="mono" value={t} onChange={(e) => ask(c, e.target.value as ConceptType)}>{CONCEPT_TYPES.map((n) => <option key={n}>{n}</option>)}</select></label>
        </div>
        <div className="cif-gap"><CodeView code={`struct Car { int number = 0; };      // nothing else\nclass Cabin { number(), == };      // no <\n\nstd::cout << ${c}<${t}> << "\\n";`} language="cpp" label="The question" /></div>
        <div className="two-places cif-gap"><div><span>Answer</span><Flap text={yes ? "yes (1)" : "no (0)"} /></div><div><span>Asked so far</span><Flap text={String(asked.size)} /></div></div>
        <p className="lab-says" aria-live="polite">{CONCEPT_SAY[c]} {yes ? `${t} fits, so a template with this rule accepts it.` : `${t} does not fit, so a call with it is refused at the call.`}</p>
        <Goals items={CONCEPT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Testing: which tests catch which wrong version? ---------- */
export type Fee = number | "refused";
export interface FeeCase { age: number; evening: boolean }
export const FEE_CASES: FeeCase[] = [3, 5, 6, 10, 15, 16, 30].flatMap((age) => [{ age, evening: false }, { age, evening: true }]).concat([{ age: -1, evening: false }]);
export const FEE_VERSIONS = {
  right: { say: "the right version", code: "    if (age < 0) {\n        throw std::invalid_argument(\"age\");\n    }\n    if (age < 6) {\n        return 0;\n    }\n    if (age < 16) {\n        return 10;\n    }\n    if (evening) {\n        return 15;\n    }\n    return 20;" },
  six: { say: "age <= 6 is free", code: "    if (age < 0) {\n        throw std::invalid_argument(\"age\");\n    }\n    if (age <= 6) {\n        return 0;\n    }\n    if (age < 16) {\n        return 10;\n    }\n    if (evening) {\n        return 15;\n    }\n    return 20;" },
  sixteen: { say: "age <= 16 pays 10", code: "    if (age < 0) {\n        throw std::invalid_argument(\"age\");\n    }\n    if (age < 6) {\n        return 0;\n    }\n    if (age <= 16) {\n        return 10;\n    }\n    if (evening) {\n        return 15;\n    }\n    return 20;" },
  order: { say: "the evening is checked before the children", code: "    if (age < 0) {\n        throw std::invalid_argument(\"age\");\n    }\n    if (age < 6) {\n        return 0;\n    }\n    if (evening) {\n        return 15;\n    }\n    if (age < 16) {\n        return 10;\n    }\n    return 20;" },
  negative: { say: "a negative age is not refused", code: "    if (age < 6) {\n        return 0;\n    }\n    if (age < 16) {\n        return 10;\n    }\n    if (evening) {\n        return 15;\n    }\n    return 20;" },
  evening: { say: "the evening price is forgotten", code: "    if (age < 0) {\n        throw std::invalid_argument(\"age\");\n    }\n    if (age < 6) {\n        return 0;\n    }\n    if (age < 16) {\n        return 10;\n    }\n    return 20;" },
} as const;
export type FeeVersion = keyof typeof FEE_VERSIONS;
export const WRONG_VERSIONS = (Object.keys(FEE_VERSIONS) as FeeVersion[]).filter((v) => v !== "right");
export function fee(version: FeeVersion, { age, evening }: FeeCase): Fee {
  if (age < 0 && version !== "negative") return "refused";
  if (version === "six" ? age <= 6 : age < 6) return 0;
  if (version === "order" && evening) return 15;
  if (version === "sixteen" ? age <= 16 : age < 16) return 10;
  if (evening && version !== "evening") return 15;
  return 20;
}
export const caseName = (c: FeeCase) => `fee(${c.age}, ${c.evening ? "evening" : "day"})`;
/** The wrong versions that at least one of the chosen tests catches. */
export const caught = (tests: FeeCase[]) => WRONG_VERSIONS.filter((v) => tests.some((c) => fee(v, c) !== fee("right", c)));
const MUTANT_GOALS = [["sixteen", "Catch Kofi's version: age <= 16."], ["useless", "Choose a test that catches no wrong version at all."], ["two", "Catch two wrong versions with one single test."], ["all", "Catch all five wrong versions."], ["three", "Catch all five with only three tests."]] as const;
export function MutantLabCpp() {
  const [chosen, setChosen] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const toggle = (i: number) => {
    const n = chosen.includes(i) ? chosen.filter((x) => x !== i) : [...chosen, i];
    setChosen(n); setLast(i);
    const tests = n.map((x) => FEE_CASES[x]), got = caught(tests), alone = caught([FEE_CASES[i]]);
    if (got.includes("sixteen")) add(setWon, "sixteen");
    if (!n.includes(i)) return;
    if (alone.length === 0) add(setWon, "useless");
    if (alone.length >= 2) add(setWon, "two");
    if (got.length === WRONG_VERSIONS.length) add(setWon, "all");
    if (got.length === WRONG_VERSIONS.length && n.length <= 3) add(setWon, "three");
  };
  const tests = chosen.map((x) => FEE_CASES[x]), got = caught(tests);
  const lastCase = last === null ? null : FEE_CASES[last], lastAlone = lastCase ? caught([lastCase]) : [];
  const show = (f: Fee) => (f === "refused" ? "refused" : String(f));
  return (
    <section className="box turn lab wide" aria-label="Which tests catch which mistake?">
      <div className="head"><span>Which tests catch which mistake?</span>{count(won, MUTANT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Five wrong versions of fee are hidden behind the right one. Each test checks one call against the rule. Choose tests, and see which wrong versions they catch.</p>
        <div className="row" role="group" aria-label="Tests">{FEE_CASES.map((c, i) => <button key={caseName(c)} type="button" className="btn mono" aria-pressed={chosen.includes(i)} onClick={() => toggle(i)}>{caseName(c)} = {show(fee("right", c))}</button>)}</div>
        <ul className="goals-list cif-gap" aria-label="Wrong versions">{WRONG_VERSIONS.map((v) => <li key={v} className={got.includes(v) ? "won" : ""}>{FEE_VERSIONS[v].say}: {got.includes(v) ? "caught" : "not caught"}</li>)}</ul>
        <p className="lab-says" aria-live="polite">{!lastCase ? "No test yet. Which ages are worth a test? Think of the borders."
          : `${caseName(lastCase)} ${lastAlone.length ? `catches: ${lastAlone.map((v) => FEE_VERSIONS[v].say).join("; ")}.` : "catches nothing: every wrong version gives the right answer here."} ${chosen.length} tests chosen, ${got.length} of ${WRONG_VERSIONS.length} caught.`}</p>
        <Goals items={MUTANT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Debugging: shrink the input, and keep the bug ---------- */
export const NIGHT = [45, 52, 38, 30, 25, 20, 18, 15, 12, 10, 8, 9, 7, 6, 5, 4];
/** Kofi's version: a run is compared only when a strong wind ends it. */
export function calmBuggy(wind: number[]) {
  let best = 0, run = 0;
  for (const w of wind) { if (w < 40) run++; else { if (run > best) best = run; run = 0; } }
  return best;
}
export function calmRight(wind: number[]) {
  let best = 0, run = 0;
  for (const w of wind) { run = w < 40 ? run + 1 : 0; if (run > best) best = run; }
  return best;
}
export type ShrinkStep = "first" | "second" | "drop-first" | "drop-last";
export function shrink(wind: number[], step: ShrinkStep) {
  const half = Math.ceil(wind.length / 2);
  return step === "first" ? wind.slice(0, half) : step === "second" ? wind.slice(wind.length - half) : step === "drop-first" ? wind.slice(1) : wind.slice(0, -1);
}
const SHRINK_STEPS: [ShrinkStep, string][] = [["first", "Keep the first half"], ["second", "Keep the second half"], ["drop-first", "Remove the first reading"], ["drop-last", "Remove the last reading"]];
const SHRINK_GOALS = [["eight", "Shrink the night to 8 readings, and keep the bug."], ["lost", "Make a step after which the bug is gone, and go back."], ["four", "Shrink to 4 readings or fewer, with the bug."], ["one", "Find a single reading that shows the bug."]] as const;
export function ShrinkLabCpp() {
  const [history, setHistory] = useState<number[][]>([NIGHT]);
  const [won, setWon] = useState<Won>(new Set());
  const now = history[history.length - 1], shows = (w: number[]) => calmBuggy(w) !== calmRight(w);
  const step = (s: ShrinkStep) => {
    const n = shrink(now, s);
    if (!n.length || n.length === now.length) return;
    setHistory([...history, n]);
    if (!shows(n)) { add(setWon, "lost"); return; }
    if (n.length <= 8) add(setWon, "eight");
    if (n.length <= 4) add(setWon, "four");
    if (n.length === 1) add(setWon, "one");
  };
  const bug = shows(now);
  return (
    <section className="box turn lab wide" aria-label="Shrink the night">
      <div className="head"><span>Shrink the night</span>{count(won, SHRINK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">These are last night's readings. Make them smaller, step by step. Keep only steps after which the bug still shows.</p>
        <pre className="out mono" role="group" aria-label="The readings now">{`{${now.join(", ")}}`}</pre>
        <div className="row cif-gap" role="group" aria-label="Steps">{SHRINK_STEPS.map(([s, say]) => <button key={s} type="button" className="btn" disabled={now.length < 2} onClick={() => step(s)}>{say}</button>)}
          <button type="button" className="btn" disabled={history.length < 2} onClick={() => setHistory(history.slice(0, -1))}>Go back one step</button></div>
        <div className="two-places three cif-gap"><div><span>longest_calm gives</span><Flap text={String(calmBuggy(now))} /></div><div><span>The right answer</span><Flap text={String(calmRight(now))} /></div><div><span>Readings</span><Flap text={String(now.length)} /></div></div>
        <p className="lab-says" aria-live="polite">{bug ? (now.length === 1 ? "One reading, and still wrong. Now you can follow every step of the function in your head." : `The bug still shows with ${now.length} readings. Can you remove more?`)
          : "The bug is gone. That is useful too: the cause was in the part that you removed. Go back one step, and try another one."}</p>
        <Goals items={SHRINK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Undefined behaviour: which tool reports which mistake? ---------- */
export const UB_MISTAKES = {
  outside: { say: "wind[3] in a vector of 3", body: "    std::vector<int> wind = {35, 62, 18};\n    std::size_t i = wind.size();\n    std::cout << wind[i] << \"\\n\";" },
  overflow: { say: "an int sum that is too big", body: "    int a = 2000000000;\n    int b = 500000000;\n    int total = a + b;\n    std::cout << total << \"\\n\";" },
  divide: { say: "a division by 0", body: "    std::vector<int> wind;\n    int total = 0;\n    int count = static_cast<int>(wind.size());\n    std::cout << total / count << \"\\n\";" },
  gone: { say: "a reference after push_back", body: "    std::vector<int> wind = {35};\n    const int& first = wind[0];\n    wind.push_back(62);\n    std::cout << first << \"\\n\";" },
  novalue: { say: "a variable without a value", body: "    int total;\n    for (int i = 1; i <= 3; i++) {\n        total += i;\n    }\n    std::cout << total << \"\\n\";" },
  at: { say: "wind.at(3) in a vector of 3", body: "    std::vector<int> wind = {35, 62, 18};\n    try {\n        int w = wind.at(3);\n        std::cout << w << \"\\n\";\n    } catch (const std::out_of_range&) {\n        std::cout << \"no reading\\n\";\n    }" },
} as const;
export type UbMistake = keyof typeof UB_MISTAKES;
export const UB_TOOLS = { none: [], asan: ["address"], ubsan: ["undefined"], both: ["address", "undefined"] } as const;
export type UbTools = keyof typeof UB_TOOLS;
export const ubProgram = (m: UbMistake) => `#include <iostream>\n#include <stdexcept>\n#include <vector>\n\nint main() {\n${UB_MISTAKES[m].body}\n    return 0;\n}`;
/** asan / ubsan: the tool names the cause. crash: ASan only reports that the program crashed. silent: nothing is reported. defined: no undefined behaviour at all. */
export type UbReport = "asan" | "ubsan" | "crash" | "silent" | "defined";
export function ubReport(m: UbMistake, tools: UbTools): UbReport {
  const asan = tools === "asan" || tools === "both", ubsan = tools === "ubsan" || tools === "both";
  if (m === "at") return "defined";
  if ((m === "outside" || m === "gone") && asan) return "asan";
  if ((m === "overflow" || m === "divide") && ubsan) return "ubsan";
  if (m === "divide" && asan) return "crash";
  return "silent";
}
const UB_SAY: Record<UbReport, string> = {
  asan: "AddressSanitizer stops the program and names the kind of memory mistake and the line.",
  ubsan: "UBSan reports the operation, with the line and the values.",
  crash: "AddressSanitizer only sees that the program crashed. It does not see the division that caused it. UBSan would.",
  silent: "Nothing is reported. C++ makes no promise about what this run does, and nothing on the screen can be trusted.",
  defined: "No undefined behaviour here: at() checks, throws std::out_of_range, and the catch handles it. Every tool stays quiet, because nothing is wrong.",
};
const UB_TOOL_NAMES: Record<UbTools, string> = { none: "no tool", asan: "AddressSanitizer only", ubsan: "UBSan only", both: "both (as on Loopwise)" };
const UB_GOALS = [["asan", "Find a mistake that only AddressSanitizer reports."], ["ubsan", "Find a mistake that only UBSan reports."], ["unseen", "Find a mistake that no tool reports, even with both on."], ["defined", "Find the line that is not a mistake at all."]] as const;
export function SanitizerLabCpp() {
  const [m, setM] = useState<UbMistake>("outside");
  const [tools, setTools] = useState<UbTools>("both");
  const [won, setWon] = useState<Won>(new Set());
  const change = (nm: UbMistake, nt: UbTools) => {
    setM(nm); setTools(nt);
    const r = ubReport(nm, nt);
    if (r === "asan" && ubReport(nm, "ubsan") === "silent" && nt !== "both") add(setWon, "asan");
    if (r === "ubsan" && ubReport(nm, "asan") !== "asan" && nt !== "both") add(setWon, "ubsan");
    if (r === "silent" && nt === "both") add(setWon, "unseen");
    if (r === "defined") add(setWon, "defined");
  };
  const r = ubReport(m, tools);
  return (
    <section className="box turn lab wide" aria-label="Which tool sees it?">
      <div className="head"><span>Which tool sees it?</span>{count(won, UB_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a line and the tools that are switched on. Predict who will report it before you look.</p>
        <div className="settings">
          <label>The line <select value={m} onChange={(e) => change(e.target.value as UbMistake, tools)}>{(Object.keys(UB_MISTAKES) as UbMistake[]).map((k) => <option key={k} value={k}>{UB_MISTAKES[k].say}</option>)}</select></label>
          <label>Tools <select value={tools} onChange={(e) => change(m, e.target.value as UbTools)}>{(Object.keys(UB_TOOLS) as UbTools[]).map((k) => <option key={k} value={k}>{UB_TOOL_NAMES[k]}</option>)}</select></label>
        </div>
        <div className="cif-gap"><CodeView code={ubProgram(m)} language="cpp" label="The program" /></div>
        <div className="kept cif-gap"><span>Reported by</span><Flap text={r === "asan" ? "AddressSanitizer" : r === "ubsan" ? "UBSan" : r === "crash" ? "ASan: a crash" : r === "defined" ? "nobody: defined" : "nobody"} /></div>
        <p className="lab-says" aria-live="polite">{UB_SAY[r]}</p>
        <Goals items={UB_GOALS} won={won} />
      </div>
    </section>
  );
}
