"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ module "Collections". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);
/** Writes a vector as the student writes it in the program. */
export const braces = (v: readonly number[]) => (v.length ? `{ ${v.join(", ")} }` : "{ }");
function Slots({ list, on = [], label }: { list: readonly number[]; on?: readonly number[]; label: string }) {
  return <ol className="pl-row" aria-label={label}>{list.map((x, i) => <li key={i} className={on.includes(i) ? "now" : ""}><small>{i}</small><Flap text={String(x)} /></li>)}{!list.length && <li><i>empty, size() is 0</i></li>}</ol>;
}

/* ---------- Lists: one line, one effect ---------- */
export const VECTOR_LINES = ["loads.push_back(75);", "loads.pop_back();", "loads[0] = 75;", "std::cout << loads.front();", "std::cout << loads.back();", "std::cout << loads.at(2);"] as const;
/** `problem`: "exception" stops the program for certain, "undefined" means that C++ promises nothing. */
export interface VectorStep { list: number[]; prints: string; problem: "" | "exception" | "undefined" }
export function vectorLine(list: readonly number[], line: number): VectorStep {
  const l = [...list], n = l.length;
  const done = (prints = ""): VectorStep => ({ list: l, prints, problem: "" });
  if (line === 0) { l.push(75); return done(); }
  if (line === 5) return n > 2 ? done(String(l[2])) : { list: l, prints: "", problem: "exception" };
  if (!n) return { list: l, prints: "", problem: "undefined" };
  if (line === 1) { l.pop(); return done(); }
  if (line === 2) { l[0] = 75; return done(); }
  return done(String(line === 3 ? l[0] : l[n - 1]));
}
const LOADS = [540, 320, 610];
const VECTOR_GOALS = [["five", "Reach a size of 5."], ["exact", "Get exactly { 75, 320 }."], ["stop", "Make at() stop the program."], ["open", "Find a line for which C++ promises nothing at all."]] as const;
const ON_LINE = ["75 was added at the end. Nothing else moved.", "The last element is gone. The others stay where they are.", "Position 0 now holds 75. The size is the same.", "Only looked at. front() is the element at position 0.", "Only looked at. back() is the last element, wherever it stands.", "Only looked at. Position 2 is the third element."];
export function VectorLabCpp() {
  const [list, setList] = useState(LOADS);
  const [say, setSay] = useState("Three loads stand in the vector. Before you choose a line, say what it will do.");
  const [won, setWon] = useState(new Set<string>());
  const run = (i: number) => {
    const r = vectorLine(list, i), n = r.list.length;
    setList(r.list);
    setSay(r.problem === "exception" ? `Position 2 does not exist here, because the size is ${n}. at() checks this and stops the program with an exception.`
      : r.problem ? "The vector is empty, so there is no such element. This line does not check that, and C++ promises nothing about what happens. A real program must ask empty() first."
      : `${r.prints ? `Prints ${r.prints}. ` : ""}${ON_LINE[i]} size() is ${n}.`);
    setWon((w) => plus(w, [n === 5 && "five", r.list.join() === "75,320" && "exact", r.problem === "exception" && "stop", r.problem === "undefined" && "open"]));
  };
  return (
    <section className="box turn lab" aria-label="Vector lab">
      <div className="head"><span>Vector lab</span>{count(won, VECTOR_GOALS)}</div>
      <div className="pad">
        <p className="lead-in mono cc-line">std::vector&lt;int&gt; loads = {braces(LOADS)};</p>
        <Slots list={list} label="The vector loads, with positions" />
        <div className="moves" role="group" aria-label="Lines of the program">{VECTOR_LINES.map((l, i) => <button key={l} type="button" className="btn mono" disabled={i === 0 && list.length > 7} onClick={() => run(i)}>{l}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn quiet" onClick={() => { setList(LOADS); setSay("Back to the three loads."); }}>Start again</button>
        <Goals items={VECTOR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Range for: a copy, or the element itself? ---------- */
export const HEADS = ["int load", "int& load", "const int& load"] as const;
export const BODIES = ["load = load + 10;", 'std::cout << load << " ";'] as const;
/** What `for (HEAD : loads) { BODY }` does. */
export function rangeFor(list: readonly number[], head: number, body: number) {
  if (body === 0 && head === 2) return { compiles: false, after: [...list], prints: "" };
  return { compiles: true, after: body === 0 && head === 1 ? list.map((x) => x + 10) : [...list], prints: body === 1 ? list.join(" ") : "" };
}
const RANGE_GOALS = [["change", "Add 10 to every load in the vector."], ["lost", "Do the same work, and lose all of it."], ["refuse", "Write a loop that the compiler refuses."], ["safe", "Print all loads without copying them, and with the promise that nothing changes."]] as const;
export function RangeForLabCpp() {
  const [s, setS] = useState({ head: 0, body: 1 });
  const [list, setList] = useState([540, 320, 610]);
  const [say, setSay] = useState("Choose the head and the body, guess what will happen, and then run the loop.");
  const [won, setWon] = useState(new Set<string>());
  const run = () => {
    const r = rangeFor(list, s.head, s.body), work = s.body === 0;
    setList(r.after);
    setSay(!r.compiles ? "The compiler refuses: load is const, so it cannot get a new value. The program does not even start."
      : work ? (s.head === 1 ? "load was another name for the element itself, so every element in the vector has changed." : "Each round copied one element into load, changed the copy, and threw it away. The vector is as before.")
      : `Prints ${r.prints}. ${s.head === 0 ? "Each element was copied into load first. For an int this costs nothing worth mentioning." : s.head === 1 ? "Nothing was copied. But this head also allows changes, and here nobody needs that." : "Nothing was copied, and the word const promises that the vector stays as it is."}`);
    setWon((w) => plus(w, [work && s.head === 1 && "change", work && s.head === 0 && "lost", !r.compiles && "refuse", !work && s.head === 2 && "safe"]));
  };
  return (
    <section className="box turn lab" aria-label="Copy or original">
      <div className="head"><span>Copy or original</span>{count(won, RANGE_GOALS)}</div>
      <div className="pad">
        <Slots list={list} label="The vector loads, with positions" />
        <div className="line"><span>for (</span><select className="cc-pick" aria-label="Head of the loop" value={s.head} onChange={(e) => setS({ ...s, head: Number(e.target.value) })}>{HEADS.map((h, i) => <option key={h} value={i}>{h}</option>)}</select><span> : loads) {"{"}</span></div>
        <div className="line"><span>&nbsp;&nbsp;</span><select className="cc-pick" aria-label="Body of the loop" value={s.body} onChange={(e) => setS({ ...s, body: Number(e.target.value) })}>{BODIES.map((b, i) => <option key={b} value={i}>{b}</option>)}</select></div>
        <div className="line"><span>{"}"}</span></div>
        <div className="row cc-gap"><button type="button" className="btn main" onClick={run}>Run the loop</button></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={RANGE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Functions: which head fits the job? ---------- */
export const RETURNS = ["void", "int", "std::vector<int>"] as const;
export const PARAMS = ["std::vector<int> loads", "const std::vector<int>& loads", "std::vector<int>& loads"] as const;
export const JOBS = [
  { name: "total", say: "Add up all loads and hand back the sum.", ret: 1, body: "int sum = 0;\n    for (int load : loads) { sum += load; }\n    return sum;" },
  { name: "addRide", say: "Put one more load at the end of the vector that belongs to main.", ret: 0, body: "loads.push_back(75);" },
  { name: "heavy", say: "Hand back a new vector with only the loads above 500. The vector in main stays as it is.", ret: 2, body: "std::vector<int> result;\n    for (int load : loads) {\n        if (load > 500) { result.push_back(load); }\n    }\n    return result;" },
  { name: "dropLast", say: "Remove the last load from the vector that belongs to main, and hand back the load that was removed.", ret: 1, body: "int last = loads.back();\n    loads.pop_back();\n    return last;" },
] as const;
const CHANGES = new Set<string>(["addRide", "dropLast"]);
export type Fit = "right" | "return" | "refused" | "lost" | "copies" | "open";
/** Judges a function head for a job. Param 0 is a copy, 1 a const reference, 2 a reference. */
export function judgeHead(job: number, ret: number, param: number): Fit {
  const j = JOBS[job];
  if (ret !== j.ret) return "return";
  if (CHANGES.has(j.name)) return param === 2 ? "right" : param === 1 ? "refused" : "lost";
  return param === 1 ? "right" : param === 0 ? "copies" : "open";
}
const FIT_SAY: Record<Fit, string> = {
  right: "This head fits. It says what the function hands back, and it says honestly whether your vector can change.",
  return: "Look at the return type first. What does the job hand back: nothing, one number, or a whole vector?",
  refused: "The compiler refuses. The head promises with const that nothing changes, and the body changes the vector.",
  lost: "It compiles, and the change is lost. The function works on its own copy, and the vector in main does not notice.",
  copies: "The result is right. But every call copies the whole vector first, only to read it. Can you save that work?",
  open: "The result is right. But this head says: I may change your vector. A reader now has to check the body. Can the head promise more?",
};
const HEAD_GOALS = JOBS.map((j) => [j.name, `Find the best head for ${j.name}.`] as const);
export function HeadDeskCpp() {
  const [job, setJob] = useState(0);
  const [s, setS] = useState({ ret: 0, param: 0 });
  const [say, setSay] = useState("Read the job, choose both parts of the head, and then check it.");
  const [won, setWon] = useState(new Set<string>());
  const j = JOBS[job];
  const check = () => { const f = judgeHead(job, s.ret, s.param); setSay(FIT_SAY[f]); if (f === "right") setWon((w) => new Set(w).add(j.name)); };
  return (
    <section className="box turn lab" aria-label="Which head fits">
      <div className="head"><span>Which head fits?</span>{count(won, HEAD_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a job">{JOBS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === job} onClick={() => { setJob(i); setS({ ret: 0, param: 0 }); setSay("Read the job, choose both parts of the head, and then check it."); }}>{x.name}</button>)}</div>
        <p className="lead-in">{j.say}</p>
        <div className="line"><select className="cc-pick" aria-label="Return type" value={s.ret} onChange={(e) => setS({ ...s, ret: Number(e.target.value) })}>{RETURNS.map((r, i) => <option key={r} value={i}>{r}</option>)}</select><span>{j.name}(</span></div>
        <div className="line"><span>&nbsp;&nbsp;</span><select className="cc-pick" aria-label="Parameter" value={s.param} onChange={(e) => setS({ ...s, param: Number(e.target.value) })}>{PARAMS.map((p, i) => <option key={p} value={i}>{p}</option>)}</select><span>) {"{"}</span></div>
        <pre tabIndex={0} className="codeview cc-body"><code>{`    ${j.body}\n}`}</code></pre>
        <div className="row cc-gap"><button type="button" className="btn main" onClick={check}>Check this head</button></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={HEAD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Sorting: ready tools and the range they work on ---------- */
export const TOOLS = ["std::sort(loads.begin(), loads.end());", "std::sort(loads.begin(), loads.end(), std::greater<int>());", "std::reverse(loads.begin(), loads.end());", "std::sort(loads.begin() + 1, loads.end());", "loads.pop_back();"] as const;
/** Only called with a vector that is not empty. */
export function applyTool(list: readonly number[], tool: number) {
  const up = (l: readonly number[]) => [...l].sort((a, b) => a - b);
  if (tool === 0) return up(list);
  if (tool === 1) return up(list).reverse();
  if (tool === 2) return [...list].reverse();
  if (tool === 3) return [...list.slice(0, 1), ...up(list.slice(1))];
  return list.slice(0, -1);
}
export const TOOL_START = [540, 320, 610, 480];
export const TOOL_GOALS = [["320,480,540,610", "Lightest first: { 320, 480, 540, 610 }."], ["540,320,480,610", "Keep 540 in front, and sort only the others."], ["320,480,540", "Throw out the heaviest load, and only that one."], ["610,320,480,540", "Heaviest first, and the others behind it from light to heavy."]] as const;
export function ToolLabCpp() {
  const [list, setList] = useState(TOOL_START);
  const [lines, setLines] = useState<number[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const run = (i: number) => {
    const next = applyTool(list, i);
    setList(next); setLines([...lines, i]);
    setWon((w) => plus(w, [TOOL_GOALS.some(([id]) => id === next.join()) && next.join()]));
  };
  return (
    <section className="box turn lab" aria-label="Tool bench">
      <div className="head"><span>Tool bench</span>{count(won, TOOL_GOALS)}</div>
      <div className="pad">
        <Slots list={list} label="The vector loads, with positions" />
        <div className="cc-tools" role="group" aria-label="Lines of the program">{TOOLS.map((t, i) => <button key={t} type="button" className="btn mono" disabled={!list.length} onClick={() => run(i)}>{t}</button>)}</div>
        <p className="lab-says" aria-live="polite">{lines.length ? `${lines.length} ${lines.length === 1 ? "line" : "lines"} so far. loads is now ${braces(list)}.` : `loads is ${braces(list)}. Every line works on the result of the line before it.`}</p>
        <button type="button" className="btn quiet" onClick={() => { setList(TOOL_START); setLines([]); }}>Start again</button>
        <Goals items={TOOL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Tables: row first, then column ---------- */
export const GUESTS = [[12, 30, 28, 9], [8, 35, 31, 14], [10, 22, 40, 11]] as const;
export type GridMode = "cell" | "row" | "column";
/** The cells that are visited, and their sum. null: .at() stops the program. */
export function gridAsk(mode: GridMode, r: number, c: number) {
  const rows = GUESTS.length, cols = GUESTS[0].length;
  if ((mode !== "column" && r >= rows) || (mode !== "row" && c >= cols)) return null;
  const cells = mode === "cell" ? [[r, c]] : mode === "row" ? GUESTS[r].map((_, i) => [r, i]) : GUESTS.map((_, i) => [i, c]);
  return { cells, sum: cells.reduce((s, [a, b]) => s + GUESTS[a][b], 0) };
}
const MODE_CODE: Record<GridMode, string> = {
  cell: "std::cout << guests.at(r).at(c);",
  row: "int sum = 0;\nfor (int n : guests.at(r)) {\n    sum += n;\n}",
  column: "int sum = 0;\nfor (const auto& row : guests) {\n    sum += row.at(c);\n}",
};
const GRID_GOALS = [["forty", "Read the cell that holds 40."], ["stop", "Ask for a cell that does not exist."], ["swap", "Find a cell where r and c cannot change places, because the other cell does not exist."], ["car", "Which car carried 88 guests? Show its row."], ["hour", "Find the busiest hour."]] as const;
export function GridLabCpp() {
  const [s, setS] = useState({ mode: "cell" as GridMode, r: 0, c: 0 });
  const [won, setWon] = useState(new Set<string>());
  const a = gridAsk(s.mode, s.r, s.c);
  const go = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = gridAsk(n.mode, n.r, n.c), cell = n.mode === "cell";
    setS(n);
    setWon((w) => plus(w, [cell && x?.sum === 40 && "forty", !x && "stop", cell && !!x && !gridAsk("cell", n.c, n.r) && "swap", n.mode === "row" && x?.sum === 88 && "car", n.mode === "column" && x?.sum === 99 && "hour"]));
  };
  const on = (r: number, c: number) => !!a?.cells.some(([x, y]) => x === r && y === c);
  const step = (name: "r" | "c", max: number) => <><button type="button" className="btn" disabled={!s[name]} onClick={() => go({ [name]: s[name] - 1 })}>{name} down</button><span className="mono">{name} = {s[name]}</span><button type="button" className="btn" disabled={s[name] >= max} onClick={() => go({ [name]: s[name] + 1 })}>{name} up</button></>;
  return (
    <section className="box turn lab" aria-label="Table lab">
      <div className="head"><span>Table lab</span>{count(won, GRID_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="What to read">{([["cell", "One cell"], ["row", "A whole row"], ["column", "A whole column"]] as const).map(([m, t]) => <button key={m} type="button" aria-pressed={s.mode === m} onClick={() => go({ mode: m })}>{t}</button>)}</div>
        <div className="cc-scroll"><table className="cc-grid"><caption>Guests per car and hour</caption><thead><tr><td /><th scope="col">[0]</th><th scope="col">[1]</th><th scope="col">[2]</th><th scope="col">[3]</th></tr></thead>
          <tbody>{GUESTS.map((row, r) => <tr key={r}><th scope="row">[{r}]</th>{row.map((n, c) => <td key={c} className={on(r, c) ? "on" : ""}>{n}</td>)}</tr>)}</tbody></table></div>
        <pre tabIndex={0} className="codeview cc-body"><code>{MODE_CODE[s.mode]}</code></pre>
        {s.mode !== "column" && <div className="row cc-gap">{step("r", 4)}</div>}
        {s.mode !== "row" && <div className="row cc-gap">{step("c", 4)}</div>}
        <p className="lab-says" aria-live="polite">{!a ? "at() stops the program with an exception. The rows are 0 to 2, and the columns are 0 to 3." : s.mode === "cell" ? `Row ${s.r}, then column ${s.c}: ${a.sum} guests.` : s.mode === "row" ? `The loop stays in row ${s.r} and visits ${a.cells.length} cells. The sum is ${a.sum}.` : `The loop visits every row and takes one cell from each. The sum is ${a.sum}.`}</p>
        <Goals items={GRID_GOALS} won={won} />
      </div>
    </section>
  );
}
