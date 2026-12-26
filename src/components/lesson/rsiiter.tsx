"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for Rust Intermediate: closures, iterators and lifetimes. The rules are exported and tested against the real compiler. */

const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

/* ---------- Will Rust accept it? One small change per case ---------- */
export type CaseRsi = { id: string; name: string; code: string; says?: string; shows?: string; why: string };
const CASE_GOALS = [["all", "Try every case."], ["five", "Predict five cases correctly at the first try."]] as const;

function CaseLab({ title, lead, cases }: { title: string; lead: string; cases: readonly CaseRsi[] }) {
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
        <p className="lead-in">{lead}</p>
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

/* ---------- Closures: borrow, borrow to change, or take ---------- */
export const CAPTURE_CASES: readonly CaseRsi[] = [
  { id: "reads", name: "Only reads", code: `fn main() {\n    let limit = 100;\n    let is_busy = |p: u32| p > limit;\n    println!("{}", is_busy(130));\n    println!("limit {}", limit);\n}\n`, shows: "true\nlimit 100\n", why: "The closure only reads limit, so it borrows it with &. Anybody else may read limit at the same time." },
  { id: "no-mut", name: "Changes, without mut", code: `fn main() {\n    let mut total = 0;\n    let add = |fare: u32| total += fare;\n    add(450);\n    println!("{}", total);\n}\n`, says: "cannot borrow `add` as mutable, as it is not declared as mutable", why: "The body changes total. Each call changes what the closure holds, so the closure itself must be let mut." },
  { id: "mut", name: "Changes, with mut", code: `fn main() {\n    let mut total = 0;\n    let mut add = |fare: u32| total += fare;\n    add(450);\n    add(250);\n    println!("{}", total);\n}\n`, shows: "700\n", why: "After the last call of add, its &mut borrow of total ends. Then total may be read again." },
  { id: "peek", name: "A look in the middle", code: `fn main() {\n    let mut total = 0;\n    let mut add = |fare: u32| total += fare;\n    add(450);\n    println!("{}", total);\n    add(250);\n}\n`, says: "cannot borrow `total` as immutable because it is also borrowed as mutable", why: "add is used again in the last line, so its &mut borrow is still alive when println wants to read total." },
  { id: "move-text", name: "move with a String", code: `fn main() {\n    let name = String::from("Heron");\n    let call = move || println!("Boarding: {}", name);\n    call();\n    println!("{}", name);\n}\n`, says: "borrow of moved value: `name`", why: "move takes the String into the closure. The old name outside is empty now." },
  { id: "move-number", name: "move with a number", code: `fn main() {\n    let limit = 100;\n    let is_busy = move |p: u32| p > limit;\n    println!("{}", is_busy(80));\n    println!("limit {}", limit);\n}\n`, shows: "false\nlimit 100\n", why: "A number is copied, not moved. The closure has its own 100, and limit outside still works." },
  { id: "twice", name: "Give it away twice", code: `fn main() {\n    let name = String::from("Heron");\n    let hand_over = || name;\n    let a = hand_over();\n    let b = hand_over();\n    println!("{} {}", a, b);\n}\n`, says: "use of moved value: `hand_over`", why: "The first call gave the String away. A closure that gives a captured value away can be called only once: it is FnOnce." },
];
export const CaptureLabRsi = () => <CaseLab title="Borrow, change or take?" lead="Choose a case. Each closure captures in its own way. Predict: does Rust accept the program?" cases={CAPTURE_CASES} />;

/* ---------- Iterators: next(), one item at a time ---------- */
export const NEXT_LIST = [120, 45, 210] as const;
export const NEXT_RS = `fn main() {\n    let trips = vec![${NEXT_LIST.join(", ")}];\n    let mut it = trips.iter();\n`;
/** What the k-th call of next() prints with {:?}. */
export const nextSays = (k: number) => (k < NEXT_LIST.length ? `Some(${NEXT_LIST[k]})` : "None");
export const nextProgram = (calls: number) => `${NEXT_RS}${Array.from({ length: calls }, () => `    println!("{:?}", it.next());\n`).join("")}}\n`;
const NEXT_GOALS = [["end", "Reach the end of the trips."], ["after", "Ask once more after the end."]] as const;

export function NextLabRsi() {
  const [calls, setCalls] = useState(0);
  const won = new Set<string>();
  if (calls >= NEXT_LIST.length + 1) won.add("end");
  if (calls >= NEXT_LIST.length + 2) won.add("after");
  const last = calls ? nextSays(calls - 1) : "";
  return (
    <section className="box turn lab" aria-label="Asking an iterator">
      <div className="head"><span>Asking an iterator</span>{count(won, NEXT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The iterator <code>it</code> stands before the first trip. Each press runs <code>println!("{"{:?}"}", it.next());</code></p>
        <CodeView code={nextProgram(Math.min(calls, 6))} language="rust" label="The program so far" />
        <div className="row" role="group" aria-label="The trips in the Vec">{NEXT_LIST.map((p, i) => <span key={i} className={`btn${i < calls ? " kept" : ""}`} aria-label={`Trip ${i + 1}: ${p} passengers${i < calls ? ", already given out" : ""}`}>{p}{i === calls ? " ◀ next" : ""}</span>)}</div>
        <div className="row">
          <button type="button" className="btn" onClick={() => setCalls(calls + 1)} disabled={calls >= 6}>it.next()</button>
          <button type="button" className="btn" onClick={() => setCalls(0)}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">{!calls ? "Nothing has been asked yet. The iterator has done no work." : calls <= NEXT_LIST.length ? `next() gave ${last}: a borrow of trip ${calls}, wrapped in Some. The iterator moved one place on.` : `next() gave None. The iterator is at the end, and it stays there: every further call gives None again.`}</p>
        {calls > 0 && <pre tabIndex={0} className="out" aria-label="The screen">{Array.from({ length: Math.min(calls, 6) }, (_, k) => nextSays(k)).join("\n")}</pre>}
        <Goals items={NEXT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Adapters: build a chain, watch each trip go through it ---------- */
export const PIPE_TRIPS = [120, 45, 210, 98, 101, 30] as const;
export const PIPE_STEPS = {
  filter: { code: ".filter(|p| *p > 100)", say: "keep the trips over 100" },
  map: { code: ".map(|p| p + 5)", say: "add the 5 crew" },
  take: { code: ".take(2)", say: "only the first 2" },
  skip: { code: ".skip(1)", say: "leave out the first one" },
} as const;
export type PipeStep = keyof typeof PIPE_STEPS;
export const pipeChain = (steps: readonly PipeStep[], rev: boolean) => `trips.into_iter()${rev ? ".rev()" : ""}${steps.map((s) => PIPE_STEPS[s].code).join("")}`;
export const pipeProgram = (steps: readonly PipeStep[], rev: boolean) => `fn main() {\n    let trips = vec![${PIPE_TRIPS.join(", ")}];\n    let result: Vec<u32> = ${pipeChain(steps, rev)}.collect();\n    println!("{:?}", result);\n}\n`;
/** Follow each trip through the chain, as the real iterator does: one trip at a time, and take stops the whole chain. */
export function pipeRun(steps: readonly PipeStep[], rev: boolean): { out: number[]; story: { from: number; said: string }[] } {
  const src = rev ? [...PIPE_TRIPS].reverse() : [...PIPE_TRIPS];
  const left = steps.map((s) => (s === "take" ? 2 : s === "skip" ? 1 : 0));
  const out: number[] = [], story: { from: number; said: string }[] = [];
  let stopped = false;
  for (const from of src) {
    if (stopped) { story.push({ from, said: "never asked: take already had enough" }); continue; }
    // A take that is used up gives None before it asks the steps in front of it.
    const done = steps.findIndex((s, i) => s === "take" && left[i] === 0);
    if (done >= 0) { stopped = true; story.push({ from, said: "never asked: take already had enough" }); continue; }
    let v = from, said = "", gone = false;
    for (let i = 0; i < steps.length && !gone; i++) {
      const s = steps[i];
      if (s === "filter") { if (!(v > 100)) { gone = true; said += `dropped by filter (${v})`; } }
      else if (s === "map") { said += `map: ${v} → ${v + 5}, `; v += 5; }
      else if (s === "skip") { if (left[i] > 0) { left[i]--; gone = true; said += "dropped by skip"; } }
      else if (left[i] > 0) left[i]--;
    }
    if (!gone) { out.push(v); said += `collected: ${v}`; }
    story.push({ from, said });
  }
  return { out, story };
}
const PIPE_GOALS = [["order", "Find two chains with the same steps in another order, and different results."], ["lazy", "Make a trip that is never asked."]] as const;

export function PipeLabRsi() {
  const [steps, setSteps] = useState<PipeStep[]>([]);
  const [rev, setRev] = useState(false);
  const [seen, setSeen] = useState<Record<string, string>>({});
  const r = pipeRun(steps, rev);
  const won = new Set<string>();
  const key = [...steps].sort().join(",") + (rev ? "r" : "");
  const res = JSON.stringify(r.out);
  if (Object.entries(seen).some(([k, v]) => k.split("|")[0] === key && k.split("|")[1] !== steps.join(",") && v !== res)) won.add("order");
  if (r.story.some((s) => s.said.startsWith("never"))) won.add("lazy");
  const put = (next: PipeStep[], nextRev = rev) => {
    const r2 = pipeRun(next, nextRev);
    setSeen({ ...seen, [`${[...next].sort().join(",")}${nextRev ? "r" : ""}|${next.join(",")}`]: JSON.stringify(r2.out) });
    setSteps(next); setRev(nextRev);
  };
  return (
    <section className="box turn lab" aria-label="A chain of adapters">
      <div className="head"><span>A chain of adapters</span>{count(won, PIPE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Add steps to the chain, up to four. Nothing runs until <code>collect()</code> asks for the trips, one at a time.</p>
        <div className="row" role="group" aria-label="Add a step">{(Object.keys(PIPE_STEPS) as PipeStep[]).map((s) => <button key={s} type="button" className="btn" disabled={steps.length >= 4} onClick={() => put([...steps, s])}><code>{PIPE_STEPS[s].code}</code> {PIPE_STEPS[s].say}</button>)}</div>
        <div className="row">
          <button type="button" className="btn" aria-pressed={rev} onClick={() => put(steps, !rev)}>Start from the end: <code>.rev()</code></button>
          <button type="button" className="btn" disabled={!steps.length} onClick={() => put(steps.slice(0, -1))}>Remove the last step</button>
          <button type="button" className="btn" onClick={() => { setSteps([]); setRev(false); }}>Start again</button>
        </div>
        <CodeView code={pipeProgram(steps, rev)} language="rust" label="The program" />
        <table>
          <caption className="sr">What happens to each trip</caption>
          <thead><tr><th scope="col">Trip</th><th scope="col">What happens to it</th></tr></thead>
          <tbody>{r.story.map((s, i) => <tr key={i}><td>{s.from}</td><td>{s.said}</td></tr>)}</tbody>
        </table>
        <p className="lab-says" aria-live="polite">The program prints <code>{`[${r.out.join(", ")}]`}</code></p>
        <Goals items={PIPE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Collecting: one question, one answer ---------- */
export const ASK_TRIPS = [120, 45, 210, 98] as const;
export const ASK_TOOLS = [
  { id: "count", code: "trips.iter().count()", say: "how many" },
  { id: "sum", code: "trips.iter().sum::<u32>()", say: "all passengers" },
  { id: "max", code: "trips.iter().max()", say: "the biggest" },
  { id: "min", code: "trips.iter().min()", say: "the smallest" },
  { id: "find", code: "trips.iter().find(|p| **p > 100)", say: "the first over 100" },
  { id: "position", code: "trips.iter().position(|p| *p > 100)", say: "where the first over 100 is" },
  { id: "any", code: "trips.iter().any(|p| *p > 200)", say: "is any over 200?" },
  { id: "all", code: "trips.iter().all(|p| *p > 50)", say: "are all over 50?" },
] as const;
export type AskTool = (typeof ASK_TOOLS)[number]["id"];
/** What `println!("{:?}", ...)` shows for the tool, on the four trips or on an empty Vec. */
export function askSays(tool: AskTool, empty: boolean): string {
  const t: number[] = empty ? [] : [...ASK_TRIPS];
  const opt = (x: number | undefined) => (x === undefined ? "None" : `Some(${x})`);
  const at = t.findIndex((p) => p > 100);
  switch (tool) {
    case "count": return String(t.length);
    case "sum": return String(t.reduce((a, b) => a + b, 0));
    case "max": return opt(t.length ? Math.max(...t) : undefined);
    case "min": return opt(t.length ? Math.min(...t) : undefined);
    case "find": return opt(t.find((p) => p > 100));
    case "position": return opt(at < 0 ? undefined : at);
    case "any": return String(t.some((p) => p > 200));
    case "all": return String(t.every((p) => p > 50));
  }
}
export const askProgram = (code: string, empty: boolean) => `fn main() {\n    let trips: Vec<u32> = ${empty ? "Vec::new()" : `vec![${ASK_TRIPS.join(", ")}]`};\n    println!("{:?}", ${code});\n}\n`;
const ASK_WHY: Record<AskTool, string> = {
  count: "count goes through all trips and counts them. An empty list gives 0.",
  sum: "sum adds everything. It needs to know the type of the result, here u32. An empty list gives 0.",
  max: "max gives an Option: an empty list has no biggest trip. It is a borrow of the trip in the list.",
  min: "min is the same as max, from the other side. Empty gives None.",
  find: "find stops at the first trip for which the rule is true, and gives it in Some. Its closure gets a borrow of the item, which is already a borrow here: two stars.",
  position: "position gives the place of the first match, starting at 0, or None. Its closure gets the item itself: one star.",
  any: "any stops at the first true. On an empty list, nothing is true, so it gives false.",
  all: "all stops at the first false. On an empty list, nothing is false, so it gives true.",
};
const ASK_GOALS = [["all8", "Ask all eight questions."], ["empty", "Ask at least four questions of the empty list."]] as const;

export function ConsumeLabRsi() {
  const [tool, setTool] = useState<AskTool>("count");
  const [empty, setEmpty] = useState(false);
  const [asked, setAsked] = useState<Set<string>>(new Set(["count"]));
  const t = ASK_TOOLS.find((x) => x.id === tool)!;
  const won = new Set<string>();
  if (ASK_TOOLS.every((x) => asked.has(x.id))) won.add("all8");
  if ([...asked].filter((x) => x.endsWith(":empty")).length >= 4) won.add("empty");
  const choose = (id: AskTool, e: boolean) => { setTool(id); setEmpty(e); setAsked(new Set([...asked, id, ...(e ? [`${id}:empty`] : [])])); };
  return (
    <section className="box turn lab" aria-label="One question, one answer">
      <div className="head"><span>One question, one answer</span>{count(won, ASK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a question for the trips <code>[{ASK_TRIPS.join(", ")}]</code>. Then ask the same question of an empty list.</p>
        <div className="row" role="group" aria-label="Choose a question">{ASK_TOOLS.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === tool} onClick={() => choose(x.id, empty)}>{x.say}</button>)}</div>
        <div className="row"><button type="button" className="btn" aria-pressed={empty} onClick={() => choose(tool, !empty)}>Use an empty list</button></div>
        <CodeView code={askProgram(t.code, empty)} language="rust" label="The program" />
        <div aria-live="polite">
          <pre tabIndex={0} className="out" aria-label="The screen">{askSays(tool, empty)}</pre>
          <p className="lab-says">{ASK_WHY[tool]}</p>
        </div>
        <Goals items={ASK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Your own iterator: the departures of a morning ---------- */
export const DEPART_EVERY = [30, 45, 60] as const;
export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** The struct after each call of next(), and what the call gave. First departure 08:00, last one at 10:00 at the latest. */
export function departCalls(every: number, calls: number): { gave: string; next: number }[] {
  let next = 480;
  const r: { gave: string; next: number }[] = [];
  for (let k = 0; k < calls; k++) {
    if (next > 600) { r.push({ gave: "None", next }); continue; }
    const now = next;
    next += every;
    r.push({ gave: `Some(${now})`, next });
  }
  return r;
}
export const DEPART_IMPL = `struct Departures {\n    at: u32,\n    last: u32,\n    every: u32,\n}\n\nimpl Iterator for Departures {\n    type Item = u32;\n\n    fn next(&mut self) -> Option<u32> {\n        if self.at > self.last {\n            return None;\n        }\n        let now = self.at;\n        self.at += self.every;\n        Some(now)\n    }\n}\n`;
export const departProgram = (every: number, calls: number) => `${DEPART_IMPL}\nfn main() {\n    let mut times = Departures { at: 480, last: 600, every: ${every} };\n${Array.from({ length: calls }, () => `    let gave = times.next();\n    println!("{:?} {}", gave, times.at);\n`).join("")}}\n`;
const DEPART_GOALS = [["none", "Reach None with every 45 minutes."], ["three", "Try all three gaps."]] as const;

export function DepartLabRsi() {
  const [every, setEvery] = useState<number>(30);
  const [calls, setCalls] = useState(0);
  const [tried, setTried] = useState<Set<number>>(new Set([30]));
  const r = departCalls(every, calls);
  const won = new Set<string>();
  if (every === 45 && r.some((x) => x.gave === "None")) won.add("none");
  if (tried.size === 3) won.add("three");
  const now = r.length ? r[r.length - 1] : null;
  return (
    <section className="box turn lab" aria-label="The departures of a morning">
      <div className="head"><span>The departures of a morning</span>{count(won, DEPART_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A <code>Departures</code> value starts at 08:00 (480 minutes after midnight) and ends at 10:00 (600) at the latest. Each press calls <code>next()</code>.</p>
        <div className="row" role="group" aria-label="Minutes between departures">{DEPART_EVERY.map((e) => <button key={e} type="button" className="btn" aria-pressed={e === every} onClick={() => { setEvery(e); setCalls(0); setTried(new Set([...tried, e])); }}>every {e} minutes</button>)}</div>
        <CodeView code={DEPART_IMPL} language="rust" label="The struct and its next method" />
        <table>
          <caption className="sr">The fields of times</caption>
          <thead><tr><th scope="col">at</th><th scope="col">last</th><th scope="col">every</th></tr></thead>
          <tbody><tr><td>{now ? now.next : 480} ({hhmm(now ? now.next : 480)})</td><td>600 (10:00)</td><td>{every}</td></tr></tbody>
        </table>
        <div className="row">
          <button type="button" className="btn" disabled={calls >= 8} onClick={() => setCalls(calls + 1)}>times.next()</button>
          <button type="button" className="btn" onClick={() => setCalls(0)}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">{!now ? "No call yet. The struct only holds three numbers." : now.gave === "None" ? `at (${now.next}) is later than last (600), so next() gives None and changes nothing.` : `next() gave ${now.gave}, that is ${hhmm(Number(now.gave.slice(5, -1)))}, and moved the field at on by ${every} minutes.`}</p>
        {calls > 0 && <pre tabIndex={0} className="out" aria-label="What next gave">{r.map((x) => x.gave).join("\n")}</pre>}
        <Goals items={DEPART_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The borrowing rules: how long does a borrow last? ---------- */
const FERRY = `struct Ferry {\n    name: String,\n    seats: u32,\n}\n\nimpl Ferry {\n    fn board(&mut self) {\n        self.seats -= 1;\n    }\n}\n\n`;
const FERRY_PLAIN = `struct Ferry {\n    name: String,\n    seats: u32,\n}\n\n`;
export const BORROW_TIME_CASES: readonly CaseRsi[] = [
  { id: "last-use", name: "Read, then push", code: `fn main() {\n    let mut trips = vec![120, 45];\n    let first = &trips[0];\n    println!("{}", first);\n    trips.push(30);\n    println!("{}", trips.len());\n}\n`, shows: "120\n3\n", why: "The borrow first is used for the last time on line 4. It is over before push, so there is no conflict." },
  { id: "used-after", name: "Push, then read", code: `fn main() {\n    let mut trips = vec![120, 45];\n    let first = &trips[0];\n    trips.push(30);\n    println!("{}", first);\n}\n`, says: "cannot borrow `trips` as mutable because it is also borrowed as immutable", why: "first is still needed on line 5, so its borrow lasts until then. push in the middle could move the whole list to a new place, and first would point at nothing." },
  { id: "copy-out", name: "Copy the number out", code: `fn main() {\n    let mut trips = vec![120, 45];\n    let first = trips[0];\n    trips.push(30);\n    println!("{}", first);\n}\n`, shows: "120\n", why: "Without &, first is a copy of the number, not a borrow. The list may change as it likes." },
  { id: "loop-push", name: "Push inside the loop", code: `fn main() {\n    let mut trips = vec![120, 45];\n    for t in &trips {\n        if *t > 100 {\n            trips.push(*t);\n        }\n    }\n}\n`, says: "cannot borrow `trips` as mutable because it is also borrowed as immutable", why: "The for loop borrows trips for its whole run. A push in the middle would change the list that the loop is walking through." },
  { id: "two-fields", name: "Two fields at once", code: `${FERRY_PLAIN}fn main() {\n    let mut swan = Ferry { name: String::from("Swan"), seats: 120 };\n    let name = &swan.name;\n    swan.seats -= 1;\n    println!("{} {}", name, swan.seats);\n}\n`, shows: "Swan 119\n", why: "Rust sees that name and seats are two different fields. Borrowing one and changing the other is fine." },
  { id: "method", name: "A field and a method", code: `${FERRY}fn main() {\n    let mut swan = Ferry { name: String::from("Swan"), seats: 120 };\n    let name = &swan.name;\n    swan.board();\n    println!("{} {}", name, swan.seats);\n}\n`, says: "cannot borrow `swan` as mutable because it is also borrowed as immutable", why: "board takes &mut self, the whole ferry. Rust does not look inside the method, so it must assume that board could change name too." },
  { id: "block", name: "The owner ends first", code: `fn main() {\n    let first;\n    {\n        let trips = vec![120, 45];\n        first = &trips[0];\n    }\n    println!("{}", first);\n}\n`, says: "`trips` does not live long enough", why: "trips is thrown away at the } of its block. first would still be used after that, pointing at nothing." },
];
export const BorrowTimeLabRsi = () => <CaseLab title="How long does a borrow last?" lead="Choose a case. Look for the last use of each borrow. Predict: does Rust accept the program?" cases={BORROW_TIME_CASES} />;

/* ---------- Lifetimes: which input does the answer borrow from? ---------- */
const PICK = `fn longer<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\n`;
const FIRST = `fn first_of<'a>(a: &'a str, _b: &str) -> &'a str {\n    a\n}\n\n`;
export const LIFETIME_CASES: readonly CaseRsi[] = [
  { id: "no-names", name: "No lifetime written", code: `fn longer(a: &str, b: &str) -> &str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    println!("{}", longer("Ash Bay", "Old Mill"));\n}\n`, says: "missing lifetime specifier", why: "Two borrows go in, one comes out. From the first line alone, Rust cannot tell which one the answer borrows from, so it asks you to say it." },
  { id: "both-live", name: "Both live long", code: `${PICK}fn main() {\n    let morning = String::from("North Pier");\n    let evening = String::from("Ash Bay");\n    let port = longer(&morning, &evening);\n    println!("{}", port);\n}\n`, shows: "North Pier\n", why: "'a means: the answer may be either input. Both Strings live until the end of main, so the answer is safe until then." },
  { id: "inside", name: "Short, used inside", code: `${PICK}fn main() {\n    let morning = String::from("North Pier");\n    {\n        let evening = String::from("Ash Bay");\n        let port = longer(&morning, &evening);\n        println!("{}", port);\n    }\n}\n`, shows: "North Pier\n", why: "evening lives only inside the block, but port is also used only inside it. While port is in use, both inputs still exist." },
  { id: "outside", name: "Short, used outside", code: `${PICK}fn main() {\n    let morning = String::from("North Pier");\n    let port;\n    {\n        let evening = String::from("Ash Bay");\n        port = longer(&morning, &evening);\n    }\n    println!("{}", port);\n}\n`, says: "`evening` does not live long enough", why: "The answer might be evening, and port is used after evening is gone. Rust refuses, even though this time the answer was morning: it checks the promise of the first line, not the text of the run." },
  { id: "only-first", name: "The answer is always a", code: `${FIRST}fn main() {\n    let morning = String::from("North Pier");\n    let port;\n    {\n        let evening = String::from("Ash Bay");\n        port = first_of(&morning, &evening);\n    }\n    println!("{}", port);\n}\n`, shows: "North Pier\n", why: "first_of says that the answer borrows only from a. b may end early. A lifetime describes which input the answer comes from." },
  { id: "one-input", name: "One input only", code: `fn first_word(line: &str) -> &str {\n    line.split(' ').next().unwrap_or("")\n}\n\nfn main() {\n    let line = String::from("Ash Bay 08:15");\n    println!("{}", first_word(&line));\n}\n`, shows: "Ash\n", why: "With one borrow in, the answer can only come from there. Rust fills in the lifetime by itself." },
  { id: "local", name: "Lend what dies", code: `fn make_port() -> &'static str {\n    let port = String::from("Reed Point");\n    &port\n}\n\nfn main() {\n    println!("{}", make_port());\n}\n`, says: "cannot return reference to local variable `port`", why: "port is thrown away when the function ends. No lifetime can fix that: give the String itself back, with -> String." },
];
export const LifetimeLabRsi = () => <CaseLab title="Where does the answer come from?" lead="Choose a case. Ask: which input does the answer borrow from, and does that input still exist when the answer is used?" cases={LIFETIME_CASES} />;

/* ---------- Structs that hold references ---------- */
const DEP = `struct Departure<'a> {\n    port: &'a str,\n    time: &'a str,\n}\n\nfn parse(line: &str) -> Departure<'_> {\n    let (time, port) = line.split_once(',').unwrap();\n    Departure { port, time }\n}\n\n`;
export const VIEW_CASES: readonly CaseRsi[] = [
  { id: "no-lifetime", name: "No lifetime on the struct", code: `struct Departure {\n    port: &str,\n    time: &str,\n}\n\nfn main() {\n    let d = Departure { port: "Ash Bay", time: "08:15" };\n    println!("{} {}", d.time, d.port);\n}\n`, says: "missing lifetime specifier", why: "A struct with a borrow inside must say so with <'a>. Then everybody who uses the struct knows: it cannot outlive what it borrows from." },
  { id: "lives", name: "The text lives longer", code: `${DEP}fn main() {\n    let line = String::from("08:15,Ash Bay");\n    let d = parse(&line);\n    println!("{} {}", d.time, d.port);\n}\n`, shows: "08:15 Ash Bay\n", why: "d borrows two pieces of line. line lives until the end of main, longer than d is used." },
  { id: "drop-text", name: "The text ends first", code: `${DEP}fn main() {\n    let d;\n    {\n        let line = String::from("08:15,Ash Bay");\n        d = parse(&line);\n    }\n    println!("{} {}", d.time, d.port);\n}\n`, says: "`line` does not live long enough", why: "line is thrown away at the } of its block, and d is still used after it. Its fields would point at nothing." },
  { id: "move-text", name: "Move the text away", code: `${DEP}fn main() {\n    let line = String::from("08:15,Ash Bay");\n    let d = parse(&line);\n    let kept = line;\n    println!("{} {} {}", d.time, d.port, kept);\n}\n`, says: "cannot move out of `line` because it is borrowed", why: "A moved String may be stored somewhere else. d would still point at the old place." },
  { id: "change-text", name: "Change the text", code: `${DEP}fn main() {\n    let mut line = String::from("08:15,Ash Bay");\n    let d = parse(&line);\n    line.push_str(" (late)");\n    println!("{} {}", d.time, d.port);\n}\n`, says: "cannot borrow `line` as mutable because it is also borrowed as immutable", why: "d borrows line to read it. While d is in use, nobody may change line: push_str could move the text to a bigger place." },
  { id: "after", name: "Change it after the last use", code: `${DEP}fn main() {\n    let mut line = String::from("08:15,Ash Bay");\n    let d = parse(&line);\n    println!("{} {}", d.time, d.port);\n    line.push_str(" (late)");\n    println!("{}", line);\n}\n`, shows: "08:15 Ash Bay\n08:15,Ash Bay (late)\n", why: "d is used for the last time before push_str. Its borrow is over, so line may change." },
  { id: "owned", name: "Own the text instead", code: `struct Departure {\n    port: String,\n    time: String,\n}\n\nfn main() {\n    let d;\n    {\n        let line = String::from("08:15,Ash Bay");\n        let (time, port) = line.split_once(',').unwrap();\n        d = Departure { port: port.to_string(), time: time.to_string() };\n    }\n    println!("{} {}", d.time, d.port);\n}\n`, shows: "08:15 Ash Bay\n", why: "With String fields, d owns copies of the two pieces. It needs no lifetime and may live as long as it likes. The price: two copies of the text." },
];
export const ViewLabRsi = () => <CaseLab title="A view into the text" lead="A Departure borrows two pieces of a line of the timetable. Choose a case and predict: does Rust accept it?" cases={VIEW_CASES} />;
