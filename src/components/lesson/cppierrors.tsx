"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Intermediate modules "Errors" and "Files and text". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };

/* ---------- throw, try and catch: which catch takes the problem? ---------- */
export const CATCH_TEXTS = ["35", "-999", "abc"] as const;
export const CATCHES = ["no try and catch", "std::runtime_error", "std::invalid_argument", "std::exception"] as const;
export type CatchText = (typeof CATCH_TEXTS)[number];
export type CatchKind = (typeof CATCHES)[number];
export const catchProgram = (text: CatchText, kind: CatchKind) => {
  const body = ['std::cout << "Reading\\n";', `int wind = read_wind("${text}");`, 'std::cout << "Wind " << wind << "\\n";'];
  return ["#include <iostream>", "#include <stdexcept>", "#include <string>", "",
    "int read_wind(const std::string& text) {", "    int wind = std::stoi(text);", "    if (wind < 0) {", '        throw std::runtime_error("no wind is below zero");', "    }", "    return wind;", "}", "",
    "int main() {",
    ...(kind === "no try and catch" ? body.map((l) => `    ${l}`) : ["    try {", ...body.map((l) => `        ${l}`), `    } catch (const ${kind}& e) {`, '        std::cout << "Caught: " << e.what() << "\\n";', "    }"]),
    '    std::cout << "Done\\n";', "    return 0;", "}"].join("\n");
};
/** What the program does: the exception that is thrown, whether a catch takes it, and the screen. */
export function catchRun(text: CatchText, kind: CatchKind) {
  const thrown = text === "35" ? null : text === "-999" ? { type: "std::runtime_error", what: "no wind is below zero" } : { type: "std::invalid_argument", what: "stoi" };
  if (!thrown) return { thrown, caught: false, stdout: "Reading\nWind 35\nDone\n", stderr: "" };
  const caught = kind === "std::exception" || kind === thrown.type;
  return caught ? { thrown, caught, stdout: `Reading\nCaught: ${thrown.what}\nDone\n`, stderr: "" }
    : { thrown, caught, stdout: "Reading\n", stderr: `terminate called after throwing an instance of '${thrown.type}'\n  what():  ${thrown.what}\n` };
}
const CATCH_GOALS = [["calm", "Run the program without any exception."], ["runtime", "Catch the -999 with the exact type."], ["cousin", "Let a catch wait for the wrong member of the family."], ["family", "Catch the word abc with the base class of the family."], ["ends", "End the program with no catch at all."]] as const;
export function CatchLabCpp() {
  const [text, setText] = useState<CatchText>("-999");
  const [kind, setKind] = useState<CatchKind>("no try and catch");
  const [won, setWon] = useState<Won>(new Set());
  const r = catchRun(text, kind);
  const change = (t: CatchText, k: CatchKind) => {
    setText(t); setKind(k);
    const n = catchRun(t, k);
    add(setWon, !n.thrown ? "calm" : n.caught ? (k === "std::exception" && t === "abc" ? "family" : k === "std::runtime_error" ? "runtime" : null) : k === "no try and catch" ? "ends" : "cousin");
  };
  const say = !r.thrown ? "35 is a good wind. Nothing is thrown, so the catch is skipped, if there is one."
    : r.caught ? `read_wind threw a ${r.thrown.type}. The rest of the try was skipped, the catch took it, and the program went on with Done.`
    : kind === "no try and catch" ? "Nobody watches the call. The exception leaves main, and C++ ends the program. Done is never printed."
    : `The catch waits for ${kind}, but a ${r.thrown.type} came. ${r.thrown.type === "std::runtime_error" ? "std::runtime_error does not inherit from std::invalid_argument" : "std::invalid_argument does not inherit from std::runtime_error"}, so this catch does not fit, and the program ends.`;
  return (
    <section className="box turn lab wide" aria-label="Which catch takes it?">
      <div className="head"><span>Which catch takes it?</span>{count(won, CATCH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what the sensor sends and what the catch waits for. Before you look at the screen, say what will happen.</p>
        <div className="settings">
          <label>The sensor sends <select className="mono" value={text} onChange={(e) => change(e.target.value as CatchText, kind)}>{CATCH_TEXTS.map((t) => <option key={t}>{t}</option>)}</select></label>
          <label>The catch waits for <select className="mono" value={kind} onChange={(e) => change(text, e.target.value as CatchKind)}>{CATCHES.map((c) => <option key={c}>{c}</option>)}</select></label>
        </div>
        <div className="cie-gap"><CodeView code={catchProgram(text, kind)} language="cpp" label="The program" /></div>
        <pre className="out" role="group" aria-label="The screen">{r.stdout + r.stderr}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={CATCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Exception safety: where may the change stand? ---------- */
export const COUNT_PLACES = ["before std::stoi", "after std::stoi", "after the check", "after push_back"] as const;
export const NIGHTS = ["35 storm 40", "35 -999 40", "35 38 40"] as const;
export type CountPlace = (typeof COUNT_PLACES)[number];
export type NightText = (typeof NIGHTS)[number];
export const rollbackProgram = (place: CountPlace, night: NightText) => {
  const at = (i: number) => (COUNT_PLACES.indexOf(place) === i ? ["        count_++;"] : []);
  return ["#include <iostream>", "#include <stdexcept>", "#include <string>", "#include <vector>", "",
    "class Night {", "public:", "    void add(const std::string& text) {", ...at(0), "        int wind = std::stoi(text);", ...at(1),
    "        if (wind < 0) {", '            throw std::runtime_error("negative wind");', "        }", ...at(2), "        winds_.push_back(wind);", ...at(3), "    }",
    "    int count() const { return count_; }", "    int values() const { return static_cast<int>(winds_.size()); }", "", "private:", "    int count_ = 0;", "    std::vector<int> winds_;", "};", "",
    "int main() {", "    Night night;", `    for (std::string text : {${night.split(" ").map((t) => `"${t}"`).join(", ")}}) {`,
    "        try {", "            night.add(text);", "        } catch (const std::exception& e) {", '            std::cout << "Skipped: " << text << "\\n";', "        }", "    }",
    '    std::cout << "Count " << night.count() << ", values " << night.values() << "\\n";', "    return 0;", "}"].join("\n");
};
/** The screen, and how many readings were counted too many. */
export function rollbackRun(place: CountPlace, night: NightText) {
  const p = COUNT_PLACES.indexOf(place);
  let count = 0, values = 0, out = "";
  for (const t of night.split(" ")) {
    const n = Number.parseInt(t, 10), fails = Number.isNaN(n) ? 0 : n < 0 ? 1 : 3;
    if (p <= fails) count++;
    if (fails === 3) values++; else out += `Skipped: ${t}\n`;
  }
  return { stdout: `${out}Count ${count}, values ${values}\n`, extra: count - values };
}
const ROLLBACK_GOALS = [["storm", "Make the count lie after the word storm."], ["minus", "Make the count lie after -999, but not after storm."], ["safe", "Find a place that is safe for both bad nights."], ["calm", "See that every place looks fine when nothing goes wrong."]] as const;
export function RollbackLabCpp() {
  const [place, setPlace] = useState<CountPlace>("before std::stoi");
  const [night, setNight] = useState<NightText>("35 storm 40");
  const [won, setWon] = useState<Won>(new Set());
  const r = rollbackRun(place, night);
  const change = (p: CountPlace, n: NightText) => {
    setPlace(p); setNight(n);
    const x = rollbackRun(p, n).extra, i = COUNT_PLACES.indexOf(p);
    add(setWon, n === "35 38 40" ? (x === 0 && i === 0 ? "calm" : null) : x > 0 ? (n === "35 -999 40" && i === 1 ? "minus" : n === "35 storm 40" ? "storm" : null) : null);
    if (i >= 2 && n !== "35 38 40") add(setWon, "safe");
  };
  const say = night === "35 38 40" ? "No reading throws, so every place gives the right count. That is why this mistake is found so late: only a bad night shows it."
    : r.extra > 0 ? `count_++ ran, and then a later step of add threw. Nobody took it back: the count is ${r.extra} too high.`
    : COUNT_PLACES.indexOf(place) >= 2 ? "Every step that can throw comes before the change. A bad reading leaves the night untouched."
    : "The count is right for this night. Would it still be right for the other bad night?";
  return (
    <section className="box turn lab wide" aria-label="Where may the change stand?">
      <div className="head"><span>Where may the change stand?</span>{count(won, ROLLBACK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Move the line count_++ inside add, and choose a night. Before you look at the screen, say whether the count will agree with the values.</p>
        <div className="settings">
          <label>count_++ stands <select value={place} onChange={(e) => change(e.target.value as CountPlace, night)}>{COUNT_PLACES.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label>The sensor sends <select className="mono" value={night} onChange={(e) => change(place, e.target.value as NightText)}>{NIGHTS.map((n) => <option key={n}>{n}</option>)}</select></label>
        </div>
        <div className="cie-gap"><CodeView code={rollbackProgram(place, night)} language="cpp" label="The program" /></div>
        <pre className="out" role="group" aria-label="The screen">{r.stdout}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={ROLLBACK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- std::optional: ask first, then take ---------- */
export const MAYBE_WAYS = ["if (best), then *best", "*best", "best.value()", "best.value_or(0)"] as const;
export type MaybeWay = (typeof MAYBE_WAYS)[number];
const MAYBE_LINES: Record<MaybeWay, string[]> = {
  "if (best), then *best": ["    if (best) {", '        std::cout << "Strongest: " << *best << "\\n";', "    } else {", '        std::cout << "No readings\\n";', "    }"],
  "*best": ['    std::cout << "Strongest: " << *best << "\\n";'],
  "best.value()": ['    std::cout << "Strongest: " << best.value() << "\\n";'],
  "best.value_or(0)": ['    std::cout << "Strongest: " << best.value_or(0) << "\\n";'],
};
export const maybeProgram = (empty: boolean, way: MaybeWay) => ["#include <algorithm>", "#include <iostream>", "#include <optional>", "#include <vector>", "",
  "std::optional<int> strongest(const std::vector<int>& winds) {", "    if (winds.empty()) {", "        return std::nullopt;", "    }", "    return *std::max_element(winds.begin(), winds.end());", "}", "",
  "int main() {", `    std::optional<int> best = strongest(${empty ? "{}" : "{35, 52, 40}"});`, ...MAYBE_LINES[way], "    return 0;", "}"].join("\n");
/** The screen. `undefined` is true where C++ makes no promise, so no screen is given. */
export function maybeRun(empty: boolean, way: MaybeWay): { stdout: string; stderr: string; undefined: boolean } {
  if (!empty) return { stdout: "Strongest: 52\n", stderr: "", undefined: false };
  if (way === "*best") return { stdout: "", stderr: "", undefined: true };
  if (way === "best.value()") return { stdout: "Strongest: ", stderr: "terminate called after throwing an instance of 'std::bad_optional_access'\n  what():  bad optional access\n", undefined: false };
  return { stdout: way === "best.value_or(0)" ? "Strongest: 0\n" : "No readings\n", stderr: "", undefined: false };
}
const MAYBE_SAY: Record<MaybeWay, string> = {
  "if (best), then *best": "The if asks first. *best runs only where a value is sure to be there.",
  "*best": "* takes the value without asking. With an empty optional, the behaviour is undefined: the program may print any number, and the memory check does not notice, because the room for the int exists.",
  "best.value()": "value() checks. The optional is empty, so it throws std::bad_optional_access. Nobody catches it, and the program ends in the middle of the line.",
  "best.value_or(0)": "value_or never fails. For the empty night, it gives the 0 that you named. Is 0 km/h the truth here, or only a calm-looking default?",
};
const MAYBE_GOALS = [["full", "Take the value of a full optional in any way."], ["ask", "Handle the empty night with an if."], ["throw", "Make value() throw."], ["default", "Show 0 for the empty night."], ["undefined", "Find the way that has no promise at all."]] as const;
export function MaybeLabCpp() {
  const [empty, setEmpty] = useState(true);
  const [way, setWay] = useState<MaybeWay>("*best");
  const [won, setWon] = useState<Won>(new Set());
  const r = maybeRun(empty, way);
  const change = (e: boolean, w: MaybeWay) => {
    setEmpty(e); setWay(w);
    add(setWon, !e ? "full" : ({ "if (best), then *best": "ask", "*best": "undefined", "best.value()": "throw", "best.value_or(0)": "default" } as const)[w]);
  };
  return (
    <section className="box turn lab wide" aria-label="Ask first, then take">
      <div className="head"><span>Ask first, then take</span>{count(won, MAYBE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a night and a way to take the value. Before you look, say what the screen will show.</p>
        <div className="row" role="group" aria-label="The night">
          <button type="button" className="btn" aria-pressed={!empty} onClick={() => change(false, way)}>A night with 35, 52, 40</button>
          <button type="button" className="btn" aria-pressed={empty} onClick={() => change(true, way)}>A summer night, no readings</button>
        </div>
        <div className="row cie-gap" role="group" aria-label="How the value is taken">{MAYBE_WAYS.map((w) => <button key={w} type="button" className="btn mono" aria-pressed={way === w} onClick={() => change(empty, w)}>{w}</button>)}</div>
        <div className="cie-gap"><CodeView code={maybeProgram(empty, way)} language="cpp" label="The program" /></div>
        <pre className="out" role="group" aria-label="The screen">{r.undefined ? "Strongest: ?   (undefined: any number may appear)" : r.stdout + r.stderr}</pre>
        <p className="lab-says" aria-live="polite">{empty ? MAYBE_SAY[way] : "The optional is full, so every way gives 52. The difference shows only on an empty night."}</p>
        <Goals items={MAYBE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Reading files: what does each way of reading give? ---------- */
export const FILES = ["35\n52\n40\n", "35 52\n40\n", "35\n\n40\n", "35\n52\nstorm\n40\n"] as const;
export type FileText = (typeof FILES)[number];
export type ReadWay = ">>" | "getline";
const cppText = (t: string) => t.replace(/\n/g, "\\n");
export const fileReadProgram = (file: FileText, way: ReadWay, name: string) => ["#include <fstream>", "#include <iostream>", "#include <string>", "",
  "void write_night() {", '    std::ofstream out("night.txt");', `    out << "${cppText(file)}";`, "}", "",
  "int main() {", "    write_night();", `    std::ifstream in("${name}");`, "    if (!in) {", `        std::cout << "Cannot open ${name}\\n";`, "        return 0;", "    }",
  ...(way === ">>" ? ["    int wind = 0;", "    while (in >> wind) {", '        std::cout << "got " << wind << "\\n";', "    }"]
    : ["    std::string line;", "    while (std::getline(in, line)) {", '        std::cout << "got [" << line << "]\\n";', "    }"]),
  '    std::cout << "end of reading\\n";', "    return 0;", "}"].join("\n");
/** The screen, and whether the reading stopped before the end of the file. */
export function fileRead(file: FileText, way: ReadWay, name: string) {
  if (name !== "night.txt") return { stdout: `Cannot open ${name}\n`, early: false };
  let out = "", early = false;
  if (way === ">>") {
    for (const t of file.split(/\s+/).filter(Boolean)) {
      if (!/^-?\d+$/.test(t)) { early = true; break; }
      out += `got ${Number(t)}\n`;
    }
  } else for (const l of file.split("\n").slice(0, -1)) out += `got [${l}]\n`;
  return { stdout: `${out}end of reading\n`, early };
}
const READ_GOALS = [["words", "Read two numbers from one line with >>."], ["empty", "Make getline give back an empty line."], ["early", "Let >> stop before the end of the file."], ["whole", "Read the line with storm without losing 40."], ["missing", "Open a file that does not exist."]] as const;
export function FileReadLabCpp() {
  const [file, setFile] = useState<FileText>("35\n52\nstorm\n40\n");
  const [way, setWay] = useState<ReadWay>(">>");
  const [name, setName] = useState("night.txt");
  const [won, setWon] = useState<Won>(new Set());
  const r = fileRead(file, way, name);
  const change = (f: FileText, w: ReadWay, n: string) => {
    setFile(f); setWay(w); setName(n);
    const x = fileRead(f, w, n);
    add(setWon, n !== "night.txt" ? "missing" : x.early ? "early" : w === ">>" && f === "35 52\n40\n" ? "words" : w === "getline" && f === "35\n\n40\n" ? "empty" : w === "getline" && f.includes("storm") ? "whole" : null);
  };
  const say = name !== "night.txt" ? `There is no file ${name} in the folder. The stream failed at once, and the check said so. Without the check, the loop would read nothing, and the screen would look like an empty night.`
    : r.early ? ">> could not read storm as an int. The stream is now in a failed state, the loop ends, and 40 is never read. Nothing tells you."
    : way === ">>" ? ">> skips spaces and line ends alike. It sees only a row of numbers, not lines."
    : "getline gives back each line as text, also an empty one, also a word. Whether the line is a good reading is your decision.";
  return (
    <section className="box turn lab wide" aria-label="What does the stream give?">
      <div className="head"><span>What does the stream give?</span>{count(won, READ_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the file of the night, the way of reading and the name. Before you look at the screen, say what each read gives back.</p>
        <div className="settings">
          <label>night.txt holds <select className="mono" value={file} onChange={(e) => change(e.target.value as FileText, way, name)}>{FILES.map((f) => <option key={f} value={f}>{f.trimEnd().replace(/\n/g, " | ")}</option>)}</select></label>
          <label>The program opens <select className="mono" value={name} onChange={(e) => change(file, way, e.target.value)}>{["night.txt", "Night.txt"].map((n) => <option key={n}>{n}</option>)}</select></label>
        </div>
        <div className="row cie-gap" role="group" aria-label="The way of reading">
          <button type="button" className="btn mono" aria-pressed={way === ">>"} onClick={() => change(file, ">>", name)}>in &gt;&gt; wind</button>
          <button type="button" className="btn mono" aria-pressed={way === "getline"} onClick={() => change(file, "getline", name)}>std::getline(in, line)</button>
        </div>
        <div className="cie-gap"><CodeView code={fileReadProgram(file, way, name)} language="cpp" label="The program" /></div>
        <pre className="out" role="group" aria-label="The screen">{r.stdout}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={READ_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Writing files: does the text arrive? ---------- */
export type WriteMode = "new" | "append";
export const WRITE_ENDS = ["closed at the end of its block", "out.flush() after writing", "still open while reading"] as const;
export type WriteEnd = (typeof WRITE_ENDS)[number];
export const fileWriteProgram = (mode: WriteMode, end: WriteEnd) => {
  const pad = end === WRITE_ENDS[0] ? "        " : "    ";
  return ["#include <fstream>", "#include <iostream>", "#include <string>", "", "int main() {", "    {", '        std::ofstream first("log.txt");', '        first << "Monday: calm\\n";', "    }",
    ...(end === WRITE_ENDS[0] ? ["    {"] : []), `${pad}std::ofstream out("log.txt"${mode === "append" ? ", std::ios::app" : ""});`, `${pad}out << "Tuesday: storm\\n";`,
    ...(end === WRITE_ENDS[1] ? ["    out.flush();"] : []), ...(end === WRITE_ENDS[0] ? ["    }"] : []),
    '    std::ifstream in("log.txt");', "    std::string line;", "    int count = 0;", '    std::cout << "log.txt holds:\\n";', "    while (std::getline(in, line)) {", "        count++;", '        std::cout << "  " << line << "\\n";', "    }",
    "    if (count == 0) {", '        std::cout << "  nothing\\n";', "    }", "    return 0;", "}"].join("\n");
};
export function fileWrite(mode: WriteMode, end: WriteEnd) {
  const lines = [...(mode === "append" ? ["Monday: calm"] : []), ...(end === WRITE_ENDS[2] ? [] : ["Tuesday: storm"])];
  return { stdout: `log.txt holds:\n${lines.length ? lines.map((l) => `  ${l}\n`).join("") : "  nothing\n"}`, lines };
}
const WRITE_GOALS = [["both", "Keep Monday and Tuesday in the file."], ["replaced", "Let Tuesday replace Monday."], ["nothing", "Read a file that holds nothing at all."], ["waiting", "Keep Monday, but let Tuesday wait in memory."], ["flush", "Get Tuesday into the file without closing the stream."]] as const;
export function FileWriteLabCpp() {
  const [mode, setMode] = useState<WriteMode>("new");
  const [end, setEnd] = useState<WriteEnd>("still open while reading");
  const [won, setWon] = useState<Won>(new Set());
  const r = fileWrite(mode, end);
  const change = (m: WriteMode, e: WriteEnd) => {
    setMode(m); setEnd(e);
    const x = fileWrite(m, e).lines;
    add(setWon, x.length === 0 ? "nothing" : x.length === 2 ? "both" : x[0] === "Monday: calm" ? "waiting" : "replaced");
    if (e === WRITE_ENDS[1]) add(setWon, "flush");
  };
  const say = end === WRITE_ENDS[2]
    ? mode === "new" ? "Opening without append emptied the file at once, so Monday is gone. Tuesday still waits in the buffer of out, which is open. The file holds nothing." : "Append kept Monday. Tuesday still waits in the buffer of out, because out is still open. It reaches the file only at the end of main."
    : `${mode === "new" ? "The second opening emptied the file, so Monday is gone." : "Append kept Monday, and Tuesday went to the end."} ${end === WRITE_ENDS[0] ? "The block ended, out was destroyed, and its text reached the file." : "flush sent the buffer to the file, and out stays open for more."}`;
  return (
    <section className="box turn lab wide" aria-label="Does the text arrive?">
      <div className="head"><span>Does the text arrive?</span>{count(won, WRITE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Monday is written and closed. Now choose how Tuesday is written. Before you look, say what the file holds when it is read.</p>
        <div className="row" role="group" aria-label="The second opening">
          <button type="button" className="btn" aria-pressed={mode === "new"} onClick={() => change("new", end)}>Open log.txt again</button>
          <button type="button" className="btn" aria-pressed={mode === "append"} onClick={() => change("append", end)}>Open with std::ios::app</button>
        </div>
        <div className="settings cie-gap">
          <label>The stream out is <select value={end} onChange={(e) => change(mode, e.target.value as WriteEnd)}>{WRITE_ENDS.map((w) => <option key={w}>{w}</option>)}</select></label>
        </div>
        <div className="cie-gap"><CodeView code={fileWriteProgram(mode, end)} language="cpp" label="The program" /></div>
        <pre className="out" role="group" aria-label="The screen">{r.stdout}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={WRITE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Parsing lines: which check refuses the line? ---------- */
export const PARSE_LINES = ["22:00 summit 35", "22:10 summit storm", "22:20 summit", "22:30 valley 12 extra", "22:40 summit 41abc", "22:50 summit 35.5", "  23:00   summit   38  ", "23:10 summit -999", "23:20 summit +35", ""] as const;
/** Keeps only printable ASCII, so that the line can stand in a C++ text. */
export const cleanLine = (s: string) => s.replace(/[^\x20-\x7e]/g, "").slice(0, 60);
const quoted = (s: string) => `"${s.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
export const parseProgram = (line: string) => ["#include <iostream>", "#include <sstream>", "#include <string>", "",
  "std::string check(const std::string& line) {", "    std::istringstream words(line);", "    std::string time;", "    std::string station;", "    int wind = 0;", "    std::string extra;",
  '    if (!(words >> time)) {', '        return "Skipped: no time";', "    }", '    if (!(words >> station)) {', '        return "Skipped: no station";', "    }",
  '    if (!(words >> wind)) {', '        return "Skipped: the wind is not a whole number";', "    }", '    if (words >> extra) {', '        return "Skipped: left over after the wind: " + extra;', "    }",
  '    if (wind < 0 || wind > 200) {', '        return "Skipped: no wind is " + std::to_string(wind) + " km/h";', "    }",
  '    return station + " at " + time + ": " + std::to_string(wind) + " km/h";', "}", "",
  "int main() {", `    std::cout << check(${quoted(line)}) << "\\n";`, "    return 0;", "}"].join("\n");
/** What check() gives back for this line, the same way the stream reads it. */
export function parseLine(line: string): string {
  const tok = line.split(/[ \t\n\v\f\r]+/).filter(Boolean);
  if (tok.length < 1) return "Skipped: no time";
  if (tok.length < 2) return "Skipped: no station";
  const m = tok.length > 2 ? /^[+-]?\d+/.exec(tok[2]) : null;
  const wind = m ? Number(m[0]) : NaN;
  if (!m || wind > 2147483647 || wind < -2147483648) return "Skipped: the wind is not a whole number";
  const extra = tok[2].slice(m[0].length) || tok[3];
  if (extra) return `Skipped: left over after the wind: ${extra}`;
  if (wind < 0 || wind > 200) return `Skipped: no wind is ${wind} km/h`;
  return `${tok[1]} at ${tok[0]}: ${wind} km/h`;
}
const PARSE_GOALS = [["good", "Write a line that becomes a reading."], ["form", "Let the stream refuse a line, because a field is missing or no number."], ["left", "Get a line refused because something is left over, with no space before it."], ["rule", "Write a line in the right form that breaks the rule of the wind."], ["spaces", "Make a reading from a line with extra spaces."]] as const;
export function ParseLabCpp() {
  const [line, setLine] = useState<string>("22:40 summit 41abc");
  const [won, setWon] = useState<Won>(new Set());
  const result = parseLine(line);
  const change = (raw: string) => {
    const l = cleanLine(raw), r = parseLine(l);
    setLine(l);
    if (!r.startsWith("Skipped")) add(setWon, /\s{2,}|^\s|\s$/.test(l) ? "spaces" : "good");
    else if (r.includes("left over")) add(setWon, /^\S+\s+\S+\s+[+-]?\d+\S/.test(l.trim()) ? "left" : null);
    else if (r.includes("no wind is")) add(setWon, "rule");
    else add(setWon, "form");
  };
  const say = result.includes("left over") ? "The three fields were read, but one more word could be read too. For an int, >> stops at the first character that is not a digit and leaves the rest."
    : result.includes("no wind is") ? "The form is right: the stream is happy. The rule of the wind, from 0 to 200, is your own check."
    : result.startsWith("Skipped") ? "The small stream of this line failed at one field. Only this line is lost; the loop goes on with the next one."
    : "Every field is there, nothing is left over, and the value is possible. This line becomes a reading.";
  return (
    <section className="box turn lab wide" aria-label="Which check refuses the line?">
      <div className="head"><span>Which check refuses the line?</span>{count(won, PARSE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Type a line of the night file, or pick one. Before you look at the answer, say which check will refuse it, if any.</p>
        <label className="settings">One line of night.txt <input className="mono long" value={line} onChange={(e) => change(e.target.value)} spellCheck={false} /></label>
        <div className="row cie-gap" role="group" aria-label="Lines to try">{PARSE_LINES.map((l) => <button key={l} type="button" className="btn mono" onClick={() => change(l)}>{l.trim() ? `[${l}]` : "[empty line]"}</button>)}</div>
        <div className="cie-gap"><CodeView code={parseProgram(line)} language="cpp" label="The program" /></div>
        <pre className="out" role="group" aria-label="The screen">{result}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={PARSE_GOALS} won={won} />
      </div>
    </section>
  );
}
