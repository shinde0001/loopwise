"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the first four C++ lessons. The rules are exported, so they can be tested. */

const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

/* ---------- What a program is: a cabin that does exactly what is written ---------- */
export const STEPS_CPP = ["Open the doors", "Close the doors", "Let the guests in", "Let the guests out", "Go up"] as const;
export type StepCpp = (typeof STEPS_CPP)[number];
/** Carries out the steps for one cabin. It starts in the valley, empty, with closed doors. */
export function ride(list: readonly StepCpp[]) {
  let top = false, open = false, danger = false, guests: "valley" | "cabin" | "summit" = "valley", empty = false;
  const log: string[] = [];
  for (const s of list) {
    if (s === "Open the doors") { log.push(open ? "The doors are open already. Nothing changes." : "The doors open."); open = true; }
    if (s === "Close the doors") { log.push(open ? "The doors close." : "The doors are closed already. Nothing changes."); open = false; }
    if (s === "Let the guests in") {
      if (guests !== "valley") log.push("Nobody is waiting in the valley.");
      else if (top) log.push("The guests wait in the valley. The cabin is at the summit.");
      else if (!open) log.push("The doors are closed. Nobody gets in, and the program goes on.");
      else { guests = "cabin"; log.push("The guests get in."); }
    }
    if (s === "Let the guests out") {
      if (guests !== "cabin") log.push("There are no guests in the cabin.");
      else if (!open) log.push("The doors are closed. Nobody gets out, and the program goes on.");
      else { guests = top ? "summit" : "valley"; log.push(top ? "The guests get out at the summit." : "The guests get out again, still in the valley."); }
    }
    if (s === "Go up") {
      if (top) { log.push("The cabin is at the summit already. Nothing changes."); continue; }
      top = true;
      if (open) danger = true;
      if (guests !== "cabin") empty = true;
      log.push(`The cabin goes up${guests === "cabin" ? " with the guests" : " without any guests"}${open ? ", and the doors are open" : ""}.`);
    }
  }
  return { log, danger, empty, good: guests === "summit" && !danger };
}
const RIDE_GOALS = [["good", "Bring the guests to the summit safely, and let them out."], ["danger", "Let the cabin leave with open doors."], ["empty", "Send the cabin up and leave the guests behind."]] as const;
const MOST = 9;

export function CabinLabCpp() {
  const [list, setList] = useState<StepCpp[]>([]);
  const [ran, setRan] = useState<ReturnType<typeof ride> | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const change = (l: StepCpp[]) => { setList(l); setRan(null); };
  const run = () => {
    const r = ride(list);
    setRan(r);
    setWon((w) => new Set([...w, ...(["good", "danger", "empty"] as const).filter((g) => r[g])]));
  };
  return (
    <section className="box turn lab" aria-label="The practice cabin">
      <div className="head"><span>The practice cabin</span>{count(won, RIDE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">This is a model for practice, without the safety locks of a real cable car. The cabin stands in the valley. Its doors are closed, and guests are waiting. It understands five instructions.</p>
        <div className="row" role="group" aria-label="Instructions">{STEPS_CPP.map((s) => <button key={s} type="button" className="btn" disabled={list.length >= MOST} onClick={() => change([...list, s])}>{s}</button>)}</div>
        <p style={{ margin: "1rem 0 0.4rem" }}>Your program, from first to last. Choose an instruction to take it out again.</p>
        <div className="picked" role="group" aria-label="Your program">
          {!list.length && <span className="muted small">It is empty. There is room for {MOST} instructions.</span>}
          {list.map((s, i) => <button key={i} type="button" className="choice" aria-label={`Remove instruction ${i + 1}: ${s}`} onClick={() => change(list.filter((_, k) => k !== i))}>{i + 1}. {s}</button>)}
        </div>
        <div className="row"><button type="button" className="btn main" disabled={!list.length} onClick={run}>Run the program</button><button type="button" className="btn quiet" disabled={!list.length} onClick={() => change([])}>Start over</button></div>
        <div aria-live="polite">{ran && <div className={`result${ran.good ? " good" : ""}`}>
          <b>{ran.good ? "The guests are at the summit." : ran.danger ? "The cabin left with open doors." : "The program has ended. The guests are not at the summit."}</b>
          <ol className="log">{ran.log.map((l, i) => <li key={i}>{l}</li>)}</ol>
          {!ran.good && <p>The cabin did not complain. It did what you wrote, and it cannot know what you wanted.</p>}
        </div>}</div>
        <Goals items={RIDE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Your first program: take one part away ---------- */
export const WHOLE_CPP = '#include <iostream>\n\nint main() {\n    std::cout << "Wind: calm\\n";\n    std::cout << "Open\\n";\n    return 0;\n}\n';
/** `says` is the first error of the compiler. Without it, the program runs and shows `shows`. */
export const PARTS_CPP: readonly { id: string; name: string; cut: string; put: string; says?: string; shows?: string; why: string }[] = [
  { id: "include", name: "The #include line", cut: "#include <iostream>", put: "", says: "‘cout’ is not a member of ‘std’", why: "Without this line, the compiler has never heard of std::cout. It is a tool from the library, and not a part of the language itself." },
  { id: "newline", name: "The first \\n", cut: "calm\\n", put: "calm", shows: "Wind: calmOpen\n", why: "To the compiler, the text in quotes is your business. A missing \\n is not an error. It only looks wrong on the board." },
  { id: "std", name: "std:: in line 4", cut: "std::cout << \"W", put: "cout << \"W", says: "‘cout’ was not declared in this scope; did you mean ‘std::cout’?", why: "cout lives in the space of names called std. The compiler even guesses what you meant, but it does not repair anything." },
  { id: "return", name: "return 0;", cut: "    return 0;\n", put: "", shows: "Wind: calm\nOpen\n", why: "main is special. If its last line is missing, C++ acts as if return 0; were there. We write it so that the end of the program can be seen." },
  { id: "semicolon", name: "The ; in line 4", cut: "calm\\n\";", put: "calm\\n\"", says: "expected ‘;’ before ‘std’", why: "The new line in your text file does not end a statement. Only the semicolon does. So the compiler reads on, meets std, and is surprised." },
  { id: "arrows", name: "The << in line 4", cut: "cout << \"W", put: "cout \"W", says: "expected ‘;’ before string constant", why: "Without <<, nothing connects the text to std::cout. The compiler suggests a semicolon, but that is only its best guess. The missing part is <<." },
  { id: "brace", name: "The last }", cut: "0;\n}", put: "0;", says: "expected ‘}’ at end of input", why: "The { after main opened a block. The file ended, and the block was still open." },
];
export const without = (id: string) => { const p = PARTS_CPP.find((x) => x.id === id)!; return WHOLE_CPP.replace(p.cut, () => p.put); };
const PART_GOALS = [["two", "Find the two parts that the compiler does not miss."], ["five", "Predict five parts correctly at the first try."]] as const;

export function PartsLabCpp() {
  const [id, setId] = useState<string>(PARTS_CPP[0].id);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const p = PARTS_CPP.find((x) => x.id === id)!;
  const tried = id in first, right = first[id];
  const won = new Set<string>();
  if (PARTS_CPP.every((x) => x.says || x.id in first)) won.add("two");
  if (Object.values(first).filter(Boolean).length >= 5) won.add("five");
  return (
    <section className="box turn lab" aria-label="Take one part away">
      <div className="head"><span>Take one part away</span>{count(won, PART_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose one part. It disappears from the program. Predict what happens.</p>
        <div className="row" role="group" aria-label="Choose the part to take away">{PARTS_CPP.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}{x.id in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={without(id)} language="cpp" label={`The program without this part: ${p.name}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !p.says })}>It still runs</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !!p.says })}>The compiler refuses</button></div>}
        <div aria-live="polite">{tried && <div className={`result${right ? " good" : ""}`}>
          <b>{right ? "You predicted it." : "It is the other way round."}</b>
          <p>{p.says ? "The compiler refuses, and no program is made. It says:" : "The program runs. The board shows:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{p.says ? `error: ${p.says}` : p.shows}</pre>
          <p>{p.why}</p>
        </div>}</div>
        <Goals items={PART_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- From text to program: editor, file, program and screen are four things ---------- */
export interface Desk { word: "Closed" | "Open"; semicolon: boolean; file: string; program: string | null; screen: string; say: string }
export type Act = "word" | "semicolon" | "save" | "compile" | "start";
export const lineOf = (word: string, semicolon: boolean) => `    std::cout << "${word}\\n"${semicolon ? ";" : ""}`;
export const DESK: Desk = { word: "Closed", semicolon: true, file: lineOf("Closed", true), program: "Closed", screen: "Closed", say: "In the morning, all four agree." };
/** One action at the desk. A compiler that finds an error leaves the old program where it is. */
export function act(d: Desk, a: Act): Desk {
  if (a === "word") return { ...d, word: d.word === "Open" ? "Closed" : "Open", say: "You changed the text in the editor. Nothing else has changed." };
  if (a === "semicolon") return { ...d, semicolon: !d.semicolon, say: d.semicolon ? "You took the semicolon away. The editor does not mind." : "The semicolon is back." };
  if (a === "save") return { ...d, file: lineOf(d.word, d.semicolon), say: "The file main.cpp now holds what the editor shows." };
  if (a === "start") return d.program ? { ...d, screen: d.program, say: `The program runs. It never looks at your text. It shows ${d.program}.` } : d;
  if (!d.file.endsWith(";")) return { ...d, say: "error: expected ‘;’ before ‘return’. No new program was made. The old one is still there." };
  const word = d.file.includes("Open") ? "Open" : "Closed";
  return { ...d, program: word, say: `The compiler translated the file main.cpp. The program board now shows ${word} when it runs. It has not been started yet.` };
}
const DESK_GOALS = [["open", "Make the board show Open."], ["stale", "Start a program that is older than your saved file."], ["unsaved", "Compile while the editor and the file are different."], ["failed", "Let the compiler refuse, and start the old program anyway."]] as const;
/** The goals that this action reaches. */
export function reached(before: Desk, a: Act, failed: boolean) {
  const after = act(before, a), goals: string[] = [];
  if (a === "start" && after.screen === "Open") goals.push("open");
  if (a === "start" && before.file !== lineOf(before.program ?? "", true)) goals.push("stale");
  if (a === "start" && failed) goals.push("failed");
  if (a === "compile" && before.file !== lineOf(before.word, before.semicolon)) goals.push("unsaved");
  return goals;
}

export function BuildLabCpp() {
  const [d, setD] = useState(DESK);
  const [failed, setFailed] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const go = (a: Act) => {
    const goals = reached(d, a, failed);
    if (a === "compile") setFailed(!d.file.endsWith(";"));
    setD(act(d, a));
    if (goals.length) setWon((w) => new Set([...w, ...goals]));
  };
  const same = d.file === lineOf(d.word, d.semicolon);
  return (
    <section className="box turn lab" aria-label="Four places, one word">
      <div className="head"><span>Four places, one word</span>{count(won, DESK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The word on the board has to travel through four places. Only your actions move it.</p>
        <p style={{ marginBottom: 0 }}><b>1. The editor</b>{same ? "" : " (not saved)"}</p><CodeView code={lineOf(d.word, d.semicolon)} language="cpp" numbers={false} label="The line in the editor" />
        <p style={{ marginBottom: 0 }}><b>2. The file main.cpp</b></p><CodeView code={d.file} language="cpp" numbers={false} label="The line in the saved file" />
        <p><b>3. The program board</b> was made from a text with the word <b>{d.program}</b>.</p>
        <p style={{ marginBottom: "0.4rem" }}><b>4. The screen</b></p><pre tabIndex={0} className="out" role="group" aria-label="Screen">{d.screen}</pre>
        <div className="row" role="group" aria-label="Change the text" style={{ marginTop: "1rem" }}><button type="button" className="btn" onClick={() => go("word")}>Write {d.word === "Open" ? "Closed" : "Open"}</button><button type="button" className="btn" onClick={() => go("semicolon")}>{d.semicolon ? "Take the ; away" : "Put the ; back"}</button></div>
        <div className="row" role="group" aria-label="Work" style={{ marginTop: "0.7rem" }}><button type="button" className="btn main" onClick={() => go("save")}>Save</button><button type="button" className="btn main" onClick={() => go("compile")}>Compile</button><button type="button" className="btn main" onClick={() => go("start")}>Start the program</button></div>
        <p className="lab-says" aria-live="polite">{d.say}</p>
        <Goals items={DESK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Reading errors: from the message to the line ---------- */
const program = (...lines: string[]) => `#include <iostream>\n\nint main() {\n${lines.map((l) => `    ${l}\n`).join("")}    return 0;\n}\n`;
export interface Round { code: string; message: string; line: number; put: string; why: string }
/** `message` is the first message of the compiler. `line` is where the mistake is, and `put` repairs it. */
export const REPAIRS: readonly { name: string; rounds: readonly Round[] }[] = [
  { name: "Order 1", rounds: [{
    code: program('std::cout << "Good morning\\n";', 'std::cout << "Wind: calm\\n"', 'std::cout << "Open\\n";'),
    message: "main.cpp:5:32: error: expected ‘;’ before ‘std’", line: 5, put: '    std::cout << "Wind: calm\\n";',
    why: "Column 32 is the place right after the closing quote. The compiler met std from line 6 and missed the end of the statement before it." }] },
  { name: "Order 2", rounds: [{
    code: program('std::cout << "Good morning\\n";', 'std::cout << "Wind: calm\\n";', 'cout << "Open\\n";'),
    message: "main.cpp:6:5: error: ‘cout’ was not declared in this scope; did you mean ‘std::cout’?", line: 6, put: '    std::cout << "Open\\n";',
    why: "“Not declared” means: I do not know this name. Here, the guess of the compiler is right." }] },
  { name: "Order 3", rounds: [{
    code: '#include <iostrem>\n\nint main() {\n    std::cout << "Good morning\\n";\n    std::cout << "Open\\n"\n    return 0;\n}\n',
    message: "main.cpp:1:10: error: iostrem: No such file or directory", line: 1, put: "#include <iostream>",
    why: "The compiler stopped at once, because it could not find the file. So it never saw the rest of the program." }, {
    code: program('std::cout << "Good morning\\n";', 'std::cout << "Open\\n"'),
    message: "main.cpp:5:26: error: expected ‘;’ before ‘return’", line: 5, put: '    std::cout << "Open\\n";',
    why: "This mistake was there from the beginning. The first one had hidden it. A new message after a repair is progress." }] },
  { name: "Order 4", rounds: [{
    code: `${program('std::cout << "Good morning\\n";', 'std::cout << "Wind: calm\\n";')}}\n`,
    message: "main.cpp:8:1: error: expected declaration before ‘}’ token", line: 8, put: "",
    why: "The } in line 7 closes main. The one in line 8 has no partner, so the compiler does not know what it should close." }] },
  { name: "Order 5", rounds: [{
    code: program('std::cout << "Good morning\\n";', 'std::cout << "Wind: calm\\n"', '<< "Open\\n";', 'std::cout "Last car: 17:00\\n";'),
    message: "main.cpp:7:14: error: expected ‘;’ before string constant", line: 7, put: '    std::cout << "Last car: 17:00\\n";',
    why: "The place is right, but the suggestion is not. With a semicolon there, the text would stand alone. What is missing is <<. (Lines 5 and 6 are fine: they are one statement, written on two lines.)" }] },
];
export const repair = (r: Round) => r.code.split("\n").map((l, i) => (i + 1 === r.line ? r.put : l)).join("\n");

export function ErrorDeskCpp() {
  const [n, setN] = useState(0);
  const [round, setRound] = useState(0);
  const [line, setLine] = useState<number>();
  const [won, setWon] = useState(new Set<string>());
  const goals = REPAIRS.map((r) => [r.name, `${r.name} is repaired.`] as const);
  const r = REPAIRS[n].rounds[round], found = line === r.line, last = round === REPAIRS[n].rounds.length - 1;
  const open = (i: number) => { setN(i); setRound(0); setLine(undefined); };
  const pick = (l: number) => { if (found) return; setLine(l); if (l === r.line && last) setWon((w) => new Set(w).add(REPAIRS[n].name)); };
  return (
    <section className="box turn lab" aria-label="The repair desk">
      <div className="head"><span>The repair desk</span>{count(won, goals)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{REPAIRS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => open(i)}>{x.name}</button>)}</div>
        <p className="lead-in">The first message of the compiler:</p>
        <pre tabIndex={0} className="out" style={wrap} role="group" aria-label="Message">{r.message}</pre>
        <p>Choose the line that you would repair.</p>
        <CodeView code={found ? repair(r) : r.code} language="cpp" active={line} onLine={pick} label="The program" />
        <div aria-live="polite">{line === undefined ? null : found ? <div className="result good"><b>Repaired.</b><p>{r.why}</p>{last ? <p>Now it compiles.</p> : <button type="button" className="btn main" onClick={() => { setRound(round + 1); setLine(undefined); }}>Compile again</button>}</div>
          : <div className="result"><b>The message is about another line.</b><p>Read the numbers after main.cpp once more. The first one is the line.</p></div>}</div>
        <Goals items={goals} won={won} />
      </div>
    </section>
  );
}
