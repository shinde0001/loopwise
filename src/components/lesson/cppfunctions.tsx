"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { route } from "./functions";
import { count, Goals } from "./start";

/* Interactive parts for the C++ module "Functions". The rules are exported, so they can be tested against the real compiler. */

/* ---------- Why functions exist: which line runs next? ---------- */
export const ROUTES: readonly Parameters<typeof route>[0][] = [
  { name: "One call",
    code: '#include <iostream>\n\nvoid print_line() {\n    std::cout << "----------\\n";\n}\n\nint main() {\n    std::cout << "Car 1\\n";\n    print_line();\n    std::cout << "Car 2\\n";\n    return 0;\n}',
    functions: { print_line: [{ line: 4, out: "----------\n" }], main: [{ line: 8, out: "Car 1\n" }, { line: 9, call: "print_line" }, { line: 10, out: "Car 2\n" }, { line: 11 }] } },
  { name: "Three functions",
    code: '#include <iostream>\n\nvoid close_doors() {\n    std::cout << "Doors closed\\n";\n}\n\nvoid stop_car() {\n    std::cout << "Stop\\n";\n}\n\nvoid ring() {\n    std::cout << "Ding\\n";\n}\n\nint main() {\n    ring();\n    close_doors();\n    ring();\n    return 0;\n}',
    functions: { close_doors: [{ line: 4, out: "Doors closed\n" }], stop_car: [{ line: 8, out: "Stop\n" }], ring: [{ line: 12, out: "Ding\n" }], main: [{ line: 16, call: "ring" }, { line: 17, call: "close_doors" }, { line: 18, call: "ring" }, { line: 19 }] } },
  { name: "A call in a call",
    code: '#include <iostream>\n\nvoid ring() {\n    std::cout << "Ding\\n";\n}\n\nvoid announce() {\n    ring();\n    std::cout << "Please board\\n";\n    ring();\n}\n\nint main() {\n    announce();\n    std::cout << "Car 1 leaves\\n";\n    return 0;\n}',
    functions: { ring: [{ line: 4, out: "Ding\n" }], announce: [{ line: 8, call: "ring" }, { line: 9, out: "Please board\n" }, { line: 10, call: "ring" }], main: [{ line: 14, call: "announce" }, { line: 15, out: "Car 1 leaves\n" }, { line: 16 }] } },
];
const ROUTE_FIRST = "Nothing has run yet. Which line runs first? Choose it in the program.";
export function CallRouteCpp() {
  const [n, setN] = useState(0);
  const [at, setAt] = useState(0);
  const [say, setSay] = useState(ROUTE_FIRST);
  const [solved, setSolved] = useState(new Set<number>());
  const t = ROUTES[n], { path, out } = route(t);
  const now = path[at - 1], next = path[at], over = at === path.length, waiting = next?.notes ?? [];
  const choose = (i: number) => { setN(i); setAt(0); setSay(ROUTE_FIRST); };
  const pick = (line: number) => {
    if (over) return;
    if (line === next.line) {
      setAt(at + 1);
      if (at + 1 === path.length) { setSolved((s) => new Set(s).add(n)); return setSay(`Right. The program is finished after ${path.length} steps, and you knew every one of them.`); }
      return setSay(next.call ? `Right. This line calls ${next.call}, so line ${next.line} has to wait. Where does the program go?` : `Right. Line ${next.line} has run. What comes next?`);
    }
    setSay(!Object.values(t.functions).flat().some((s) => s.line === line) ? `Line ${line} is empty, or it only shows where something begins or ends. Choose a line that does something.`
      : !now ? "Not this one. Every C++ program begins in main, wherever main stands in the file."
      : now.call ? `Line ${now.line} is a call of ${now.call}. First the body of ${now.call} must run. Where does it stand?`
      : waiting.length < now.notes.length ? "This function has no more lines. Look at the calls that were waiting. The newest one is at the end. The program goes on below it."
      : "The last line was not a call, and there is still a line below it in the same function.");
  };
  return (
    <section className="box turn lab" aria-label="Which line runs next?">
      <div className="head"><span>Which line runs next?</span><small className="muted">{solved.size} of {ROUTES.length} programs done</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{ROUTES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{x.name}</button>)}</div>
        <p className="lead-in">You are the computer. Choose the line that runs next, again and again, until the program is finished.</p>
        <CodeView code={t.code} language="cpp" active={now?.line} onLine={pick} label="Program. Choose the line that runs next." />
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="way-back"><span>Calls that are waiting</span><div>{waiting.map((l, i) => <Flap key={i} text={`line ${l}`} />)}{!waiting.length && <span className="muted">none</span>}</div></div>
        <pre tabIndex={0} className="out" role="group" aria-label="Screen">{(over ? out : next.out) || " "}</pre>
        <div className="row"><button type="button" className="btn" disabled={!at} onClick={() => choose(n)}>Start again</button></div>
      </div>
    </section>
  );
}

/* ---------- Parameters and return values: printed, or given back? ---------- */
export const BODIES_CPP = {
  prints: { name: "It prints the price", type: "void", code: '    std::cout << guests * 1800 << "\\n";' },
  returns: { name: "It returns the price", type: "int", code: "    return guests * 1800;" },
  both: { name: "It prints and returns", type: "int", code: '    int cost = guests * 1800;\n    std::cout << cost << "\\n";\n    return cost;' },
} as const;
export type BodyCpp = keyof typeof BODIES_CPP;
export const USES_CPP = [
  { name: "Only call it", code: "    price(3);" },
  { name: "Print the result", code: '    std::cout << price(3) << "\\n";' },
  { name: "Add 200 for a bag, then print", code: '    std::cout << price(3) + 200 << "\\n";' },
] as const;
export const priceProgram = (b: BodyCpp, use: number) => `#include <iostream>\n\n${BODIES_CPP[b].type} price(int guests) {\n${BODIES_CPP[b].code}\n}\n\nint main() {\n${USES_CPP[use].code}\n    return 0;\n}`;
/** What stands on the screen, and what the call gives back. `refused` means that the compiler does not accept the program. */
export function priceResult(b: BodyCpp, use: number) {
  const refused = b === "prints" && use > 0;
  const shown = refused ? [] : [...(b === "returns" ? [] : ["5400"]), ...(use === 0 ? [] : [use === 1 ? "5400" : "5600"])];
  return { refused, shown, back: b === "prints" ? "nothing" : "5400" };
}
const PRICE_GOALS = [["sum", "Show 5600, and nothing else."], ["twice", "Show 5400 two times, although price is called only once."], ["lost", "Let the price come back, but let nobody see or use it."], ["refused", "Get a program that the compiler refuses."]] as const;
export function ReturnLabCpp() {
  const [s, setS] = useState<{ body: BodyCpp; use: number }>({ body: "prints", use: 0 });
  const [won, setWon] = useState(new Set<string>());
  const r = priceResult(s.body, s.use);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = priceResult(n.body, n.use), shown = x.shown.join();
    setS(n);
    const goal = x.refused ? "refused" : shown === "5600" ? "sum" : shown === "5400,5400" ? "twice" : !shown ? "lost" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab wide" aria-label="Printed or given back?">
      <div className="head"><span>Printed or given back?</span>{count(won, PRICE_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>What does the function do? <select value={s.body} onChange={(e) => change({ body: e.target.value as BodyCpp })}>{(Object.keys(BODIES_CPP) as BodyCpp[]).map((b) => <option key={b} value={b}>{BODIES_CPP[b].name}</option>)}</select></label>
          <label>What does main do with it? <select value={s.use} onChange={(e) => change({ use: Number(e.target.value) })}>{USES_CPP.map((u, i) => <option key={u.name} value={i}>{u.name}</option>)}</select></label>
        </div>
        <div style={{ marginTop: "1.1rem" }}><CodeView code={priceProgram(s.body, s.use)} language="cpp" label="Your program" /></div>
        <div className="two-places" style={{ marginTop: "1.1rem" }}><div><span>On the screen</span><Flap text={r.shown.join(", then ") || "nothing"} /></div><div><span>Comes back from the call</span><Flap text={r.back} /></div></div>
        <p className="lab-says" aria-live="polite">{r.refused ? "The compiler refuses this program. The type void says that nothing comes back, but main wants to use a value. The program does not even start."
          : s.body === "prints" ? "The function has put the price on the screen. main has received nothing, so it could not calculate with it."
          : s.use === 0 ? `The 5400 comes back, but this line does nothing with it. It is lost.${s.body === "both" ? " You see only what the function itself has printed." : ""}`
          : `The call is replaced by its value, 5400. ${s.use === 2 ? "main adds 200 and prints 5600." : "main prints it."}${s.body === "both" ? " The function had already printed 5400 before that." : ""}`}</p>
        <Goals items={PRICE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Scope: which place does a name mean? ---------- */
export interface SpeedPlaces { outside: boolean; parameter: boolean; local: boolean; block: boolean }
export const speedProgram = (p: SpeedPlaces) => [
  "#include <iostream>", "", ...(p.outside ? ["int speed = 10;", ""] : []),
  `void show(${p.parameter ? "int speed" : ""}) {`, ...(p.local ? ["    int speed = 20;"] : []),
  "    {", ...(p.block ? ["        int speed = 30;"] : []), '        std::cout << speed << "\\n";', "    }",
  '    std::cout << speed << "\\n";', "}", "", "int main() {", `    show(${p.parameter ? "40" : ""});`, '    std::cout << speed << "\\n";', "    return 0;", "}",
].join("\n");
/** The value that each of the three prints would show. null means: the name is not known there. */
export function speedFound(p: SpeedPlaces) {
  const outer = p.outside ? 10 : null;
  const after = p.local ? 20 : p.parameter ? 40 : outer;
  const seen = [p.block ? 30 : after, after, outer] as const;
  return { seen, error: p.parameter && p.local ? "twice" as const : seen.includes(null) ? "unknown" as const : null };
}
const SPEED_SWITCHES = [["outside", "outside all functions: 10"], ["parameter", "as a parameter: 40"], ["local", "in the body of show: 20"], ["block", "in the inner block: 30"]] as const;
const SPEED_GOALS = [["same", "Print 10 three times."], ["three", "Print 30, then 20, then 10."], ["passed", "Print 40, 40 and 10."], ["main", "Let show know the name speed everywhere, while main does not know it."], ["twice", "Create the same name twice in one place, so that the compiler refuses it."]] as const;
export function ScopeLabCpp() {
  const [p, setP] = useState<SpeedPlaces>({ outside: true, parameter: false, local: false, block: true });
  const [won, setWon] = useState(new Set<string>());
  const f = speedFound(p);
  const change = (key: keyof SpeedPlaces) => {
    const n = { ...p, [key]: !p[key] }, x = speedFound(n), seen = x.seen.join();
    setP(n);
    const goal = x.error === "twice" ? "twice" : seen === "10,10,10" ? "same" : seen === "30,20,10" ? "three" : seen === "40,40,10" ? "passed" : x.seen[2] === null && x.seen[0] !== null && x.seen[1] !== null ? "main" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  const word = (v: number | null) => (f.error === "twice" ? "?" : v === null ? "unknown" : String(v));
  return (
    <section className="box turn lab wide" aria-label="Which speed is meant?">
      <div className="head"><span>Which speed is meant?</span>{count(won, SPEED_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">There are four places where a variable called <code>speed</code> can be created. Switch each one on or off. Before every change, guess the three values.</p>
        <div className="row" role="group" aria-label="Places for speed">{SPEED_SWITCHES.map(([key, name]) => <button key={key} type="button" className="btn" aria-pressed={p[key]} onClick={() => change(key)}>{name}</button>)}</div>
        <div style={{ marginTop: "1.1rem" }}><CodeView code={speedProgram(p)} language="cpp" label="Your program" /></div>
        <div className="two-places three" style={{ marginTop: "1.1rem" }}>{["In the inner block", "Below the inner block", "In main"].map((x, i) => <div key={x}><span>{x}</span><Flap text={word(f.seen[i])} /></div>)}</div>
        <p className="lab-says" aria-live="polite">{f.error === "twice" ? "The compiler refuses this. A parameter already belongs to the body of the function, so the same name cannot be created there again."
          : f.error ? `The compiler refuses this, and nothing is printed. ${f.seen[1] === null ? "In show, at least one line uses speed where no variable of this name can be seen." : "main cannot look into show. The names of show belong to show."}`
          : `It works. Each line looks in its own block first, then further out. ${new Set(f.seen).size === 1 ? "Here, all three find the speed that stands outside." : "The first speed on this way is the one that is used."}`}</p>
        <Goals items={SPEED_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- References: a copy, or the original? ---------- */
export const KINDS = { copy: "int guests", ref: "int& guests", look: "const int& guests" } as const;
export type Kind = keyof typeof KINDS;
export const GIVEN = { variable: "a variable", fixed: "a const variable", number: "the number 12" } as const;
export type Given = keyof typeof GIVEN;
export interface Boarding { kind: Kind; given: Given; adds: boolean }
export const boardProgram = (b: Boarding) => `#include <iostream>\n\nvoid board(${KINDS[b.kind]}) {\n${b.adds ? "    guests = guests + 5;\n" : ""}    std::cout << guests << "\\n";\n}\n\nint main() {\n    ${b.given === "fixed" ? "const int" : "int"} waiting = 12;\n    board(${b.given === "number" ? "12" : "waiting"});\n    std::cout << waiting << "\\n";\n    return 0;\n}`;
/** The two printed values, or the place that the compiler refuses. */
export function boarded({ kind, given, adds }: Boarding): { refused: "function" | "call" } | { refused: null; inside: number; main: number } {
  if (kind === "look" && adds) return { refused: "function" };
  if (kind === "ref" && given !== "variable") return { refused: "call" };
  const inside = adds ? 17 : 12;
  return { refused: null, inside, main: kind === "ref" ? inside : 12 };
}
const BOARD_GOALS = [["copy", "Let the function print 17, while waiting stays 12."], ["change", "Change waiting itself to 17."], ["look", "Let the function look at waiting without a copy, and without permission to change it."], ["function", "Make the compiler refuse a line in the function."], ["call", "Make the compiler refuse the call."]] as const;
export function ReferenceLabCpp() {
  const [b, setB] = useState<Boarding>({ kind: "copy", given: "variable", adds: false });
  const [won, setWon] = useState(new Set<string>());
  const r = boarded(b);
  const change = (part: Partial<Boarding>) => {
    const n = { ...b, ...part }, x = boarded(n);
    setB(n);
    const goal = x.refused ?? (x.main === 17 ? "change" : x.inside === 17 ? "copy" : n.kind === "look" && n.given !== "number" ? "look" : "");
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab wide" aria-label="A copy or the original?">
      <div className="head"><span>A copy or the original?</span>{count(won, BOARD_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The parameter <select value={b.kind} onChange={(e) => change({ kind: e.target.value as Kind })}>{(Object.keys(KINDS) as Kind[]).map((k) => <option key={k} value={k}>{KINDS[k]}</option>)}</select></label>
          <label>The call hands over <select value={b.given} onChange={(e) => change({ given: e.target.value as Given })}>{(Object.keys(GIVEN) as Given[]).map((k) => <option key={k} value={k}>{GIVEN[k]}</option>)}</select></label>
        </div>
        <div className="row" style={{ marginTop: "0.8rem" }}><button type="button" className="btn" aria-pressed={b.adds} onClick={() => change({ adds: !b.adds })}>The function adds 5</button></div>
        <div style={{ marginTop: "1.1rem" }}><CodeView code={boardProgram(b)} language="cpp" label="Your program" /></div>
        <div className="two-places" style={{ marginTop: "1.1rem" }}><div><span>guests, printed by board</span><Flap text={r.refused ? "refused" : String(r.inside)} /></div><div><span>waiting, printed by main</span><Flap text={r.refused ? "refused" : String(r.main)} /></div></div>
        <p className="lab-says" aria-live="polite">{r.refused === "function" ? "The compiler refuses the line that adds 5. const is a promise not to change anything through this name."
          : r.refused === "call" ? (b.given === "number" ? "The compiler refuses the call. int& asks for a variable that may be changed, and 12 is only a value." : "The compiler refuses the call. waiting is const, and int& would allow the function to change it.")
          : b.kind === "copy" ? `guests is a place of its own. The 12 was copied into it.${b.adds ? " The function changed only its copy." : ""}`
          : b.given === "number" ? "const int& accepts a plain value too. guests is a name for this value while the function runs."
          : `guests is a second name for waiting. There is only one place.${b.adds ? " Whoever changes guests changes waiting." : " Nobody changed it."}`}</p>
        <Goals items={BOARD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Overloads: which function does the compiler choose? ---------- */
export const SHOWS = [
  { id: "int", head: "void show(int n)", say: "int" },
  { id: "double", head: "void show(double x)", say: "double" },
  { id: "string", head: "void show(const std::string& text)", say: "string" },
  { id: "two", head: "void show(int n, int width = 4)", say: "int and width" },
] as const;
export type Show = (typeof SHOWS)[number]["id"];
export const SHOW_CALLS = [{ code: "show(12)", type: "int" }, { code: "show(2.5)", type: "double" }, { code: "show('A')", type: "char" }, { code: 'show("Edda")', type: "text" }, { code: "show(12, 6)", type: "pair" }] as const;
type CallType = (typeof SHOW_CALLS)[number]["type"];
/** How well a function fits: 0 the same type, 1 a small step (char to int), 2 a conversion. Nothing: it does not fit. */
const FIT: Record<CallType, Partial<Record<Show, number>>> = {
  int: { int: 0, two: 0, double: 2 }, double: { double: 0, int: 2, two: 2 }, char: { int: 1, two: 1, double: 2 }, text: { string: 2 }, pair: { two: 0 },
};
export function chosen(have: ReadonlySet<Show>, call: CallType): Show | "none" | "ambiguous" {
  const fits = SHOWS.map((s) => s.id).filter((id) => have.has(id) && FIT[call][id] !== undefined);
  if (!fits.length) return "none";
  const best = Math.min(...fits.map((id) => FIT[call][id]!)), top = fits.filter((id) => FIT[call][id] === best);
  return top.length === 1 ? top[0] : "ambiguous";
}
const SHOW_GOALS = [["exact", "Let show(2.5) reach the function for double."], ["cut", "Let show(2.5) reach a function for int, so that the .5 is lost."], ["letter", "Let show('A') reach the function for double."], ["ambiguous", "Make a call ambiguous: two functions fit equally well."], ["none", "Make a call that fits no function, although at least two exist."]] as const;
export function OverloadLabCpp() {
  const [have, setHave] = useState<ReadonlySet<Show>>(new Set<Show>(["int"]));
  const [n, setN] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const call = SHOW_CALLS[n], c = chosen(have, call.type);
  const change = (h: ReadonlySet<Show>, i: number) => {
    setHave(h); setN(i);
    const type = SHOW_CALLS[i].type, x = chosen(h, type);
    const goal = x === "ambiguous" ? "ambiguous" : x === "none" ? (h.size > 1 ? "none" : "") : type === "double" ? (x === "double" ? "exact" : "cut") : type === "char" && x === "double" ? "letter" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  const flip = (id: Show) => { const h = new Set(have); if (!h.delete(id)) h.add(id); change(h, n); };
  return (
    <section className="box turn lab" aria-label="Which show is called?">
      <div className="head"><span>Which show is called?</span>{count(won, SHOW_GOALS)}</div>
      <div className="pad">
        <p>These functions exist in the program:</p>
        <div className="row" role="group" aria-label="Functions in the program">{SHOWS.map((s) => <button key={s.id} type="button" className="btn mono" aria-pressed={have.has(s.id)} onClick={() => flip(s.id)}>{s.head.slice(5)}</button>)}</div>
        <p style={{ marginTop: "1rem" }}>And this is the call:</p>
        <div className="row" role="group" aria-label="The call">{SHOW_CALLS.map((x, i) => <button key={x.code} type="button" className="btn mono" aria-pressed={i === n} onClick={() => change(have, i)}>{x.code}</button>)}</div>
        <div className="two-places" style={{ marginTop: "1.1rem" }}><div><span>The compiler chooses</span><Flap text={c === "none" || c === "ambiguous" ? "error" : SHOWS.find((s) => s.id === c)!.say} /></div></div>
        <p className="lab-says" aria-live="polite">{c === "none" ? "No function fits this call. The compiler refuses the program."
          : c === "ambiguous" ? "Two functions fit equally well. The compiler does not guess. It refuses the program and calls it ambiguous."
          : FIT[call.type][c] === 0 ? `The types are exactly the same, so this function wins.${c === "two" && call.type !== "pair" ? " The missing width becomes 4." : ""}`
          : call.type === "text" ? "The text in quotes is turned into a std::string, and then it fits."
          : call.type === "char" ? (c === "double" ? "There is no better one, so the number of the letter, 65, is turned into a double." : "A char fits an int with a very small step. The function gets the number of the letter, 65.")
          : call.type === "double" ? "There is no better one, so 2.5 is turned into an int. The function gets 2. The compiler does not even warn." : "There is no function for int, so 12 is turned into a double."}</p>
        <Goals items={SHOW_GOALS} won={won} />
      </div>
    </section>
  );
}
