"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Advanced modules "Ownership in depth" and "Modern tools". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null | false | undefined) => { if (goal) set((w) => new Set(w).add(goal)); };

/* ---------- Value categories: which version of store runs? ---------- */
export const ARGS = ["name", "fixed", "std::move(name)", "std::move(fixed)", "make_name()", "name + \"!\""] as const;
export type Arg = (typeof ARGS)[number];
export const VERSIONS = ["std::string&", "const std::string&", "std::string&&"] as const;
export type Version = (typeof VERSIONS)[number];
export const argKind = (a: Arg) => ({ stays: a === "name" || a === "fixed", isConst: a.includes("fixed") });
/** The version that the compiler chooses, or null when it refuses the call. */
export function chooseStore(a: Arg, on: readonly Version[]): Version | null {
  const { stays, isConst } = argKind(a);
  const order: Version[] = isConst ? ["const std::string&"] : stays ? ["std::string&", "const std::string&"] : ["std::string&&", "const std::string&"];
  return order.find((v) => on.includes(v)) ?? null;
}
export const storeProgram = (a: Arg, on: readonly Version[]) => ["#include <iostream>", "#include <string>", "",
  ...VERSIONS.filter((v) => on.includes(v)).map((v) => `void store(${v} s) { std::cout << "${v} gets " << s << "\\n"; }`), "",
  "std::string make_name() { return \"Ben\"; }", "", "int main() {", "    std::string name = \"Ana\";", "    const std::string fixed = \"Cleo\";", `    store(${a});`, "    return 0;", "}"].join("\n");
export const storeValue = (a: Arg) => ({ name: "Ana", fixed: "Cleo", "std::move(name)": "Ana", "std::move(fixed)": "Cleo", "make_name()": "Ben", "name + \"!\"": "Ana!" })[a];
const CATEGORY_GOALS = [["copy", "Send a value that stays to the const& version."], ["take", "Send a value that goes to the && version."], ["refused", "Make the compiler refuse the call."], ["cast", "Bring name to the && version, without changing the functions."], ["const", "Use std::move, and still see the const& version run."]] as const;
export function CategoryLabCpp() {
  const [arg, setArg] = useState<Arg>("name");
  const [on, setOn] = useState<Version[]>(["const std::string&"]);
  const [won, setWon] = useState<Won>(new Set());
  const check = (a: Arg, o: Version[]) => {
    const v = chooseStore(a, o), { stays } = argKind(a);
    add(setWon, v === null && o.length > 0 && "refused");
    add(setWon, v === "const std::string&" && stays && "copy");
    add(setWon, v === "std::string&&" && (a === "make_name()" || a === "name + \"!\"") && "take");
    add(setWon, v === "std::string&&" && a === "std::move(name)" && "cast");
    add(setWon, v === "const std::string&" && a === "std::move(fixed)" && o.includes("std::string&&") && "const");
  };
  const pick = (a: Arg) => { setArg(a); check(a, on); };
  const toggle = (v: Version) => { const o = on.includes(v) ? on.filter((x) => x !== v) : [...on, v]; setOn(o); check(arg, o); };
  const v = on.length ? chooseStore(arg, on) : null, { stays, isConst } = argKind(arg);
  const say = !on.length ? "There is no store at all. Switch on at least one version."
    : v === null ? (stays ? `${arg} is a value that stays. A && accepts only values that go, so nothing fits.` : isConst ? "std::move(fixed) goes, but it is const. A plain & refuses values that go, and && refuses const. Only const& would fit." : `${arg} is a value that goes. A plain & refuses it: it could change something that ends at the semicolon.`)
    : v === "std::string&" ? "name stays and may change, so the plain & fits best. This version could change the caller's text."
    : v === "std::string&&" ? (arg === "std::move(name)" ? "std::move changed nothing in name. It only lets name be treated as a value that goes, so && fits best." : `${arg} is a temporary. && fits it best, and this version may take its content.`)
    : arg === "std::move(fixed)" ? "std::move(fixed) is a const value that goes. && does not accept const, so const& takes it: a copy, without a warning."
    : stays ? `${arg} stays. const& accepts it, and may only read it.` : `${arg} goes. No && version is switched on, so const& takes it. It accepts everything.`;
  return (
    <section className="box turn lab wide" aria-label="Which store runs?">
      <div className="head"><span>Which store runs?</span>{count(won, CATEGORY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Switch versions of store on and off, and choose what main hands over. Say which version runs before you look.</p>
        <div className="row" role="group" aria-label="Versions of store">{VERSIONS.map((x) => <button key={x} type="button" className="btn mono" aria-pressed={on.includes(x)} onClick={() => toggle(x)}>store({x}): {on.includes(x) ? "on" : "off"}</button>)}</div>
        <div className="settings cao-gap"><label>main calls store with <select className="mono" value={arg} onChange={(e) => pick(e.target.value as Arg)}>{ARGS.map((a) => <option key={a}>{a}</option>)}</select></label></div>
        <div className="cao-gap"><CodeView code={storeProgram(arg, on)} language="cpp" label="Your program" /></div>
        <div className="kept cao-gap"><span>The value is</span><Flap text={stays ? "stays" : "goes"} /><span>It runs</span><Flap text={v ?? "refused"} /></div>
        <pre className="out" role="group" aria-label="Output">{v ? `${v} gets ${storeValue(arg)}` : "error: the compiler refuses this call"}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={CATEGORY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The rule of five: what happens to the channels? ---------- */
export const FIVE_ROWS = ["copy constructor", "copy assignment", "move constructor", "move assignment"] as const;
export type FiveRow = (typeof FIVE_ROWS)[number];
export type FiveState = "not written" | "written" | "= delete";
export type Five = Record<FiveRow, FiveState>;
export const FIVE_ACTIONS = ["Channel b = a;", "b = a;", "Channel b = std::move(a);", "b = std::move(a);"] as const;
export type FiveAction = (typeof FIVE_ACTIONS)[number];
const FIVE_CODE: Record<FiveRow, [string, string]> = {
  "copy constructor": ["    Channel(const Channel&) : number_(hub::open()) {}", "    Channel(const Channel& other) = delete;"],
  "copy assignment": ["    Channel& operator=(const Channel&) {\n        return *this;\n    }", "    Channel& operator=(const Channel& other) = delete;"],
  "move constructor": ["    Channel(Channel&& other) noexcept : number_(other.number_) {\n        other.number_ = -1;\n    }", "    Channel(Channel&& other) = delete;"],
  "move assignment": ["    Channel& operator=(Channel&& other) noexcept {\n        if (this != &other) {\n            if (number_ != -1) {\n                hub::close(number_);\n            }\n            number_ = other.number_;\n            other.number_ = -1;\n        }\n        return *this;\n    }", "    Channel& operator=(Channel&& other) = delete;"],
};
export const fiveProgram = (f: Five, act: FiveAction) => ["#include <iostream>", "#include <vector>", "", "namespace hub {", "std::vector<bool> used(3, false);",
  "struct Report {", "    ~Report() {", "        for (int n = 0; n < 3; ++n) {", "            if (used[n]) {", '                std::cout << "hub: " << n << " was never closed\\n";', "            }", "        }", "    }", "} report;",
  "int open() {", "    for (int n = 0; n < 3; ++n) {", "        if (!used[n]) {", "            used[n] = true;", '            std::cout << "hub: open " << n << "\\n";', "            return n;", "        }", "    }", "    return -1;", "}",
  "void close(int n) {", '    std::cout << (used[n] ? "hub: close " : "hub: ALREADY CLOSED ") << n << "\\n";', "    used[n] = false;", "}", "}", "",
  "class Channel {", "public:", "    Channel() : number_(hub::open()) {}", "    ~Channel() {", "        if (number_ != -1) {", "            hub::close(number_);", "        }", "    }",
  ...FIVE_ROWS.filter((r) => f[r] !== "not written").map((r) => FIVE_CODE[r][f[r] === "written" ? 0 : 1]),
  "    int number() const {", "        return number_;", "    }", "", "private:", "    int number_ = -1;", "};", "",
  "int main() {", "    Channel a;", ...(act.startsWith("b =") ? ["    Channel b;", `    ${act}`] : [`    ${act}`]), '    std::cout << "a " << a.number() << ", b " << b.number() << "\\n";', "    return 0;", "}"].join("\n");
type How = "deep" | "shallow" | "keep" | "steal" | "refused";
/** Which function really runs, by the rules of C++, and what it does. */
export function fiveHow(f: Five, act: FiveAction): { how: How; by: string } {
  const anyMove = f["move constructor"] !== "not written" || f["move assignment"] !== "not written";
  const copyCtor = (): { how: How; by: string } => f["copy constructor"] === "written" ? { how: "deep", by: "your copy constructor" } : f["copy constructor"] === "= delete" || anyMove ? { how: "refused", by: "the copy constructor, which is deleted" } : { how: "shallow", by: "the compiler-written copy constructor" };
  const copyAssign = (): { how: How; by: string } => f["copy assignment"] === "written" ? { how: "keep", by: "your copy assignment" } : f["copy assignment"] === "= delete" || anyMove ? { how: "refused", by: "the copy assignment, which is deleted" } : { how: "shallow", by: "the compiler-written copy assignment" };
  if (act === "Channel b = a;") return copyCtor();
  if (act === "b = a;") return copyAssign();
  const row: FiveRow = act === "Channel b = std::move(a);" ? "move constructor" : "move assignment";
  if (f[row] === "written") return { how: "steal", by: `your ${row}` };
  if (f[row] === "= delete") return { how: "refused", by: `the ${row}, which is deleted` };
  const back = row === "move constructor" ? copyCtor() : copyAssign();
  return { ...back, by: `${back.by}, because there is no ${row}` };
}
/** Whether g++ warns that a compiler-written copy is deprecated. */
export const fiveWarns = (f: Five, act: FiveAction) => {
  const { how, by } = fiveHow(f, act);
  if (how !== "shallow") return false;
  return by.includes("copy constructor") ? f["copy assignment"] === "written" : f["copy constructor"] === "written";
};
/** The output of the program, or null when it does not compile. */
export function fiveRun(f: Five, act: FiveAction): string | null {
  const { how } = fiveHow(f, act);
  if (how === "refused") return null;
  const used = [false, false, false], log: string[] = [];
  const open = () => { const n = used.indexOf(false); if (n < 0) return -1; used[n] = true; log.push(`hub: open ${n}`); return n; };
  const close = (n: number) => { log.push(`hub: ${used[n] ? "close" : "ALREADY CLOSED"} ${n}`); used[n] = false; };
  let a = open(), b = act.startsWith("b =") ? open() : -1;
  const assign = act.startsWith("b =");
  if (how === "deep") b = open();
  else if (how === "shallow") b = a;
  else if (how === "steal") { if (assign && b !== -1) close(b); b = a; a = -1; }
  log.push(`a ${a}, b ${b}`);
  for (const n of [b, a]) if (n !== -1) close(n);
  used.forEach((u, n) => u && log.push(`hub: ${n} was never closed`));
  return log.join("\n") + "\n";
}
const FIVE_GOALS = [["twice", "Let two objects close the same channel."], ["lost", "Lose a channel: nobody ever closes it."], ["refused", "Make the compiler refuse the line."], ["fallback", "Write std::move, and still see a copy run."], ["steal", "Hand a channel over with b = std::move(a), and close everything once."]] as const;
export function FiveLabCpp() {
  const [f, setF] = useState<Five>({ "copy constructor": "not written", "copy assignment": "not written", "move constructor": "not written", "move assignment": "not written" });
  const [act, setAct] = useState<FiveAction>("Channel b = a;");
  const [won, setWon] = useState<Won>(new Set());
  const check = (nf: Five, na: FiveAction) => {
    const out = fiveRun(nf, na), { how, by } = fiveHow(nf, na);
    add(setWon, out?.includes("ALREADY") && "twice");
    add(setWon, out?.includes("never closed") && "lost");
    add(setWon, how === "refused" && "refused");
    add(setWon, na.includes("std::move") && by.includes("because there is no") && how !== "refused" && "fallback");
    add(setWon, na === "b = std::move(a);" && how === "steal" && "steal");
  };
  const set = (r: FiveRow, s: FiveState) => { const n = { ...f, [r]: s }; setF(n); check(n, act); };
  const out = fiveRun(f, act), { how, by } = fiveHow(f, act);
  const say = how === "refused" ? `The line needs ${by}. The compiler stops before the program runs.`
    : how === "shallow" ? `${by[0].toUpperCase()}${by.slice(1)} runs. It copies the number, so two objects hold the same channel.${out?.includes("never") ? " And b's own channel has no owner any more." : ""}`
    : how === "deep" ? `${by[0].toUpperCase()}${by.slice(1)} runs. b opens a channel of its own. Correct, but it costs a channel.`
    : how === "keep" ? `${by[0].toUpperCase()}${by.slice(1)} runs. b keeps its own channel. Correct, and nothing was handed over.`
    : `${by[0].toUpperCase()}${by.slice(1)} runs. b takes the number, and a is left with -1.`;
  return (
    <section className="box turn lab wide" aria-label="Five functions, three channels">
      <div className="head"><span>Five functions, three channels</span>{count(won, FIVE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The destructor is written. Decide about the other four, and choose one line for main. Say what the hub will print before you look.</p>
        <div className="settings">{FIVE_ROWS.map((r) => <label key={r}>{r} <select value={f[r]} onChange={(e) => set(r, e.target.value as FiveState)}>{(["not written", "written", "= delete"] as const).map((s) => <option key={s}>{s}</option>)}</select></label>)}</div>
        <div className="settings cao-gap"><label>The line in main <select className="mono" value={act} onChange={(e) => { const a = e.target.value as FiveAction; setAct(a); check(f, a); }}>{FIVE_ACTIONS.map((a) => <option key={a}>{a}</option>)}</select></label></div>
        <div className="cao-gap"><CodeView code={fiveProgram(f, act).split("class Channel")[1] ? `class Channel${fiveProgram(f, act).split("class Channel")[1]}` : ""} language="cpp" label="Your class and main" /></div>
        <pre className="out cao-gap" role="group" aria-label="What the hub prints">{out ?? "error: use of deleted function"}</pre>
        <p className="lab-says" aria-live="polite">{say}{fiveWarns(f, act) ? " g++ warns here: you wrote one copy function and left the other to the compiler." : ""}</p>
        <Goals items={FIVE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Move-only types: which lines does the compiler accept? ---------- */
interface KeyLine { line: string; refused?: string; before?: string[]; board?: number[]; key?: number; other?: number; say: string }
export const KEY_LINES: KeyLine[] = [
  { line: "board.push_back(key);", refused: "copy", say: "push_back(key) would put a copy of key into the board. The copy constructor is deleted." },
  { line: "board.push_back(std::move(key));", board: [1, 2], key: 0, say: "The key moves into the board, and key holds 0 afterwards." },
  { line: "board.emplace_back(3);", board: [1, 3], key: 2, say: "Key 3 is built right in the vector. key was never touched." },
  { line: "GateKey other = board[0];", refused: "copy", say: "board[0] stays in the vector, so other would be a copy." },
  { line: "GateKey other = std::move(board[0]);", board: [0], key: 2, other: 1, say: "other takes key 1. The place in the board still exists, and holds 0." },
  { line: "hand_to_guard(key);", refused: "copy", say: "The parameter is a key by value. Making it from key would be a copy." },
  { line: "hand_to_guard(std::move(key));", before: ["guard holds gate 2", "gate 2: key back"], board: [1], key: 0, say: "The guard owns key 2 during the call, and gives it back at its end." },
  { line: "for (GateKey k : board) { k.gate(); }", refused: "copy", say: "Each round would make a new key k from an element of the board." },
  { line: "for (const GateKey& k : board) { k.gate(); }", board: [1], key: 2, say: "A reference only looks. Nothing is copied." },
  { line: "auto all = board;", refused: "copy", say: "A copy of a vector copies every element." },
  { line: "auto all = std::move(board);", board: [], key: 2, other: 1, say: "The whole vector moves: all takes its memory, and board is empty. Not a single key was touched." },
  { line: "key = GateKey(3);", before: ["gate 2: key back"], board: [1], key: 3, say: "A move assignment from a temporary: key gives back gate 2, then takes 3." },
];
export const keyProgram = (line: string) => ["#include <iostream>", "#include <utility>", "#include <vector>", "",
  "class GateKey {", "public:", "    explicit GateKey(int gate) : gate_(gate) {}", "    ~GateKey() {", "        give_back();", "    }", "    GateKey(const GateKey&) = delete;", "    GateKey& operator=(const GateKey&) = delete;",
  "    GateKey(GateKey&& other) noexcept : gate_(std::exchange(other.gate_, 0)) {}", "    GateKey& operator=(GateKey&& other) noexcept {", "        if (this != &other) {", "            give_back();", "            gate_ = std::exchange(other.gate_, 0);", "        }", "        return *this;", "    }",
  "    int gate() const {", "        return gate_;", "    }", "", "private:", "    void give_back() {", "        if (gate_ != 0) {", '            std::cout << "gate " << gate_ << ": key back\\n";', "        }", "    }", "    int gate_ = 0;", "};", "",
  "void hand_to_guard(GateKey key) {", '    std::cout << "guard holds gate " << key.gate() << "\\n";', "}", "",
  "int main() {", "    std::vector<GateKey> board;", "    board.emplace_back(1);", "    GateKey key(2);", `    ${line}`,
  '    std::cout << "board:";', "    for (const GateKey& k : board) {", '        std::cout << " " << k.gate();', "    }", '    std::cout << ", key: " << key.gate() << "\\n";', "    return 0;", "}"].join("\n");
/** What the program prints, or null when the compiler refuses it. */
export function keyRun(l: KeyLine): string | null {
  if (l.refused) return null;
  const back = (n: number | undefined) => (n ? [`gate ${n}: key back`] : []);
  return [...(l.before ?? []), `board:${l.board!.map((n) => ` ${n}`).join("")}, key: ${l.key}`, ...back(l.other), ...back(l.key), ...l.board!.flatMap(back)].join("\n") + "\n";
}
const KEY_GOALS = [["refused3", "Find three lines that the compiler refuses."], ["into", "Put key into the board without a copy."], ["place", "Get a new key onto the board without moving anything."], ["empty", "Leave an empty place in the board."], ["whole", "Move the whole board at once."]] as const;
export function MoveOnlyLabCpp() {
  const [at, setAt] = useState(0);
  const [refused, setRefused] = useState<Set<number>>(new Set());
  const [won, setWon] = useState<Won>(new Set());
  const pick = (i: number) => {
    setAt(i);
    const l = KEY_LINES[i];
    if (l.refused) { const r = new Set(refused).add(i); setRefused(r); add(setWon, r.size >= 3 && "refused3"); }
    add(setWon, i === 1 && "into"); add(setWon, i === 2 && "place"); add(setWon, i === 4 && "empty"); add(setWon, i === 10 && "whole");
  };
  const l = KEY_LINES[at], out = keyRun(l);
  return (
    <section className="box turn lab wide" aria-label="Which lines does the compiler accept?">
      <div className="head"><span>Which lines does the compiler accept?</span>{count(won, KEY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The board holds key 1, and key holds gate 2. Choose one line for main. Say first: accepted or refused?</p>
        <div className="row" role="group" aria-label="The line">{KEY_LINES.map((k, i) => <button key={k.line} type="button" className="btn mono" aria-pressed={i === at} onClick={() => pick(i)}>{k.line}</button>)}</div>
        <div className="kept cao-gap"><span>The compiler</span><Flap text={out ? "accepts" : "refuses"} /></div>
        <pre className="out cao-gap" role="group" aria-label="Output">{out ?? "error: use of deleted function (the copy of GateKey)"}</pre>
        <p className="lab-says" aria-live="polite">{l.say}</p>
        <Goals items={KEY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Custom deleters: which owner closes the sensor? ---------- */
export const SENSOR_OWNERS = ["Sensor*", "std::unique_ptr<Sensor>", "std::unique_ptr<Sensor, CloseSensor>"] as const;
export type SensorOwner = (typeof SENSOR_OWNERS)[number];
export const SENSOR_PATHS = ["the normal end", "an early return", "an exception"] as const;
export type SensorPath = (typeof SENSOR_PATHS)[number];
export const sensorProgram = (o: SensorOwner, p: SensorPath) => ["#include <array>", "#include <iostream>", "#include <memory>", "#include <stdexcept>", "",
  "struct Sensor {", "    int id = 0;", "    bool open = false;", "};", "std::array<Sensor, 3> pool{};", "Sensor* sensor_open(int id) {", "    for (Sensor& s : pool) {", "        if (!s.open) {", "            s = Sensor{id, true};", '            std::cout << "lib: sensor " << id << " open\\n";', "            return &s;", "        }", "    }", "    return nullptr;", "}",
  "int sensor_read(const Sensor* s) {", "    return s->id * 10;", "}", "void sensor_close(Sensor* s) {", '    std::cout << "lib: sensor " << s->id << " closed\\n";', "    s->open = false;", "}",
  "void sensor_report() {", "    int open = 0;", "    for (const Sensor& s : pool) {", "        if (s.open) {", "            ++open;", "        }", "    }", '    std::cout << "lib: " << open << " still open\\n";', "}", "",
  ...(o.includes("CloseSensor") ? ["struct CloseSensor {", "    void operator()(Sensor* s) const {", "        sensor_close(s);", "    }", "};", ""] : []),
  "void check(int path) {", o === "Sensor*" ? "    Sensor* s = sensor_open(4);" : `    ${o} s(sensor_open(4));`, `    std::cout << "sensor 4: " << sensor_read(${o === "Sensor*" ? "s" : "s.get()"}) << "\\n";`,
  "    if (path == 1) {", "        return;", "    }", "    if (path == 2) {", '        throw std::runtime_error("bad value");', "    }", '    std::cout << "checked\\n";', ...(o === "Sensor*" ? ["    sensor_close(s);"] : []), "}", "",
  "int main() {", "    try {", `        check(${SENSOR_PATHS.indexOf(p)});`, "    } catch (const std::runtime_error& e) {", '        std::cout << "caught: " << e.what() << "\\n";', "    }", "    sensor_report();", "    return 0;", "}"].join("\n");
/** What the program prints. `crash` is true when the memory check stops it at the end of check. */
export function sensorRun(o: SensorOwner, p: SensorPath): { out: string; crash: boolean } {
  const start = ["lib: sensor 4 open", "sensor 4: 40", ...(p === "the normal end" ? ["checked"] : [])];
  if (o === "std::unique_ptr<Sensor>") return { out: start.join("\n") + "\n", crash: true };
  const closed = o !== "Sensor*" || p === "the normal end";
  return { out: [...start, ...(closed ? ["lib: sensor 4 closed"] : []), ...(p === "an exception" ? ["caught: bad value"] : []), `lib: ${closed ? 0 : 1} still open`].join("\n") + "\n", crash: false };
}
const DELETER_GOALS = [["forgot", "Leave the sensor open."], ["crash", "Let the memory check stop the program."], ["return", "Close the sensor on an early return."], ["throw", "Close the sensor although an exception flies through check."], ["raw-ok", "Find the one way in which the plain pointer works."]] as const;
export function DeleterLabCpp() {
  const [o, setO] = useState<SensorOwner>("Sensor*");
  const [p, setP] = useState<SensorPath>("an early return");
  const [won, setWon] = useState<Won>(new Set());
  const check = (no: SensorOwner, np: SensorPath) => {
    const r = sensorRun(no, np), closed = !r.crash && r.out.includes("closed");
    add(setWon, !r.crash && !closed && "forgot"); add(setWon, r.crash && "crash");
    add(setWon, closed && np === "an early return" && "return"); add(setWon, closed && np === "an exception" && "throw");
    add(setWon, closed && no === "Sensor*" && "raw-ok");
  };
  const r = sensorRun(o, p);
  const say = r.crash ? "The plain unique_ptr calls delete at the end of check. The sensor lives in the library's list, not on the heap from new: undefined behaviour, and the memory check stops the program."
    : o === "Sensor*" ? (p === "the normal end" ? "The plain pointer works only here: the line with sensor_close is reached." : `On ${p}, the line with sensor_close is never reached, and nobody else closes the sensor.`)
    : `The owner ends on ${p} too, and its deleter calls sensor_close. Nobody had to write anything for this path.`;
  return (
    <section className="box turn lab wide" aria-label="Who closes the sensor?">
      <div className="head"><span>Who closes the sensor?</span>{count(won, DELETER_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">check opens sensor 4 and leaves in one of three ways. Choose the owner and the way out. Say what the library reports.</p>
        <div className="settings">
          <label>The owner <select className="mono" value={o} onChange={(e) => { const n = e.target.value as SensorOwner; setO(n); check(n, p); }}>{SENSOR_OWNERS.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>check leaves through <select value={p} onChange={(e) => { const n = e.target.value as SensorPath; setP(n); check(o, n); }}>{SENSOR_PATHS.map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <div className="cao-gap"><CodeView code={sensorProgram(o, p).split("\n\n").slice(-2).join("\n\n")} language="cpp" label="check and main" /></div>
        <pre className="out cao-gap" role="group" aria-label="Output">{r.out + (r.crash ? "memory check: attempting free on address which was not malloc()-ed" : "")}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={DELETER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- weak_ptr: owners, watchers and the object ---------- */
export const WATCH_ACTIONS = ["a = std::make_shared<Obj>(n);", "b = a;", "w = a;", "l = w.lock();", "a.reset();", "b.reset();", "l.reset();"] as const;
export type WatchAction = (typeof WATCH_ACTIONS)[number];
export interface Watch { a: number; b: number; l: number; w: number; next: number; gone: number[] }
export const WATCH_START: Watch = { a: 0, b: 0, l: 0, w: 0, next: 1, gone: [] };
export const owners = (s: Watch, id: number) => (id ? [s.a, s.b, s.l].filter((x) => x === id).length : 0);
/** Carries out one line. `log` is what the destructors print. */
export function watchStep(s: Watch, act: WatchAction): { s: Watch; log: string[] } {
  const n = { ...s, gone: [...s.gone] }, before = new Set([s.a, s.b, s.l].filter(Boolean));
  if (act === WATCH_ACTIONS[0]) { n.a = n.next; n.next += 1; }
  else if (act === "b = a;") n.b = n.a;
  else if (act === "w = a;") n.w = n.a;
  else if (act === "l = w.lock();") n.l = owners(n, n.w) ? n.w : 0;
  else if (act === "a.reset();") n.a = 0;
  else if (act === "b.reset();") n.b = 0;
  else n.l = 0;
  const log = [...before].filter((id) => !owners(n, id)).sort((x, y) => x - y).map((id) => { n.gone.push(id); return `object ${id} gone`; });
  return { s: n, log };
}
export const watchLine = (s: Watch) => `a ${owners(s, s.a)}, b ${owners(s, s.b)}, l ${owners(s, s.l)}, w ${owners(s, s.w)} ${s.w && owners(s, s.w) ? "alive" : "expired"}`;
export const watchProgram = (acts: readonly WatchAction[]) => ["#include <iostream>", "#include <memory>", "", "struct Obj {", "    int id_ = 0;", "    explicit Obj(int id) : id_(id) {}", '    ~Obj() { std::cout << "object " << id_ << " gone\\n"; }', "};", "",
  "int main() {", "    std::shared_ptr<Obj> a;", "    std::shared_ptr<Obj> b;", "    std::shared_ptr<Obj> l;", "    std::weak_ptr<Obj> w;", "    [[maybe_unused]] int n = 1;",
  ...acts.flatMap((x) => [`    ${x === WATCH_ACTIONS[0] ? "a = std::make_shared<Obj>(n++);" : x}`, '    std::cout << "a " << a.use_count() << ", b " << b.use_count() << ", l " << l.use_count() << ", w " << w.use_count() << (w.expired() ? " expired" : " alive") << "\\n";']),
  "    l.reset();", "    b.reset();", "    a.reset();", "    return 0;", "}"].join("\n");
/** The whole output of watchProgram, ending with the owners that main lets go in the end. */
export function watchRun(acts: readonly WatchAction[]): string {
  let s = WATCH_START; const out: string[] = [];
  for (const x of acts) { const r = watchStep(s, x); s = r.s; out.push(...r.log, watchLine(s)); }
  for (const x of ["l.reset();", "b.reset();", "a.reset();"] as const) { const r = watchStep(s, x); s = r.s; out.push(...r.log); }
  return out.join("\n") + "\n";
}
const WATCH_GOALS = [["watch", "Watch an object without changing its count of owners."], ["expired", "Make a watcher expire."], ["held", "Reset a and b, and still keep the object alive through lock()."], ["empty-lock", "Call lock() and get nothing."], ["two", "Have two objects at the same time: one owned, one only remembered."]] as const;
export function WatchLabCpp() {
  const [s, setS] = useState(WATCH_START);
  const [log, setLog] = useState<string[]>([]);
  const [won, setWon] = useState<Won>(new Set());
  const give = (act: WatchAction) => {
    const r = watchStep(s, act), n = r.s;
    setS(n); setLog(r.log);
    add(setWon, act === "w = a;" && n.w !== 0 && "watch");
    add(setWon, n.w !== 0 && !owners(n, n.w) && "expired");
    add(setWon, (act === "a.reset();" || act === "b.reset();") && !n.a && !n.b && n.l !== 0 && owners(n, n.l) === 1 && n.l === n.w && "held");
    add(setWon, act === "l = w.lock();" && n.l === 0 && "empty-lock");
    add(setWon, n.w !== 0 && n.a !== 0 && n.a !== n.w && "two");
  };
  const say = log.length ? `${log.join(", ")}: its last owner let go. The watcher w only remembers where it was.`
    : !s.w ? "w watches nothing yet. Make an object, then let w watch a."
    : owners(s, s.w) ? `w watches object ${s.w}, which has ${owners(s, s.w)} owner${owners(s, s.w) > 1 ? "s" : ""}. w is not one of them.`
    : `Object ${s.w} is gone. w.lock() would give an empty shared_ptr.`;
  return (
    <section className="box turn lab wide" aria-label="Owners and watchers">
      <div className="head"><span>Owners and watchers</span>{count(won, WATCH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">a, b and l are owners (shared_ptr), w is a watcher (weak_ptr). Give the lines one by one, and say before each one what the counts will be.</p>
        <div className="row" role="group" aria-label="Lines">{WATCH_ACTIONS.map((x) => <button key={x} type="button" className="btn mono" onClick={() => give(x)}>{x}</button>)}</div>
        <div className="two-places three cao-gap">
          {(["a", "b", "l"] as const).map((k) => <div key={k}><span>{k} owns</span><Flap text={s[k] ? `object ${s[k]}` : "nothing"} /></div>)}
        </div>
        <div className="kept cao-gap"><span>w watches</span><Flap text={s.w ? `object ${s.w}` : "nothing"} /><span>its owners</span><Flap text={String(owners(s, s.w))} /><span>w is</span><Flap text={s.w && owners(s, s.w) ? "alive" : "expired"} /></div>
        <pre className="out cao-gap" role="group" aria-label="Output">{[...log, watchLine(s)].join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row cao-gap"><button type="button" className="btn" onClick={() => { setS(WATCH_START); setLog([]); }}>Start again</button></div>
        <Goals items={WATCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- constexpr: known while compiling, or only at run time? ---------- */
export const CONST_SOURCES = ["40", "to_kmh(20)", "limit", "read_limit()", "typed"] as const;
export type ConstSource = (typeof CONST_SOURCES)[number];
export const CONST_USES = ["constexpr int v = X;", "static_assert(X > 0);", "std::array<int, X> table{};", "int v = X;"] as const;
export type ConstUse = (typeof CONST_USES)[number];
export const constValue = (s: ConstSource) => ({ "40": 40, "to_kmh(20)": 72, limit: 60, "read_limit()": 50, typed: 0 })[s];
export const isKnown = (s: ConstSource) => s !== "read_limit()" && s !== "typed";
export const constProgram = (s: ConstSource, u: ConstUse) => ["#include <array>", "#include <iostream>", "", "constexpr int to_kmh(int metres_per_second) {", "    return metres_per_second * 36 / 10;", "}", "int read_limit() {", "    return 50;", "}", "const int limit = 60;", "",
  "int main() {", "    int typed = 0;", "    std::cin >> typed;", `    ${u.replace("X", s)}`,
  u.startsWith("static") ? '    std::cout << "checked\\n";' : u.startsWith("std::array") ? '    std::cout << table.size() << " places\\n";' : '    std::cout << v << "\\n";',
  "    return 0;", "}"].join("\n");
/** What the program prints, or null when the compiler refuses it. */
export const constRun = (s: ConstSource, u: ConstUse) => (!isKnown(s) && u !== "int v = X;" ? null : u.startsWith("static") ? "checked\n" : u.startsWith("std::array") ? `${constValue(s)} places\n` : `${constValue(s)}\n`);
const CONST_GOALS = [["fn", "Let the compiler run a function."], ["const", "Use a const variable where the compiler needs a known value."], ["input", "Get a refusal for a value from the input."], ["call", "Get a refusal for a normal function."], ["size", "Give a std::array a size computed by a function."]] as const;
export function ConstLabCpp() {
  const [s, setS] = useState<ConstSource>("40");
  const [u, setU] = useState<ConstUse>("constexpr int v = X;");
  const [won, setWon] = useState<Won>(new Set());
  const check = (ns: ConstSource, nu: ConstUse) => {
    const ok = constRun(ns, nu) !== null, needs = nu !== "int v = X;";
    add(setWon, ok && needs && ns === "to_kmh(20)" && "fn"); add(setWon, ok && needs && ns === "limit" && "const");
    add(setWon, !ok && ns === "typed" && "input"); add(setWon, !ok && ns === "read_limit()" && "call");
    add(setWon, ok && nu.startsWith("std::array") && ns === "to_kmh(20)" && "size");
  };
  const out = constRun(s, u), needs = u !== "int v = X;";
  const say = !needs ? `A normal int may be made at run time, so any value fits. ${isKnown(s) ? "The compiler could know this one, but nothing here needs it to." : "This one is known only when the program runs."}`
    : out ? (s === "to_kmh(20)" ? "to_kmh is constexpr and 20 is known, so the compiler runs it and gets 72." : s === "limit" ? "limit is a const int made from a number, so the compiler knows it: 60." : "A plain number is always known.")
    : s === "typed" ? "typed comes from the input. The compiler cannot know what will be typed." : "read_limit is a normal function. Only constexpr functions may run inside the compiler, even if this one only returns 50.";
  return (
    <section className="box turn lab wide" aria-label="Does the compiler know it?">
      <div className="head"><span>Does the compiler know it?</span>{count(won, CONST_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a value and a place that uses it. Some places need a value that is known while compiling. Say first: accepted or refused?</p>
        <div className="settings">
          <label>The value <select className="mono" value={s} onChange={(e) => { const n = e.target.value as ConstSource; setS(n); check(n, u); }}>{CONST_SOURCES.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>The place <select className="mono" value={u} onChange={(e) => { const n = e.target.value as ConstUse; setU(n); check(s, n); }}>{CONST_USES.map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <div className="cao-gap"><CodeView code={constProgram(s, u)} language="cpp" label="Your program" /></div>
        <div className="kept cao-gap"><span>Known while compiling</span><Flap text={isKnown(s) ? "yes" : "no"} /><span>The compiler</span><Flap text={out ? "accepts" : "refuses"} /></div>
        <pre className="out" role="group" aria-label="Output">{out ?? "error: the value is not usable in a constant expression"}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={CONST_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- std::variant: what is inside, and what may you take? ---------- */
export const VARIANT_HOLDS = ["Wind{45}", "Temperature{-3}", "Fault{\"cable\"}"] as const;
export type VariantHold = (typeof VARIANT_HOLDS)[number];
export const VARIANT_ASKS = {
  "std::get<Wind>(m)": '    std::cout << std::get<Wind>(m).kmh << "\\n";',
  "std::get<Temperature>(m)": '    std::cout << std::get<Temperature>(m).celsius << "\\n";',
  "std::get_if<Wind>(&m)": '    if (const Wind* w = std::get_if<Wind>(&m)) {\n        std::cout << w->kmh << "\\n";\n    } else {\n        std::cout << "nullptr\\n";\n    }',
  "std::holds_alternative<Fault>(m)": '    std::cout << std::holds_alternative<Fault>(m) << "\\n";',
  "m.index()": '    std::cout << m.index() << "\\n";',
  "std::visit(Show{}, m)": "    std::visit(Show{}, m);",
} as const;
export type VariantAsk = keyof typeof VARIANT_ASKS;
export const variantProgram = (h: VariantHold, a: VariantAsk) => ["#include <iostream>", "#include <string>", "#include <variant>", "",
  "struct Wind {", "    int kmh = 0;", "};", "struct Temperature {", "    int celsius = 0;", "};", "struct Fault {", "    std::string text;", "};", "", "using Message = std::variant<Wind, Temperature, Fault>;", "",
  "struct Show {", '    void operator()(const Wind& w) const { std::cout << "wind " << w.kmh << "\\n"; }', '    void operator()(const Temperature& t) const { std::cout << "temperature " << t.celsius << "\\n"; }', '    void operator()(const Fault& f) const { std::cout << "fault " << f.text << "\\n"; }', "};", "",
  "int main() {", `    Message m = ${h};`, VARIANT_ASKS[a], "    return 0;", "}"].join("\n");
/** What the program prints, or null when std::get throws. */
export function variantRun(h: VariantHold, a: VariantAsk): string | null {
  const i = VARIANT_HOLDS.indexOf(h), value = ["45", "-3", "cable"][i];
  if (a === "std::get<Wind>(m)") return i === 0 ? "45\n" : null;
  if (a === "std::get<Temperature>(m)") return i === 1 ? "-3\n" : null;
  if (a === "std::get_if<Wind>(&m)") return i === 0 ? "45\n" : "nullptr\n";
  if (a === "std::holds_alternative<Fault>(m)") return i === 2 ? "1\n" : "0\n";
  if (a === "m.index()") return `${i}\n`;
  return `${["wind", "temperature", "fault"][i]} ${value}\n`;
}
const VARIANT_GOALS = [["throw", "Make std::get throw."], ["null", "Get a nullptr instead of an exception."], ["index", "Make m.index() print 2."], ["visit", "Let std::visit show a temperature."], ["safe", "Take the wind value without any risk of an exception."]] as const;
export function VariantLabCpp() {
  const [h, setH] = useState<VariantHold>("Wind{45}");
  const [a, setA] = useState<VariantAsk>("std::get<Wind>(m)");
  const [won, setWon] = useState<Won>(new Set());
  const check = (nh: VariantHold, na: VariantAsk) => {
    const out = variantRun(nh, na);
    add(setWon, out === null && "throw"); add(setWon, out === "nullptr\n" && "null"); add(setWon, na === "m.index()" && out === "2\n" && "index");
    add(setWon, na.startsWith("std::visit") && nh.startsWith("Temperature") && "visit"); add(setWon, na === "std::get_if<Wind>(&m)" && out === "45\n" && "safe");
  };
  const out = variantRun(h, a), kind = h.split("{")[0];
  const say = out === null ? `m holds a ${kind}. std::get for another type throws std::bad_variant_access, and nobody catches it.`
    : a.startsWith("std::get_if") ? (out === "nullptr\n" ? `get_if asks first. m holds a ${kind}, not a Wind, so the answer is a null pointer and no exception.` : "get_if found a Wind and gives a pointer to it.")
    : a.startsWith("std::visit") ? `visit looks at the index and calls the operator() for ${kind}.`
    : a === "m.index()" ? `${kind} is number ${VARIANT_HOLDS.indexOf(h)} in the list Wind, Temperature, Fault. Counting starts at 0.`
    : a.startsWith("std::holds") ? `holds_alternative only asks. It never throws.` : `m holds a ${kind}, so std::get may take it.`;
  return (
    <section className="box turn lab wide" aria-label="What is inside the variant?">
      <div className="head"><span>What is inside the variant?</span>{count(won, VARIANT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">m is a Message: a Wind, a Temperature or a Fault. Choose what it holds and how you ask. Say what happens before you look.</p>
        <div className="settings">
          <label>m holds <select className="mono" value={h} onChange={(e) => { const n = e.target.value as VariantHold; setH(n); check(n, a); }}>{VARIANT_HOLDS.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>You ask with <select className="mono" value={a} onChange={(e) => { const n = e.target.value as VariantAsk; setA(n); check(h, n); }}>{(Object.keys(VARIANT_ASKS) as VariantAsk[]).map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <div className="cao-gap"><CodeView code={`Message m = ${h};\n${VARIANT_ASKS[a].replace(/^ {4}/gm, "")}`} language="cpp" label="The lines in main" /></div>
        <div className="kept cao-gap"><span>m.index()</span><Flap text={String(VARIANT_HOLDS.indexOf(h))} /></div>
        <pre className="out cao-gap" role="group" aria-label="Output">{out ?? "terminate called after throwing an instance of 'std::bad_variant_access'"}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={VARIANT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- string_view: a window onto letters ---------- */
export const VIEW_OPS = ["v.remove_prefix(1);", "v.remove_suffix(1);", "v = v.substr(0, v.find(';'));", "v.remove_prefix(v.find(';') + 1);", "text[0] = 'H';", "v = text;"] as const;
export type ViewOp = (typeof VIEW_OPS)[number];
export interface View { text: string; start: number; len: number }
export const VIEW_START: View = { text: "Valley;wind;45", start: 0, len: 14 };
export const viewShows = (v: View) => v.text.slice(v.start, v.start + v.len);
/** Whether the line is allowed now: removing from an empty view is undefined behaviour. */
export const viewAllowed = (v: View, op: ViewOp) => !(op === "v.remove_prefix(1);" || op === "v.remove_suffix(1);") || v.len > 0;
export function viewStep(v: View, op: ViewOp): View {
  const at = viewShows(v).indexOf(";");
  if (op === "v.remove_prefix(1);") return { ...v, start: v.start + 1, len: v.len - 1 };
  if (op === "v.remove_suffix(1);") return { ...v, len: v.len - 1 };
  if (op === "v = v.substr(0, v.find(';'));") return at < 0 ? v : { ...v, len: at };
  if (op === "v.remove_prefix(v.find(';') + 1);") return at < 0 ? v : { ...v, start: v.start + at + 1, len: v.len - at - 1 };
  if (op === "text[0] = 'H';") return { ...v, text: "H" + v.text.slice(1) };
  return { ...v, start: 0, len: v.text.length };
}
export const viewProgram = (ops: readonly ViewOp[]) => ["#include <iostream>", "#include <string>", "#include <string_view>", "", "int main() {", '    std::string text = "Valley;wind;45";', "    std::string_view v = text;",
  ...ops.flatMap((o) => [`    ${o}`, '    std::cout << "[" << v << "]\\n";']), "    return 0;", "}"].join("\n");
export function viewRun(ops: readonly ViewOp[]) { let v = VIEW_START; return ops.map((o) => { v = viewStep(v, o); return `[${viewShows(v)}]\n`; }).join(""); }
const VIEW_GOALS = [["station", "Make the view show only the station."], ["kind", "Make the view show only wind."], ["sees", "Change the text, and see the change through the view."], ["empty", "Make the view empty."], ["npos", "Find out what v.find(';') + 1 does when there is no ; left."]] as const;
export function ViewLabCpp() {
  const [v, setV] = useState(VIEW_START);
  const [last, setLast] = useState<ViewOp | null>(null);
  const [wrapped, setWrapped] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const give = (op: ViewOp) => {
    if (!viewAllowed(v, op)) return;
    const n = viewStep(v, op), shows = viewShows(n);
    setV(n); setLast(op); setWrapped(op === "v.remove_prefix(v.find(';') + 1);" && !viewShows(v).includes(";"));
    add(setWon, /^[VH]alley$/.test(shows) && "station"); add(setWon, shows === "wind" && "kind");
    add(setWon, op === "text[0] = 'H';" && n.start === 0 && n.len > 0 && "sees"); add(setWon, n.len === 0 && "empty");
    add(setWon, op === "v.remove_prefix(v.find(';') + 1);" && !viewShows(v).includes(";") && "npos");
  };
  const say = !last ? "v looks at all 14 letters of text. It owns none of them."
    : last === "text[0] = 'H';" ? (v.start === 0 && v.len > 0 ? "The view shows the new letter: it looks at text itself, it is not a copy." : "text changed, but its first letter is outside the window.")
    : wrapped ? "No ; was left, so find gave npos, the largest number. npos + 1 wraps around to 0, and nothing is removed."
    : last === "v = text;" ? "The window is opened again onto the whole text." : "Only the window changed. text still holds all its letters.";
  return (
    <section className="box turn lab wide" aria-label="A window onto letters">
      <div className="head"><span>A window onto letters</span>{count(won, VIEW_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">text owns the letters, v is a window onto them. Give the lines one by one, and say what v shows before you look.</p>
        <div className="row" role="group" aria-label="Lines">{VIEW_OPS.map((o) => <button key={o} type="button" className="btn mono" disabled={!viewAllowed(v, o)} onClick={() => give(o)}>{o}</button>)}</div>
        <p className="mono cao-gap" aria-label="The letters of text">{[...v.text].map((c, i) => <span key={i} className={i >= v.start && i < v.start + v.len ? "kept" : "muted"}>{c}</span>)}</p>
        <div className="kept cao-gap"><span>v starts at</span><Flap text={String(v.start)} /><span>v.size()</span><Flap text={String(v.len)} /></div>
        <pre className="out cao-gap" role="group" aria-label="Output">{`[${viewShows(v)}]`}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row cao-gap"><button type="button" className="btn" onClick={() => { setV(VIEW_START); setLast(null); setWrapped(false); }}>Start again</button></div>
        <Goals items={VIEW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- ranges: a pipeline of steps ---------- */
export const PIPE_WINDS = [12, 45, 30, 52, 41, 8, 60, 47] as const;
export const PIPE_STEPS = {
  "filter(w > 40)": { code: "std::views::filter([](int w) { return w > 40; })", apply: (v: number[]) => v.filter((w) => w > 40) },
  "filter(w < 20)": { code: "std::views::filter([](int w) { return w < 20; })", apply: (v: number[]) => v.filter((w) => w < 20) },
  "transform(km/h)": { code: "std::views::transform([](int w) { return w * 36 / 10; })", apply: (v: number[]) => v.map((w) => Math.trunc((w * 36) / 10)) },
  "take(3)": { code: "std::views::take(3)", apply: (v: number[]) => v.slice(0, 3) },
  "drop(2)": { code: "std::views::drop(2)", apply: (v: number[]) => v.slice(2) },
  reverse: { code: "std::views::reverse", apply: (v: number[]) => [...v].reverse() },
} as const;
export type PipeStep = keyof typeof PIPE_STEPS;
export const PIPE_MAX = 4;
/** The values after the vector and after each step. */
export const pipeFlow = (steps: readonly PipeStep[]) => steps.reduce<number[][]>((acc, s) => [...acc, PIPE_STEPS[s].apply(acc[acc.length - 1])], [[...PIPE_WINDS]]);
export const pipeLines = (steps: readonly PipeStep[]) => ["auto report = winds", ...steps.map((s) => `    | ${PIPE_STEPS[s].code}`)].join("\n") + ";";
export const pipeProgram = (steps: readonly PipeStep[]) => ["#include <iostream>", "#include <ranges>", "#include <vector>", "", "int main() {", `    std::vector<int> winds = {${PIPE_WINDS.join(", ")}};`,
  ...pipeLines(steps).split("\n").map((l) => `    ${l}`), "    for (int k : report) {", '        std::cout << k << "\\n";', "    }", "    return 0;", "}"].join("\n");
export const pipeRun = (steps: readonly PipeStep[]) => pipeFlow(steps).at(-1)!.map((k) => `${k}\n`).join("");
const PIPE_GOALS = [["report", "Print 162, 187 and 147: the report of the lesson."], ["order", "Use filter and take(3) in the order that gives fewer than three values."], ["empty", "Build a pipeline that prints nothing at all."], ["back", "Print the strong winds in km/h, the last one first."], ["calm", "Print only the calm winds, in km/h."]] as const;
export function PipeLabCpp() {
  const [steps, setSteps] = useState<PipeStep[]>([]);
  const [won, setWon] = useState<Won>(new Set());
  const change = (n: PipeStep[]) => {
    setSteps(n);
    const out = pipeFlow(n).at(-1)!, has = (s: PipeStep) => n.includes(s), at = (s: PipeStep) => n.indexOf(s);
    add(setWon, out.join() === "162,187,147" && "report");
    add(setWon, has("take(3)") && has("filter(w > 40)") && at("take(3)") < at("filter(w > 40)") && out.length < 3 && "order");
    add(setWon, n.length > 0 && out.length === 0 && "empty");
    add(setWon, out.join() === "169,216,147,187,162" && "back");
    add(setWon, out.join() === "43,28" && "calm");
  };
  const flow = pipeFlow(steps), last = steps[steps.length - 1];
  const say = !last ? "No step yet: the loop walks through the vector as it is."
    : flow.at(-1)!.length === 0 ? "Nothing comes out: some step let no value through."
    : last.startsWith("filter") ? "filter lets only some values through. The others never reach the next step."
    : last.startsWith("transform") ? "transform changes each value that reaches it. The step after it sees km/h, not m/s."
    : last === "reverse" ? "reverse walks through what reaches it from the end." : "take and drop count the values that reach them, not the values of the vector.";
  return (
    <section className="box turn lab wide" aria-label="Build a pipeline">
      <div className="head"><span>Build a pipeline</span>{count(won, PIPE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Add steps one by one, at most four. Before you look, say which values come out at the end.</p>
        <div className="row" role="group" aria-label="Steps">{(Object.keys(PIPE_STEPS) as PipeStep[]).map((s) => <button key={s} type="button" className="btn mono" disabled={steps.length >= PIPE_MAX} onClick={() => change([...steps, s])}>| {s}</button>)}</div>
        <div className="cao-gap"><CodeView code={pipeLines(steps)} language="cpp" label="The pipeline" /></div>
        <table className="cao-gap"><tbody>{flow.map((vals, i) => <tr key={i}><th scope="row" className="mono">{i === 0 ? "winds" : `| ${steps[i - 1]}`}</th><td className="mono">{vals.length ? vals.join(" ") : "(nothing)"}</td></tr>)}</tbody></table>
        <pre className="out cao-gap" role="group" aria-label="Output">{pipeRun(steps)}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row cao-gap"><button type="button" className="btn" disabled={!steps.length} onClick={() => setSteps(steps.slice(0, -1))}>Remove the last step</button><button type="button" className="btn" onClick={() => setSteps([])}>Start again</button></div>
        <Goals items={PIPE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- chrono: a number with a unit ---------- */
export const TIME_UNITS = { "std::chrono::hours": 3_600_000, "std::chrono::minutes": 60_000, "std::chrono::seconds": 1000, "std::chrono::milliseconds": 1 } as const;
export type TimeUnit = keyof typeof TIME_UNITS;
export const TIME_VALUES = { "100s": 100_000, "1700ms": 1700, "140s": 140_000, "2min": 120_000, "1h": 3_600_000 } as const;
export type TimeValue = keyof typeof TIME_VALUES;
export const TIME_WAYS = ["=", "duration_cast", "round", "ceil"] as const;
export type TimeWay = (typeof TIME_WAYS)[number];
const unitOf = (v: TimeValue) => (v.endsWith("ms") ? 1 : v.endsWith("min") ? 60_000 : v.endsWith("h") ? 3_600_000 : 1000);
export const timeLine = (u: TimeUnit, v: TimeValue, w: TimeWay) => (w === "=" ? `${u} x = ${v};` : `auto x = std::chrono::${w}<${u}>(${v});`);
export const timeProgram = (u: TimeUnit, v: TimeValue, w: TimeWay) => ["#include <chrono>", "#include <iostream>", "", "using namespace std::chrono_literals;", "", "int main() {", `    ${timeLine(u, v, w)}`, '    std::cout << x.count() << "\\n";', "    return 0;", "}"].join("\n");
/** x.count(), or null when the compiler refuses a conversion that could lose part of the value. */
export function timeRun(u: TimeUnit, v: TimeValue, w: TimeWay): number | null {
  const to = TIME_UNITS[u], ms = TIME_VALUES[v];
  if (w === "=") return unitOf(v) % to === 0 ? ms / to : null;
  return w === "duration_cast" ? Math.trunc(ms / to) : w === "ceil" ? Math.ceil(ms / to) : Math.round(ms / to);
}
const TIME_GOALS = [["refused", "Get a refusal from the compiler."], ["cut", "Lose part of a value with duration_cast."], ["differ", "Make round give more than duration_cast."], ["ms", "Turn 1h into milliseconds with a plain =."], ["up", "Make ceil give 1 for less than a tenth of the unit."]] as const;
export function ChronoLabCpp() {
  const [u, setU] = useState<TimeUnit>("std::chrono::seconds");
  const [v, setV] = useState<TimeValue>("100s");
  const [w, setW] = useState<TimeWay>("=");
  const [won, setWon] = useState<Won>(new Set());
  const pick = (nu: TimeUnit, nv: TimeValue, nw: TimeWay) => {
    setU(nu); setV(nv); setW(nw);
    const x = timeRun(nu, nv, nw), exact = TIME_VALUES[nv] / TIME_UNITS[nu];
    add(setWon, x === null && "refused"); add(setWon, nw === "duration_cast" && x !== exact && "cut");
    add(setWon, nw === "round" && x !== null && x > Math.trunc(exact) && "differ"); add(setWon, nw === "=" && nv === "1h" && nu.endsWith("milliseconds") && "ms");
    add(setWon, nw === "ceil" && x === 1 && exact < 0.1 && "up");
  };
  const x = timeRun(u, v, w), exact = TIME_VALUES[v] / TIME_UNITS[u], name = u.replace("std::chrono::", "");
  const say = x === null ? `${v} is not a whole number of ${name}. A plain = could lose a part, so the compiler refuses. Say how to cut: duration_cast, round or ceil.`
    : w === "=" ? `Every ${v.replace(/[0-9]/g, "")} is a whole number of ${name}, so = is safe and the compiler multiplies for you.`
    : x === exact ? `${v} is exactly ${x} ${name}: nothing is lost.`
    : w === "duration_cast" ? `${v} is ${+exact.toFixed(4)} ${name}. duration_cast cuts the rest away, towards zero.`
    : w === "round" ? `${v} is ${+exact.toFixed(4)} ${name}. round goes to the nearest whole number.` : `${v} is ${+exact.toFixed(4)} ${name}. ceil goes up to the next whole number.`;
  return (
    <section className="box turn lab wide" aria-label="A number with a unit">
      <div className="head"><span>A number with a unit</span>{count(won, TIME_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a value, the unit of x, and how the value gets in. Say what x.count() prints, or whether the compiler refuses, before you look.</p>
        <div className="settings">
          <label>The value <select className="mono" value={v} onChange={(e) => pick(u, e.target.value as TimeValue, w)}>{(Object.keys(TIME_VALUES) as TimeValue[]).map((o) => <option key={o}>{o}</option>)}</select></label>
          <label>x is in <select className="mono" value={u} onChange={(e) => pick(e.target.value as TimeUnit, v, w)}>{(Object.keys(TIME_UNITS) as TimeUnit[]).map((o) => <option key={o}>{o}</option>)}</select></label>
          <label>It gets in with <select className="mono" value={w} onChange={(e) => pick(u, v, e.target.value as TimeWay)}>{TIME_WAYS.map((o) => <option key={o}>{o}</option>)}</select></label>
        </div>
        <div className="cao-gap"><CodeView code={`${timeLine(u, v, w)}\nstd::cout << x.count() << "\\n";`} language="cpp" label="The lines in main" /></div>
        <pre className="out cao-gap" role="group" aria-label="Output">{x === null ? "error: conversion from duration to non-scalar type requested" : `${x}`}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={TIME_GOALS} won={won} />
      </div>
    </section>
  );
}
