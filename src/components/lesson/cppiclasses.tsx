"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Intermediate module "Classes". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };
const BOARD = ["    bool board(int count) {", "        if (count < 1 || guests_ + count > seats_) {", "            return false;", "        }", "        guests_ += count;", "        return true;", "    }"];

/* ---------- Your first class: who may touch what? ---------- */
export const KEYWORDS = ["class", "struct"] as const;
export const LABELS = { none: "no labels at all", all: "public: at the top", split: "public: above the functions, private: above the data" } as const;
export type Labels = keyof typeof LABELS;
export const ACCESS_LINES = ["c.board(3);", "c.leave(7);", "c.board(9);", "c.guests_ = -5;"] as const;
export interface Access { keyword: (typeof KEYWORDS)[number]; labels: Labels; line: (typeof ACCESS_LINES)[number] }
export const accessProgram = (a: Access) => ["#include <iostream>", "", `${a.keyword} Cabin {`, ...(a.labels === "none" ? [] : ["public:"]), ...BOARD,
  "    bool leave(int count) {", "        if (count < 1 || count > guests_) {", "            return false;", "        }", "        guests_ -= count;", "        return true;", "    }",
  "    int guests() {", "        return guests_;", "    }", ...(a.labels === "split" ? ["", "private:"] : []), "    int guests_ = 0;", "    int seats_ = 8;", "};", "",
  "int main() {", "    Cabin c;", "    c.board(2);", `    ${a.line}`, '    std::cout << c.guests() << " guests\\n";', "    return 0;", "}"].join("\n");
/** What the compiler refuses first, or the number of guests that the program prints. */
export function accessResult({ keyword, labels, line }: Access): { refused: "board" | "guests_" } | { out: number } {
  const functions = labels !== "none" || keyword === "struct", data = labels === "all" || (labels === "none" && keyword === "struct");
  if (!functions) return { refused: "board" };
  if (line === "c.guests_ = -5;") return data ? { out: -5 } : { refused: "guests_" };
  return { out: line === "c.board(3);" ? 5 : 2 };
}
const ACCESS_GOALS = [["broken", "Make the cabin show -5 guests again."], ["guard", "Let the compiler refuse the line with guests_."], ["refuse", "Let the cabin itself refuse an order."],
  ["locked", "Lock away even the functions, so that main can do nothing."], ["struct", "Protect the data, with the word struct."]] as const;
export function AccessLabCpp() {
  const [a, setA] = useState<Access>({ keyword: "struct", labels: "none", line: "c.guests_ = -5;" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Access>) => {
    const n = { ...a, ...part }, r = accessResult(n);
    setA(n);
    if ("refused" in r) add(setWon, r.refused === "board" ? "locked" : n.keyword === "struct" ? "struct" : "guard");
    else add(setWon, r.out === -5 ? "broken" : r.out === 2 ? "refuse" : null);
  };
  const r = accessResult(a);
  return (
    <section className="box turn lab wide" aria-label="Who may touch what?">
      <div className="head"><span>Who may touch what?</span>{count(won, ACCESS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Build the cabin and choose what main does after two guests board. Say the result before you look.</p>
        <div className="settings">
          <label>The type begins with <select className="mono" value={a.keyword} onChange={(e) => change({ keyword: e.target.value as Access["keyword"] })}>{KEYWORDS.map((k) => <option key={k}>{k}</option>)}</select></label>
          <label>Labels <select value={a.labels} onChange={(e) => change({ labels: e.target.value as Labels })}>{(Object.keys(LABELS) as Labels[]).map((l) => <option key={l} value={l}>{LABELS[l]}</option>)}</select></label>
          <label>The third line of main <select className="mono" value={a.line} onChange={(e) => change({ line: e.target.value as Access["line"] })}>{ACCESS_LINES.map((l) => <option key={l}>{l}</option>)}</select></label>
        </div>
        <div className="cif-gap"><CodeView code={accessProgram(a)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>Compiler</span><Flap text={"refused" in r ? "refuses" : "is content"} /></div><div><span>On the screen</span><Flap text={"refused" in r ? "no program" : `${r.out} guests`} /></div></div>
        <p className="lab-says" aria-live="polite">{"refused" in r ? (r.refused === "board" ? "In a class, everything before the first label is private, the functions too. Now main cannot even let a guest board. A class with nothing public is useless."
          : `guests_ is private, so only the member functions may touch it. The compiler stops the line in main.${a.keyword === "struct" ? " A struct can protect its data too: only the default is different." : ""}`)
          : r.out === -5 ? "Everything is public, so main writes -5 directly into the member. board and leave check, but nobody has to call them."
          : r.out === 2 ? "The cabin refuses: the order would break its rule, so board or leave gives back false and changes nothing."
          : "5 guests fit into 8 seats. The order passes the check in board."}</p>
        <Goals items={ACCESS_GOALS} won={won} />
      </div>
    </section>
  );
}


/* ---------- Constructors: which line can make a cabin? ---------- */
export const ONES = { off: "no constructor with one value", on: "Cabin(int number)", explicit: "explicit Cabin(int number)" } as const;
export const MAKE_LINES = ["Cabin a;", "Cabin a(4, 40);", "Cabin a{4, 40};", "Cabin a(4);", "Cabin a = 4;"] as const;
export interface Make { two: boolean; one: keyof typeof ONES; line: (typeof MAKE_LINES)[number] }
export const makeProgram = (m: Make) => ["#include <iostream>", "", "class Cabin {", "public:", ...(m.one === "off" ? [] : [`    ${ONES[m.one]} : number_(number) {}`]),
  ...(m.two ? ["    Cabin(int number, int seats) : number_(number), seats_(seats) {}"] : []), "", "    int number() {", "        return number_;", "    }", "    int seats() {", "        return seats_;", "    }", "",
  "private:", "    int number_ = 0;", "    int seats_ = 8;", "};", "", "int main() {", `    ${m.line}`, '    std::cout << "Cabin " << a.number() << ": " << a.seats() << " seats\\n";', "    return 0;", "}"].join("\n");
/** The number and seats of the cabin, or null if the compiler refuses the line. */
export function makeResult({ two, one, line }: Make): [number, number] | null {
  if (line === "Cabin a;") return !two && one === "off" ? [0, 8] : null;
  if (line === "Cabin a(4, 40);" || line === "Cabin a{4, 40};") return two ? [4, 40] : null;
  if (line === "Cabin a(4);") return one !== "off" ? [4, 8] : null;
  return one === "on" ? [4, 8] : null;
}
const MAKE_GOALS = [["empty", "Make a cabin with no values at all."], ["gone", "Let the compiler refuse Cabin a;"], ["big", "Make cabin 4 with 40 seats."],
  ["silent", "Let the plain number 4 turn into a cabin."], ["stopped", "Stop that with explicit."]] as const;
function makeSays(m: Make, r: [number, number] | null) {
  if (m.line === "Cabin a;") return r ? "Without a constructor of its own, the compiler makes an empty one. The cabin has the number 0, and nobody chose it." : "The class has a constructor of its own, so the compiler no longer makes the empty one. A cabin without values cannot be written.";
  if (m.line !== "Cabin a(4);" && m.line !== "Cabin a = 4;") return r ? "The constructor with two values runs. The cabin is complete from its first moment." : "No constructor takes two values. The members are private, so no list from outside may fill them either.";
  if (!r) return m.one === "explicit" ? "explicit forbids the silent conversion. Cabin a(4) still works, because it names the constructor on purpose." : "No constructor takes one value, so a single number cannot make a cabin.";
  return m.line === "Cabin a = 4;" ? "The number 4 silently turned into a cabin. Here you wanted it. In a call such as report(wind), you would not notice it." : "The constructor with one value runs. seats_ keeps its first value from the class: 8.";
}
export function MakeLabCpp() {
  const [m, setM] = useState<Make>({ two: false, one: "off", line: "Cabin a;" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Make>) => {
    const n = { ...m, ...part }, r = makeResult(n);
    setM(n);
    if (n.line === "Cabin a;") add(setWon, r ? "empty" : "gone");
    else if (r && r[1] === 40) add(setWon, "big");
    else if (n.line === "Cabin a = 4;") add(setWon, r ? "silent" : n.one === "explicit" ? "stopped" : null);
  };
  const r = makeResult(m);
  return (
    <section className="box turn lab wide" aria-label="Which line can make a cabin?">
      <div className="head"><span>Which line can make a cabin?</span>{count(won, MAKE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the constructors of the class and the line that makes the cabin. Say what happens before you look.</p>
        <div className="settings">
          <label>Constructor with one value <select className="mono" value={m.one} onChange={(e) => change({ one: e.target.value as Make["one"] })}>{(Object.keys(ONES) as Make["one"][]).map((o) => <option key={o} value={o}>{ONES[o]}</option>)}</select></label>
          <label>The line in main <select className="mono" value={m.line} onChange={(e) => change({ line: e.target.value as Make["line"] })}>{MAKE_LINES.map((l) => <option key={l}>{l}</option>)}</select></label>
        </div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={m.two} onClick={() => change({ two: !m.two })}>Cabin(int number, int seats): {m.two ? "yes" : "no"}</button></div>
        <div className="cif-gap"><CodeView code={makeProgram(m)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>Compiler</span><Flap text={r ? "is content" : "refuses"} /></div><div><span>On the screen</span><Flap text={r ? `Cabin ${r[0]}: ${r[1]} seats` : "no program"} /></div></div>
        <p className="lab-says" aria-live="polite">{makeSays(m, r)}</p>
        <Goals items={MAKE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- const member functions: who may call what? ---------- */
export const PARAMS = ["const Cabin& c", "Cabin& c", "Cabin c"] as const;
export const ACTIONS = { read: ["read the number", '    std::cout << "Cabin " << c.number() << "\\n";'], board: ["let 2 guests board", "    c.board(2);"] } as const;
export interface Pledge { number: boolean; board: boolean; param: (typeof PARAMS)[number]; action: keyof typeof ACTIONS }
export const promiseProgram = (p: Pledge) => ["#include <iostream>", "", "class Cabin {", "public:", "    explicit Cabin(int number) : number_(number) {}", "",
  `    void board(int count)${p.board ? " const" : ""} {`, "        guests_ += count;", "    }", `    int number()${p.number ? " const" : ""} {`, "        return number_;", "    }",
  "    int guests() const {", "        return guests_;", "    }", "", "private:", "    int number_ = 0;", "    int guests_ = 0;", "};", "",
  `void report(${p.param}) {`, ACTIONS[p.action][1], "}", "", "int main() {", "    Cabin c(4);", "    report(c);", '    std::cout << c.guests() << " guests\\n";', "    return 0;", "}"].join("\n");
/** What the compiler refuses, or what the program prints. */
export function promiseResult(p: Pledge): { refused: "body" | "call" } | { out: string } {
  if (p.board) return { refused: "body" };
  if (p.param === PARAMS[0] && (p.action === "board" || !p.number)) return { refused: "call" };
  return { out: p.action === "read" ? "Cabin 4\n0 guests" : `${p.param === PARAMS[1] ? 2 : 0} guests` };
}
const PROMISE_GOALS = [["discard", "Get the message: discards qualifiers."], ["promise", "Read the number through a const reference."], ["lie", "Let a function promise too much, so that its own body is refused."],
  ["copy", "Let report change a cabin, without main noticing it."], ["change", "Let report change the cabin of main."]] as const;
export function PromiseLabCpp() {
  const [p, setP] = useState<Pledge>({ number: false, board: false, param: PARAMS[0], action: "read" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Pledge>) => {
    const n = { ...p, ...part }, r = promiseResult(n);
    setP(n);
    if ("refused" in r) add(setWon, r.refused === "body" ? "lie" : "discard");
    else if (n.action === "read") add(setWon, n.param === PARAMS[0] ? "promise" : null);
    else add(setWon, n.param === PARAMS[1] ? "change" : "copy");
  };
  const r = promiseResult(p);
  const toggle = (key: "number" | "board", name: string) => <button type="button" className="btn mono" aria-pressed={p[key]} onClick={() => change({ [key]: !p[key] })}>{name}(){p[key] ? " const" : ""}</button>;
  return (
    <section className="box turn lab wide" aria-label="Who may call what?">
      <div className="head"><span>Who may call what?</span>{count(won, PROMISE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Decide which member functions promise not to change the cabin, and how report gets it. Say what happens before you look.</p>
        <div className="row" role="group" aria-label="Promises in the class">{toggle("number", "number")}{toggle("board", "board")}</div>
        <div className="settings cif-gap">
          <label>report takes <select className="mono" value={p.param} onChange={(e) => change({ param: e.target.value as Pledge["param"] })}>{PARAMS.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>and does <select value={p.action} onChange={(e) => change({ action: e.target.value as Pledge["action"] })}>{(Object.keys(ACTIONS) as Pledge["action"][]).map((a) => <option key={a} value={a}>{ACTIONS[a][0]}</option>)}</select></label>
        </div>
        <div className="cif-gap"><CodeView code={promiseProgram(p)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>Compiler</span><Flap text={"refused" in r ? "refuses" : "is content"} /></div><div><span>On the screen</span><Flap text={"refused" in r ? "no program" : r.out.split("\n").join(", ")} /></div></div>
        <p className="lab-says" aria-live="polite">{"refused" in r ? (r.refused === "body" ? "board promises not to change the cabin, and then adds guests. The compiler refuses the body of board itself, before it even looks at report."
          : p.action === "board" ? "A const reference is a window: report may look, but board changes the cabin. No promise can make that allowed." : "number() only reads, but its first line does not say so. The compiler sees a call that might change a const cabin, and refuses: discards qualifiers.")
          : p.action === "read" ? (p.param === PARAMS[0] ? "number() promises, so the call through the window is allowed. report can read, and it can never change the cabin." : p.param === PARAMS[1] ? "It works, but report could change the cabin, and its first line says so. A reader must check the body to know." : "It works, but the whole cabin is copied for one number. A const reference does the same without the copy.")
          : p.param === PARAMS[1] ? "Without const, the reference goes to the cabin of main. The two guests are really on board." : "report got a copy. The copy has 2 guests and disappears at the end of report. The cabin of main still has 0."}</p>
        <Goals items={PROMISE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Invariants: which function breaks the rule? ---------- */
export type RuleKind = "board" | "leave" | "refit";
export type RuleOrder = readonly [RuleKind, number];
export const RULE_ORDERS: readonly RuleOrder[] = [["board", 3], ["board", 6], ["leave", 4], ["refit", 4], ["refit", 10]];
export interface RuleState { seats: number; guests: number }
export type RuleChecks = Record<RuleKind, boolean>;
export const RULE_START: RuleState = { seats: 8, guests: 0 };
export const ruleHolds = (s: RuleState) => s.seats >= 1 && s.guests >= 0 && s.guests <= s.seats;
const RULE_TESTS: Record<RuleKind, [string, string]> = {
  board: ["count < 1 || guests_ + count > seats_", "guests_ += count;"], leave: ["count < 1 || count > guests_", "guests_ -= count;"], refit: ["count < 1 || count < guests_", "seats_ = count;"],
};
/** Carries out one order, as the member function of the program would. */
export function ruleStep(s: RuleState, checks: RuleChecks, [kind, n]: RuleOrder): { state: RuleState; done: boolean } {
  const refused = kind === "board" ? n < 1 || s.guests + n > s.seats : kind === "leave" ? n < 1 || n > s.guests : n < 1 || n < s.guests;
  if (checks[kind] && refused) return { state: s, done: false };
  return { state: kind === "board" ? { ...s, guests: s.guests + n } : kind === "leave" ? { ...s, guests: s.guests - n } : { ...s, seats: n }, done: true };
}
export const ruleProgram = (checks: RuleChecks, orders: readonly RuleOrder[]) => ["#include <iostream>", "", "class Cabin {", "public:", "    explicit Cabin(int seats) : seats_(seats) {}", "",
  ...(Object.keys(RULE_TESTS) as RuleKind[]).flatMap((k) => [`    bool ${k}(int count) {`, ...(checks[k] ? [`        if (${RULE_TESTS[k][0]}) {`, "            return false;", "        }"] : []), `        ${RULE_TESTS[k][1]}`, "        return true;", "    }"]),
  "    int seats() const {", "        return seats_;", "    }", "    int guests() const {", "        return guests_;", "    }", "", "private:", "    int seats_ = 1;", "    int guests_ = 0;", "};", "",
  "int main() {", "    Cabin c(8);", ...orders.map(([k, n]) => `    std::cout << (c.${k}(${n}) ? "ok" : "no") << " " << c.seats() << " " << c.guests() << "\\n";`), "    return 0;", "}"].join("\n");
const RULE_GOALS = [["board", "Let board break the rule."], ["leave", "Let leave break the rule."], ["refit", "Let refit break the rule."], ["refused", "Watch a check refuse an order."],
  ["safe", "With all three checks on, give eight orders in a row, and try to break the rule."]] as const;
export function RuleLabCpp() {
  const [checks, setChecks] = useState<RuleChecks>({ board: true, leave: true, refit: false });
  const [s, setS] = useState(RULE_START);
  const [last, setLast] = useState<{ order: RuleOrder; done: boolean } | null>(null);
  const [streak, setStreak] = useState(0);
  const [won, setWon] = useState<Won>(new Set());
  const give = (order: RuleOrder) => {
    const r = ruleStep(s, checks, order), all = checks.board && checks.leave && checks.refit, n = all ? streak + 1 : 0;
    setS(r.state); setLast({ order, done: r.done }); setStreak(n);
    if (!r.done) add(setWon, "refused");
    if (ruleHolds(s) && !ruleHolds(r.state)) add(setWon, order[0]);
    if (n >= 8) add(setWon, "safe");
  };
  const holds = ruleHolds(s);
  return (
    <section className="box turn lab wide" aria-label="Which function breaks the rule?">
      <div className="head"><span>Which function breaks the rule?</span>{count(won, RULE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The rule of the cabin: at least 1 seat, and between 0 and seats guests. Switch the checks on and off, then give orders. Before each order, say whether the rule will still hold.</p>
        <div className="row" role="group" aria-label="Checks in the class">{(Object.keys(RULE_TESTS) as RuleKind[]).map((k) => <button key={k} type="button" className="btn" aria-pressed={checks[k]} onClick={() => { setChecks({ ...checks, [k]: !checks[k] }); setStreak(0); }}>{k} checks: {checks[k] ? "yes" : "no"}</button>)}</div>
        <div className="row cif-gap" role="group" aria-label="Orders">{RULE_ORDERS.map(([k, n]) => <button key={`${k}${n}`} type="button" className="btn mono" onClick={() => give([k, n])}>c.{k}({n})</button>)}
          <button type="button" className="btn" onClick={() => { setS(RULE_START); setLast(null); setStreak(0); }}>New cabin</button></div>
        <div className="two-places three cif-gap"><div><span>Seats</span><Flap text={String(s.seats)} /></div><div><span>Guests</span><Flap text={String(s.guests)} /></div><div><span>The rule</span><Flap text={holds ? "holds" : "broken"} /></div></div>
        <p className="lab-says" aria-live="polite">{!last ? "A new cabin with 8 seats and 0 guests. The constructor has made the rule true." : !last.done ? `${last.order[0]} checked the order against the rule and refused it. The cabin did not change.`
          : holds ? `${last.order[0]}(${last.order[1]}) was carried out, and the rule still holds.${checks[last.order[0]] ? "" : " This time. Without a check, it was luck."}`
          : `The rule is broken: ${s.seats} seats and ${s.guests} guests. From now on, free_seats gives ${s.seats - s.guests}, and every other part of the program believes it. Which check was missing?`}</p>
        <div className="cif-gap"><CodeView code={ruleProgram(checks, [])} language="cpp" label="The class with your checks" /></div>
        <Goals items={RULE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Operators: what do == and < mean? ---------- */
export const FLEET = [[7, 8, 6], [4, 40, 30], [9, 12, 1], [2, 20, 15]] as const;
export const KEYS = { number: ["the number", "number_", (c: readonly number[]) => c[0]], guests: ["the guests", "guests_", (c: readonly number[]) => c[2]], free: ["the free seats", "free_seats()", (c: readonly number[]) => c[1] - c[2]] } as const;
export type SortKey = keyof typeof KEYS;
export interface Compare { key: SortKey; sign: "<" | ">"; equal: "number" | "all" }
export const compareProgram = (c: Compare) => ["#include <algorithm>", "#include <iostream>", "#include <vector>", "", "class Cabin {", "public:",
  "    Cabin(int number, int seats, int guests) : number_(number), seats_(seats), guests_(guests) {}", "", "    int number() const {", "        return number_;", "    }", "    int free_seats() const {", "        return seats_ - guests_;", "    }",
  "    bool operator==(const Cabin& other) const {", `        return number_ == other.number_${c.equal === "all" ? " && seats_ == other.seats_ && guests_ == other.guests_" : ""};`, "    }",
  "    bool operator<(const Cabin& other) const {", `        return ${KEYS[c.key][1]} ${c.sign} other.${KEYS[c.key][1]};`, "    }", "", "private:", "    int number_ = 0;", "    int seats_ = 1;", "    int guests_ = 0;", "};", "",
  "std::ostream& operator<<(std::ostream& out, const Cabin& c) {", "    out << c.number();", "    return out;", "}", "", "int main() {",
  `    std::vector<Cabin> cabins = {${FLEET.map((f) => `Cabin(${f.join(", ")})`).join(", ")}};`, "    std::sort(cabins.begin(), cabins.end());", "    for (const auto& c : cabins) {", '        std::cout << c << " ";', "    }",
  '    std::cout << "\\n" << (Cabin(4, 40, 30) == Cabin(4, 40, 12) ? "same" : "different") << "\\n";', "    return 0;", "}"].join("\n");
/** The numbers of the cabins after sorting, and the answer of ==. */
export function compareResult(c: Compare): { order: number[]; same: boolean } {
  const f = KEYS[c.key][2], sorted = [...FLEET].sort((a, b) => (c.sign === "<" ? f(a) - f(b) : f(b) - f(a)));
  return { order: sorted.map((x) => x[0]), same: c.equal === "number" };
}
const COMPARE_GOALS = [["number", "Sort the cabins by their number."], ["full", "Put the cabin with the most guests first."], ["free", "Put the cabin with the fewest free seats first."],
  ["same", "Make two cabins with different guests count as equal."], ["strict", "Make == look at every member."]] as const;
export function OperatorLabCpp() {
  const [c, setC] = useState<Compare>({ key: "number", sign: ">", equal: "number" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Compare>) => {
    const n = { ...c, ...part }, r = compareResult(n);
    setC(n);
    if ("equal" in part) add(setWon, r.same ? "same" : "strict");
    else add(setWon, n.key === "number" && n.sign === "<" ? "number" : n.key === "guests" && n.sign === ">" ? "full" : n.key === "free" && n.sign === "<" ? "free" : null);
  };
  const r = compareResult(c);
  return (
    <section className="box turn lab wide" aria-label="What do == and < mean?">
      <div className="head"><span>What do == and &lt; mean?</span>{count(won, COMPARE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Four cabins: number, seats and guests. You decide what smaller and equal mean. Say the order before you look.</p>
        <div className="settings">
          <label>operator&lt; compares <select value={c.key} onChange={(e) => change({ key: e.target.value as SortKey })}>{(Object.keys(KEYS) as SortKey[]).map((k) => <option key={k} value={k}>{KEYS[k][0]}</option>)}</select></label>
          <label>with the sign <select className="mono" value={c.sign} onChange={(e) => change({ sign: e.target.value as Compare["sign"] })}><option>&lt;</option><option>&gt;</option></select></label>
          <label>operator== compares <select value={c.equal} onChange={(e) => change({ equal: e.target.value as Compare["equal"] })}><option value="number">only the number</option><option value="all">every member</option></select></label>
        </div>
        <div className="cif-gap"><CodeView code={compareProgram(c)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>After std::sort</span><Flap text={r.order.join(" ")} /></div><div><span>Cabin 4 with 30 guests == with 12 guests</span><Flap text={r.same ? "same" : "different"} /></div></div>
        <p className="lab-says" aria-live="polite">{`std::sort only asked your operator< whether one cabin is smaller than another. ${c.sign === ">" ? "With >, \"smaller\" means \"bigger\", so the order is turned round. It works, and it surprises every reader." : c.key === "number" ? "By number is the order everybody expects." : "This order is right for one screen. A function with a name, such as by_free_seats, would say so."} ${r.same ? "== looks only at the number, so a full cabin and an empty one count as equal." : "== looks at every member, so the two cabins differ in their guests."}`}</p>
        <Goals items={COMPARE_GOALS} won={won} />
      </div>
    </section>
  );
}
