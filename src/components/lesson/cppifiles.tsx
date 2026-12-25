"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Intermediate module "Programs in several files". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };

/* ---------- Headers and source files: which piece belongs where? ---------- */
export const HOMES = ["wind.hpp", "wind.cpp", "main.cpp"] as const;
export type Home = (typeof HOMES)[number];
export interface Places { type: Home; body: Home; once: boolean }
const WIND = ["struct Wind {", "    int speed = 0;", "};", ""];
const CALM = ["bool is_calm(const Wind& w) {", "    return w.speed < 40;", "}", ""];
export const placesProgram = (p: Places) => [
  "// file: wind.hpp", ...(p.once ? ["#pragma once", ""] : []), ...(p.type === "wind.hpp" ? WIND : []), ...(p.body === "wind.hpp" ? CALM : ["bool is_calm(const Wind& w);", ""]),
  "// file: station.hpp", "#pragma once", '#include "wind.hpp"', "", "struct Station {", "    int number = 1;", "    Wind wind;", "};", "",
  "// file: wind.cpp", '#include "wind.hpp"', "", ...(p.type === "wind.cpp" ? WIND : []), ...(p.body === "wind.cpp" ? CALM : []),
  "// file: main.cpp", "#include <iostream>", '#include "wind.hpp"', '#include "station.hpp"', "", ...(p.type === "main.cpp" ? WIND : []), ...(p.body === "main.cpp" ? CALM : []),
  "int main() {", "    Station s;", '    std::cout << (is_calm(s.wind) ? "calm" : "windy") << "\\n";', "    return 0;", "}",
].join("\n");
export type PlacesVerdict = "unknown" | "twice" | "link" | "elsewhere" | "good";
export function placesVerdict(p: Places): PlacesVerdict {
  if (p.type !== "wind.hpp") return "unknown";
  if (!p.once) return "twice";
  return p.body === "wind.hpp" ? "link" : p.body === "main.cpp" ? "elsewhere" : "good";
}
const PLACES_SAY: Record<PlacesVerdict, [string, string]> = {
  unknown: ["wind.hpp: error: 'Wind' does not name a type", "The header uses the name Wind, but nobody has explained it above that line. The compiler reads from top to bottom, and a struct in a .cpp file comes too late or is not seen at all."],
  twice: ["wind.hpp: error: redefinition of 'struct Wind'", "main.cpp receives the text of wind.hpp two times: once directly, and once through station.hpp. A struct may be defined only once in each source file."],
  link: ["linker: multiple definition of 'is_calm(const Wind&)'", "Both .cpp files compile. But each of them has received the body of is_calm from the header, so there are two of them. The linker does not choose."],
  elsewhere: ["calm", "It works, and still the place is wrong. The next program that includes wind.hpp and adds wind.cpp will not find the body. It sits next to a main that nobody else can use."],
  good: ["calm", "The type and the declaration stand in the header, where everybody can read them. The body stands in wind.cpp, once."],
};
const PLACES_GOALS = [["good", "Build the program with every piece in the right place."], ["elsewhere", "Build a program that works, although one piece is in a bad place."], ["link", "Get an error from the linker."], ["twice", "Let the compiler meet struct Wind twice."], ["unknown", "Let a header use a name that nobody has explained."]] as const;
export function PlacesLabCpp() {
  const [p, setP] = useState<Places>({ type: "main.cpp", body: "wind.hpp", once: false });
  const [won, setWon] = useState<Won>(new Set());
  const v = placesVerdict(p), [screen, say] = PLACES_SAY[v];
  const change = (part: Partial<Places>) => { const n = { ...p, ...part }; setP(n); add(setWon, placesVerdict(n)); };
  const pick = (what: string, key: "type" | "body") => <label>{what} <select className="mono" value={p[key]} onChange={(e) => change({ [key]: e.target.value as Home })}>{HOMES.map((h) => <option key={h}>{h}</option>)}</select></label>;
  return (
    <section className="box turn lab wide" aria-label="Which piece belongs where?">
      <div className="head"><span>Which piece belongs where?</span>{count(won, PLACES_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Move the pieces between the files. Before each change, say who will complain: the compiler, the linker, or nobody.</p>
        <div className="settings">{pick("struct Wind stands in", "type")}{pick("The body of is_calm stands in", "body")}</div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={p.once} onClick={() => change({ once: !p.once })}>#pragma once in wind.hpp: {p.once ? "on" : "off"}</button></div>
        <div className="cif-gap"><CodeView code={placesProgram(p)} language="cpp" label="The four files" /></div>
        <pre className="out" role="group" aria-label="What happens">{screen}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={PLACES_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Building: source files, object files, program ---------- */
export type DeskOrder = "header" | "source" | "main.o" | "report.o" | "link" | "half" | "start";
export interface Desk {
  /** What the source files say now. */
  limit: 60 | 50; word: "Wind" | "Measured";
  /** What was true when each file was made. null: the file does not exist. */
  main: number | null; report: { limit: number; word: string } | null;
  program: { main: number; limit: number; word: string } | null;
}
export const DESK_START: Desk = { limit: 60, word: "Wind", main: null, report: null, program: null };
export const deskFiles = (d: Pick<Desk, "limit" | "word">) => ({
  "report.hpp": `#pragma once\n\nconst int wind_limit = ${d.limit};\n\nvoid report(int wind);\n`,
  "report.cpp": `#include <iostream>\n#include "report.hpp"\n\nvoid report(int wind) {\n    std::cout << "${d.word} " << wind << ": " << (wind > wind_limit ? "stop" : "go") << "\\n";\n}\n`,
  "main.cpp": `#include <iostream>\n#include "report.hpp"\n\nint main() {\n    std::cout << "Limit: " << wind_limit << "\\n";\n    report(55);\n    return 0;\n}\n`,
});
export const DESK_COMMANDS: Partial<Record<DeskOrder, string>> = {
  "main.o": "g++ -c main.cpp", "report.o": "g++ -c report.cpp", link: "g++ main.o report.o -o control", half: "g++ main.o -o control", start: "./control",
};
/** Carries out one order. `out` is what the terminal shows, `won` the goal that this order reaches. */
export function desk(d: Desk, order: DeskOrder): { desk: Desk; out: string; say: string; failed: boolean } {
  const done = (part: Partial<Desk>, say: string, out = "") => ({ desk: { ...d, ...part }, out, say, failed: false });
  const fail = (out: string, say: string, part: Partial<Desk> = {}) => ({ desk: { ...d, ...part }, out, say, failed: true });
  if (order === "header") return done({ limit: d.limit === 60 ? 50 : 60 }, "The text of report.hpp is different now. No object file and no program has noticed it.");
  if (order === "source") return done({ word: d.word === "Wind" ? "Measured" : "Wind" }, "The text of report.cpp is different now. Everything that was built before is still the old one.");
  if (order === "main.o") return done({ main: d.limit }, `main.o is new. It contains the limit ${d.limit}, because main.cpp includes report.hpp. The body of report is still missing in it, and the compiler does not mind.`);
  if (order === "report.o") return done({ report: { limit: d.limit, word: d.word } }, `report.o is new. It contains the body of report, with the limit ${d.limit}.`);
  if (order === "start") {
    if (!d.program) return fail("No such file or directory", "There is no program called control yet. Compile the parts, then link them.");
    const p = d.program, out = `Limit: ${p.main}\n${p.word} 55: ${55 > p.limit ? "stop" : "go"}`;
    return done({}, p.main !== p.limit ? `Look closely. main works with the limit ${p.main}, and report works with ${p.limit}. The two object files were made from different versions of the same header.`
      : p.limit !== d.limit || p.word !== d.word ? "The program works, but it is older than your text. Which commands are missing?" : "The program shows what your files say.", out);
  }
  const missing = [d.main === null && "main.o", order === "link" && !d.report && "report.o"].filter(Boolean);
  if (missing.length) return fail(`${missing.join(", ")}: No such file or directory`, "The linker joins object files. At least one of them does not exist yet.");
  if (order === "half") return fail("undefined reference to `report(int)'", "main.o calls report, and no file in this command contains its body. Now there is no program called control, not even an old one.", { program: null });
  return done({ program: { main: d.main!, limit: d.report!.limit, word: d.report!.word } }, "The linker has joined the two object files. It has not looked at any .cpp or .hpp file.");
}
export const deskStale = (d: Desk) => ({ "main.o": d.main !== null && d.main !== d.limit, "report.o": !!d.report && (d.report.limit !== d.limit || d.report.word !== d.word) });
const DESK_GOALS = [["runs", "Build the program and start it."], ["undefined", "Get the message: undefined reference."], ["old", "Change report.cpp and start the program: it still shows the old text."], ["two", "Now bring the change of report.cpp into the program without compiling main.cpp again."], ["split", "Build a program in which main and report disagree about the limit."]] as const;
export function BuildDeskCpp() {
  const [d, setD] = useState(DESK_START);
  const [last, setLast] = useState<{ order: DeskOrder; out: string; say: string } | null>(null);
  const [since, setSince] = useState<DeskOrder[]>([]);
  const [won, setWon] = useState<Won>(new Set());
  const give = (order: DeskOrder) => {
    const r = desk(d, order), now = r.desk, p = now.program, orders = [...since, order];
    setD(now); setLast({ order, out: r.out, say: r.say });
    setSince(order === "source" ? [order] : orders);
    if (order === "half" && d.main !== null) add(setWon, "undefined");
    if (order !== "start" || !p) return;
    const fresh = p.limit === now.limit && p.main === now.limit && p.word === now.word;
    if (fresh) add(setWon, "runs");
    if (p.word !== now.word) add(setWon, "old");
    if (fresh && orders[0] === "source" && !orders.includes("main.o")) add(setWon, "two");
    if (p.main !== p.limit) add(setWon, "split");
  };
  const stale = deskStale(d), files = deskFiles(d);
  const state = (made: boolean, old: boolean) => (!made ? "missing" : old ? "old" : "new");
  const programOld = !!d.program && (d.program.main !== d.limit || d.program.limit !== d.limit || d.program.word !== d.word);
  return (
    <section className="box turn lab wide" aria-label="The building desk">
      <div className="head"><span>The building desk</span>{count(won, DESK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">You have two source files and one header. Give the commands yourself, one at a time.</p>
        <div className="cif-files"><div><span className="mono small">report.hpp</span><pre className="mf-code" tabIndex={0} aria-label="report.hpp">{files["report.hpp"].trimEnd()}</pre></div><div><span className="mono small">report.cpp, the line that prints</span><pre className="mf-code" tabIndex={0} aria-label="The line that prints">{files["report.cpp"].split("\n")[4].trim()}</pre></div></div>
        <div className="row" role="group" aria-label="Change a file">
          <button type="button" className="btn" onClick={() => give("header")}>Change the limit in report.hpp to {d.limit === 60 ? 50 : 60}</button>
          <button type="button" className="btn" onClick={() => give("source")}>Change the word in report.cpp to {d.word === "Wind" ? "Measured" : "Wind"}</button>
        </div>
        <div className="row cif-gap" role="group" aria-label="Commands">{(Object.keys(DESK_COMMANDS) as DeskOrder[]).map((o) => <button key={o} type="button" className="btn cif-command" onClick={() => give(o)}>{DESK_COMMANDS[o]}</button>)}</div>
        <div className="two-places three cif-gap"><div><span>main.o</span><Flap text={state(d.main !== null, stale["main.o"])} /></div><div><span>report.o</span><Flap text={state(!!d.report, stale["report.o"])} /></div><div><span>control</span><Flap text={state(!!d.program, programOld)} /></div></div>
        <pre className="out cif-gap" role="group" aria-label="Terminal">{last && DESK_COMMANDS[last.order] ? `$ ${DESK_COMMANDS[last.order]}\n${last.out}` : "$ "}</pre>
        <p className="lab-says" aria-live="polite">{last?.say ?? "Nothing is built yet. Which command can work already, and which one cannot?"}</p>
        <Goals items={DESK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Namespaces: which function does the call find? ---------- */
export const USINGS = ["", "using north::max_speed;", "using namespace north;"] as const;
export const CALLS = ["max_speed()", "north::max_speed()", "::max_speed()", "north::night::max_speed()", "night::max_speed()"] as const;
export interface Lookup { global: boolean; using: (typeof USINGS)[number]; call: (typeof CALLS)[number] }
export const lookupProgram = (l: Lookup) => ["#include <iostream>", "", ...(l.global ? ["int max_speed() { return 10; }", ""] : []),
  "namespace north {", "    int max_speed() { return 8; }", "", "    namespace night {", "        int max_speed() { return 3; }", "    }", "}", "",
  "int main() {", ...(l.using ? [`    ${l.using}`] : []), `    std::cout << ${l.call} << "\\n";`, "    return 0;", "}"].join("\n");
/** The value that the call gives back, or why the compiler refuses. */
export function lookup({ global, using, call }: Lookup): number | "unknown" | "ambiguous" {
  if (call === "north::max_speed()") return 8;
  if (call === "north::night::max_speed()") return 3;
  if (call === "::max_speed()") return global ? 10 : "unknown";
  if (call === "night::max_speed()") return using === USINGS[2] ? 3 : "unknown";
  if (using === USINGS[1]) return 8;
  if (using === USINGS[2]) return global ? "ambiguous" : 8;
  return global ? 10 : "unknown";
}
const LOOKUP_GOALS = [["short", "Get 8 with the short call max_speed()."], ["hidden", "Get 8 with the short call, although a function outside all namespaces has the same name."], ["ambiguous", "Make the short call ambiguous."], ["night", "Get 3 without writing north:: in the call."], ["colons", "Get 10 although main has a using for north::max_speed."]] as const;
export function LookupLabCpp() {
  const [l, setL] = useState<Lookup>({ global: false, using: "", call: "max_speed()" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Lookup>) => {
    const n = { ...l, ...part }, r = lookup(n), short = n.call === "max_speed()";
    setL(n);
    if (short && r === 8) add(setWon, "short");
    if (short && r === 8 && n.global) add(setWon, "hidden");
    if (r === "ambiguous") add(setWon, "ambiguous");
    if (r === 3 && n.call === "night::max_speed()") add(setWon, "night");
    if (r === 10 && n.using === USINGS[1]) add(setWon, "colons");
  };
  const r = lookup(l);
  return (
    <section className="box turn lab wide" aria-label="Which max_speed is found?">
      <div className="head"><span>Which max_speed is found?</span>{count(won, LOOKUP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Three functions can have the same name here. Choose how main asks, and say the number before you look.</p>
        <div className="settings">
          <label>First line of main <select className="mono" value={l.using} onChange={(e) => change({ using: e.target.value as Lookup["using"] })}>{USINGS.map((u) => <option key={u} value={u}>{u || "(nothing)"}</option>)}</select></label>
          <label>The call <select className="mono" value={l.call} onChange={(e) => change({ call: e.target.value as Lookup["call"] })}>{CALLS.map((c) => <option key={c}>{c}</option>)}</select></label>
        </div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={l.global} onClick={() => change({ global: !l.global })}>A max_speed outside all namespaces: {l.global ? "yes" : "no"}</button></div>
        <div className="cif-gap"><CodeView code={lookupProgram(l)} language="cpp" label="Your program" /></div>
        <div className="kept cif-gap"><span>The call gives</span><Flap text={typeof r === "number" ? String(r) : "refused"} /></div>
        <p className="lab-says" aria-live="polite">{r === "ambiguous" ? "using namespace north makes the names of north visible as if they stood outside. There is already a max_speed outside, so both fit equally well. The compiler does not guess."
          : r === "unknown" ? (l.call === "::max_speed()" ? "Two colons with nothing in front mean: look outside of all namespaces. There is no max_speed there. A using line inside of main does not change that."
            : l.call === "night::max_speed()" ? "Seen from main, there is no namespace called night. It lives inside of north." : "Outside of the namespaces there is no max_speed, and nobody has told the compiler to look into north.")
          : l.call !== "max_speed()" ? (l.call === "night::max_speed()" ? "The using line opens north, so main can see the name night. The rest of the path is written in the call." : "The call says exactly where to look. A using line cannot confuse it.")
          : l.using === USINGS[1] ? `The using line brings this one name into main.${l.global ? " A name in the inner block hides the one further out, as always." : ""}`
          : l.using === USINGS[2] ? "The names of north are visible, and nobody else has a max_speed. Today." : "The compiler looks in main, then outside, and finds the function there."}</p>
        <Goals items={LOOKUP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- enum class: what does the compiler allow? ---------- */
export const MAKES = ["Mode::slow", "slow", "1", "static_cast<Mode>(1)", "static_cast<Mode>(7)"] as const;
export const MODE_USES = {
  full: ["a switch with all three names", '    switch (m) {\n        case Mode::stopped: std::cout << "Stopped\\n"; break;\n        case Mode::slow: std::cout << "Slow\\n"; break;\n        case Mode::normal: std::cout << "Normal\\n"; break;\n    }'],
  short: ["a switch that forgets normal", '    switch (m) {\n        case Mode::stopped: std::cout << "Stopped\\n"; break;\n        case Mode::slow: std::cout << "Slow\\n"; break;\n    }'],
  print: ["print m directly", '    std::cout << m << "\\n";'],
  cast: ["print static_cast<int>(m)", '    std::cout << static_cast<int>(m) << "\\n";'],
  compare: ["compare m with 1", '    if (m == 1) {\n        std::cout << "Slow\\n";\n    }'],
} as const;
export type ModeUse = keyof typeof MODE_USES;
export interface ModeChoice { make: (typeof MAKES)[number]; use: ModeUse }
export const modeProgram = (c: ModeChoice) => `#include <iostream>\n\nenum class Mode { stopped, slow, normal };\n\nint main() {\n    Mode m = ${c.make};\n${MODE_USES[c.use][1]}\n    return 0;\n}`;
export type ModeResult = { refused: "name" | "number" | "print" | "compare" } | { refused: null; out: string; warns: boolean };
export function modeResult({ make, use }: ModeChoice): ModeResult {
  if (make === "slow") return { refused: "name" };
  if (make === "1") return { refused: "number" };
  if (use === "print" || use === "compare") return { refused: use };
  const seven = make === "static_cast<Mode>(7)";
  return { refused: null, warns: use === "short", out: use === "cast" ? (seven ? "7" : "1") : seven ? "" : "Slow" };
}
const MODE_REFUSED = {
  name: "There is no slow outside. The name lives inside of Mode, so the full name is Mode::slow.",
  number: "A number does not become a Mode by itself. This is the wall between the two worlds, and it is there for you.",
  print: "std::cout knows numbers and texts. How a Mode should look on the screen, nobody has told it.",
  compare: "A Mode can be compared with a Mode, not with a number. Write m == Mode::slow.",
};
const MODE_GOALS = [["slow", "Print Slow, without any warning."], ["warns", "Get a warning, although the program works today."], ["number", "Look at the number behind Mode::slow."], ["ghost", "Create a Mode that has no name, so that the complete switch prints nothing."], ["wall", "Let the compiler refuse a number in the place of a Mode."]] as const;
export function ModeLabCpp() {
  const [c, setC] = useState<ModeChoice>({ make: "slow", use: "print" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<ModeChoice>) => {
    const n = { ...c, ...part }, r = modeResult(n);
    setC(n);
    if (r.refused) { if (r.refused === "number" || r.refused === "compare") add(setWon, "wall"); return; }
    add(setWon, r.warns ? "warns" : r.out === "Slow" ? "slow" : r.out === "1" ? "number" : r.out === "" ? "ghost" : null);
  };
  const r = modeResult(c);
  return (
    <section className="box turn lab wide" aria-label="What does enum class allow?">
      <div className="head"><span>What does enum class allow?</span>{count(won, MODE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose how m gets its value, and what the program does with it.</p>
        <div className="settings">
          <label>Mode m = <select className="mono" value={c.make} onChange={(e) => change({ make: e.target.value as ModeChoice["make"] })}>{MAKES.map((m) => <option key={m}>{m}</option>)}</select></label>
          <label>Then <select value={c.use} onChange={(e) => change({ use: e.target.value as ModeUse })}>{(Object.keys(MODE_USES) as ModeUse[]).map((u) => <option key={u} value={u}>{MODE_USES[u][0]}</option>)}</select></label>
        </div>
        <div className="cif-gap"><CodeView code={modeProgram(c)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>Compiler</span><Flap text={r.refused ? "refuses" : r.warns ? "warns" : "is content"} /></div><div><span>On the screen</span><Flap text={r.refused ? "no program" : r.out || "nothing"} /></div></div>
        <p className="lab-says" aria-live="polite">{r.refused ? MODE_REFUSED[r.refused]
          : r.warns ? `The compiler counts the names and finds no case for normal. ${r.out ? "Today m is slow, so you would never notice it on the screen." : "And this m is none of the names, so no case fits."}`
          : r.out === "" ? "static_cast switches the protection off. The compiler believes you, and now m has a value without a name. No case fits, and the switch says nothing."
          : c.use === "cast" ? `The names are counted from 0: stopped is 0, slow is 1, normal is 2.${r.out === "7" ? " 7 is none of them, but nobody has checked." : ""}`
          : c.make === "Mode::slow" ? "The name goes in, and the right case runs. Every line can be read aloud." : "The number 1 stands for slow, so this works. But the reader has to count, and nobody checks the number."}</p>
        <Goals items={MODE_GOALS} won={won} />
      </div>
    </section>
  );
}
