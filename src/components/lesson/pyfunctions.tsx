"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Functions". The rules are exported, so they can be tested against real Python. */

/* ---------- Why functions exist: which line runs next? ---------- */
/** One line that runs. `from` is the line of the main program that waits for a function, `out` is what the line prints. */
export interface WalkStep { line: number; wait: readonly number[]; out?: string }
export interface Walk { name: string; code: string; steps: readonly WalkStep[]; end: "done" | "error" }
export const WALKS: readonly Walk[] = [
  { name: "One function", end: "done",
    code: 'def print_line():\n    print("-" * 12)\n\n\nprint("Bike 7")\nprint_line()\nprint("Thank you")',
    steps: [{ line: 1, wait: [] }, { line: 5, wait: [], out: "Bike 7\n" }, { line: 6, wait: [] }, { line: 2, wait: [6], out: "------------\n" }, { line: 7, wait: [], out: "Thank you\n" }] },
  { name: "A call in a call", end: "done",
    code: 'def print_line():\n    print("-" * 12)\n\n\ndef print_title():\n    print_line()\n    print("DAY SHEET")\n    print_line()\n\n\nprint_title()\nprint("Trips: 3")',
    steps: [{ line: 1, wait: [] }, { line: 5, wait: [] }, { line: 11, wait: [] }, { line: 6, wait: [11] }, { line: 2, wait: [11, 6], out: "------------\n" }, { line: 7, wait: [11], out: "DAY SHEET\n" }, { line: 8, wait: [11] }, { line: 2, wait: [11, 8], out: "------------\n" }, { line: 12, wait: [], out: "Trips: 3\n" }] },
  { name: "Called too early", end: "error",
    code: 'print("Good morning")\nprint_hours()\n\n\ndef print_hours():\n    print("Open from 8 to 20")',
    steps: [{ line: 1, wait: [], out: "Good morning\n" }, { line: 2, wait: [] }] },
];
/** Judges one choice: a line number, or how the program ends. */
export function nextIs(w: Walk, at: number, choice: number | "done" | "error") {
  return at < w.steps.length ? choice === w.steps[at].line : choice === w.end;
}
const FIRST = "Nothing has run yet. Which line runs first? Choose it in the program.";
export function CallWalkPy() {
  const [n, setN] = useState(0);
  const [at, setAt] = useState(0);
  const [over, setOver] = useState(false);
  const [say, setSay] = useState(FIRST);
  const [solved, setSolved] = useState(new Set<number>());
  const w = WALKS[n], lines = w.code.split("\n");
  const now = w.steps[at - 1], next = w.steps[at];
  const isDef = (line: number) => lines[line - 1].startsWith("def ");
  const wait = next?.wait ?? [];
  const choose = (i: number) => { setN(i); setAt(0); setOver(false); setSay(FIRST); };
  const pick = (c: number | "done" | "error") => {
    if (over) return;
    if (nextIs(w, at, c)) {
      if (typeof c !== "number") {
        setOver(true); setSolved((s) => new Set(s).add(n));
        return setSay(c === "done" ? `Right. No line is left, so the program ends. You knew all ${w.steps.length} steps.` : "Right. In line 2, the name print_hours does not exist yet. Its def stands further down and has not run. Python stops with a NameError.");
      }
      setAt(at + 1);
      const waits = w.steps[at + 1]?.wait.length ?? 0;
      return setSay(isDef(c) ? `Right. Line ${c} runs, but it only creates the function. Nothing is printed. What comes next?`
        : w.end === "error" && at + 1 === w.steps.length ? "Right, Python arrives at this line. It looks for the name print_hours. What happens?"
        : waits > next.wait.length ? `Right. This line calls a function, so line ${c} has to wait. Where does Python go?`
        : `Right. Line ${c} has run. What comes next?`);
    }
    setSay(c === "done" ? "Not yet. There is still a line that has not had its turn."
      : c === "error" ? w.end === "error" ? "Not at this moment. First choose the line that Python reaches now." : "Every name that Python needs here already exists. There is no error."
      : !now ? "Python begins at the top of the file. Which line is that?"
      : !next ? (w.end === "error" ? "Can this call work? Has Python already seen the def of print_hours?" : "Every line has had its turn. How does the program end?")
      : isDef(now.line) ? "The lines inside a def wait until somebody calls the function. For now, Python passes over them."
      : next.wait.length > now.wait.length ? `Line ${now.line} is a call. First the lines of that function must run.`
      : next.wait.length < now.wait.length ? `The function has no more lines. Which line was waiting? Go on below line ${now.wait.at(-1)}.`
      : "The last line was an ordinary one. Then Python goes on with the next line below it.");
  };
  const out = w.steps.slice(0, at).map((s) => s.out ?? "").join("");
  return (
    <section className="box turn lab" aria-label="Where does Python go?">
      <div className="head"><span>Where does Python go?</span><small className="muted">{solved.size} of {WALKS.length} programs done</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{WALKS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{x.name}</button>)}</div>
        <p className="lead-in">You are Python. Choose the line that runs next, again and again. At the end, say how the program ends.</p>
        <CodeView code={w.code} language="python" active={now?.line} onLine={pick} label="Program. Choose the line that runs next." />
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="way-back"><span>Calls that are waiting</span><div>{wait.map((l, i) => <Flap key={i} text={`line ${l}`} />)}{!wait.length && <span className="muted">none</span>}</div></div>
        <pre tabIndex={0} className="out" role="group" aria-label="Screen">{out || " "}</pre>
        <div className="row"><button type="button" className="btn" disabled={over} onClick={() => pick("done")}>The program is finished</button><button type="button" className="btn" disabled={over} onClick={() => pick("error")}>It stops with an error</button><button type="button" className="btn quiet" disabled={!at} onClick={() => choose(n)}>Start again</button></div>
      </div>
    </section>
  );
}

/* ---------- Parameters and return values: what comes back? ---------- */
export const BODIES = {
  prints: { name: "It prints the price", code: "    print(100 + minutes * 15)" },
  returns: { name: "It returns the price", code: "    return 100 + minutes * 15" },
  both: { name: "It prints and returns", code: "    price = 100 + minutes * 15\n    print(price)\n    return price" },
  keeps: { name: "It only calculates", code: "    price = 100 + minutes * 15" },
} as const;
export type Body = keyof typeof BODIES;
export const LINES = [
  { code: "trip_price(20)", to: "nobody" }, { code: "x = trip_price(20)", to: "x" },
  { code: "print(trip_price(20))", to: "print" }, { code: "print(trip_price(20) + 50)", to: "sum" },
] as const;
export const returnProgram = (body: Body, line: number) => `def trip_price(minutes):\n${BODIES[body].code}\n\n\n${LINES[line].code}`;
/** What the program shows, what the call gives back, and whether Python stops. */
export function returned(body: Body, line: number) {
  const back = body === "returns" || body === "both" ? "400" : "None";
  const shown = body === "prints" || body === "both" ? ["400"] : [];
  const to = LINES[line].to, stops = to === "sum" && back === "None";
  if (to === "print") shown.push(back);
  if (to === "sum" && !stops) shown.push("450");
  return { back, shown, stops };
}
const RETURN_GOALS = [["450", "Show 450, and nothing else."], ["none", "Make the word None appear on the screen."], ["lost", "Let the price come back so that nobody sees it or keeps it."], ["stop", "Make Python stop with an error, although 400 is already on the screen."]] as const;
export function ReturnLabPy() {
  const [s, setS] = useState<{ body: Body; line: number }>({ body: "prints", line: 0 });
  const [won, setWon] = useState(new Set<string>());
  const r = returned(s.body, s.line), to = LINES[s.line].to;
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = returned(n.body, n.line);
    setS(n);
    const goal = x.shown.join() === "450" ? "450" : x.shown.includes("None") ? "none" : x.stops && x.shown.length ? "stop" : !x.shown.length && x.back === "400" && n.line === 0 ? "lost" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab wide" aria-label="Printed or returned?">
      <div className="head"><span>Printed or returned?</span>{count(won, RETURN_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>What does the function do? <select value={s.body} onChange={(e) => change({ body: e.target.value as Body })}>{(Object.keys(BODIES) as Body[]).map((b) => <option key={b} value={b}>{BODIES[b].name}</option>)}</select></label>
          <label>The line that calls it <select value={s.line} onChange={(e) => change({ line: Number(e.target.value) })}>{LINES.map((l, i) => <option key={l.code} value={i}>{l.code}</option>)}</select></label>
        </div>
        <div style={{ marginTop: "1.1rem" }}><CodeView code={returnProgram(s.body, s.line)} language="python" numbers={false} label="Your program" /></div>
        <div className="two-places" style={{ marginTop: "1.1rem" }}><div><span>On the screen</span><Flap text={r.shown.join(", then ") || "nothing"} /></div><div><span>Comes back from the call</span><Flap text={r.back} /></div></div>
        <p className="lab-says" aria-live="polite">{r.stops ? "TypeError. The call gave back None, and None + 50 has no meaning. Python stops here."
          : r.back === "None" ? `The function has no return, so the call gives back None. ${to === "print" ? "The outer print shows exactly that." : to === "x" ? "Now x is a name for None." : "Nobody uses it here, so you do not notice."}`
          : `The call gives back 400. ${to === "nobody" ? "Nobody takes it, so it is lost." : to === "x" ? "x is now a name for 400, and the program can go on working with it." : to === "print" ? "The outer print shows it." : "The program adds 50 to it, and print shows the sum."}`}</p>
        <Goals items={RETURN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Standard values and named arguments: which value goes where? ---------- */
export const PARAMETERS = ["minutes", "rate", "unlock"] as const;
export type Parameter = (typeof PARAMETERS)[number];
const STANDARD: Partial<Record<Parameter, number>> = { rate: 15, unlock: 100 };
export const ARGUMENTS = ["40", "25", "0", "minutes=40", "rate=25", "unlock=0"] as const;
export type Argument = (typeof ARGUMENTS)[number];
export type Bound = { ok: true; values: Record<Parameter, number>; price: number } | { ok: false; kind: "SyntaxError" | "TypeError"; why: "order" | "repeated" | "double" | "many" | "missing"; name?: Parameter };
/** Gives every value to a parameter, by the rules of Python. */
export function bind(args: readonly Argument[]): Bound {
  const got: Partial<Record<Parameter, number>> = {}, named = new Set<Parameter>();
  let position = 0, double: Parameter | undefined;
  for (const a of args) {
    const [name, value] = a.split("=") as [Parameter, string | undefined];
    if (value === undefined) {
      if (named.size) return { ok: false, kind: "SyntaxError", why: "order" };
      if (position < 3) got[PARAMETERS[position]] = Number(a);
      position++;
    } else {
      if (named.has(name)) return { ok: false, kind: "SyntaxError", why: "repeated", name };
      named.add(name);
      if (name in got) double ??= name;
      got[name] = Number(value);
    }
  }
  if (double) return { ok: false, kind: "TypeError", why: "double", name: double };
  if (position > 3) return { ok: false, kind: "TypeError", why: "many" };
  if (got.minutes === undefined) return { ok: false, kind: "TypeError", why: "missing", name: "minutes" };
  const values = { ...STANDARD, ...got } as Record<Parameter, number>;
  return { ok: true, values, price: values.unlock + values.minutes * values.rate };
}
const BIND_SAY = {
  order: "SyntaxError: a value without a name stands behind a value with a name. Python cannot read this call, so the program does not even start.",
  repeated: "SyntaxError: the same name is given twice in one call. The program does not even start.",
  double: "TypeError: this parameter gets two values, one by its place and one by its name. Python does not choose for you.",
  many: "TypeError: there are more values than parameters.",
  missing: "TypeError: minutes has no standard value, so every call must give one.",
} as const;
const BIND_GOALS = [["short", "Get a price with only one value in the call."], ["skip", "Change unlock to 0, and leave rate at its standard value."], ["last", "Let minutes stand last in a call that works."], ["double", "Give one parameter two values."], ["unread", "Write a call that Python cannot even read."]] as const;
export function ArgumentLabPy() {
  const [args, setArgs] = useState<Argument[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const r = bind(args);
  const change = (next: Argument[]) => {
    setArgs(next);
    const b = bind(next);
    const goal = b.ok ? [next.length === 1 && "short", b.values.unlock === 0 && b.values.rate === 15 && next.every((a) => a !== "rate=25") && "skip", next.length > 1 && next.at(-1) === "minutes=40" && "last"] : [b.why === "double" && "double", b.kind === "SyntaxError" && "unread"];
    setWon((w) => new Set([...w, ...goal.filter((x): x is string => !!x)]));
  };
  const from = (p: Parameter) => (args.some((a) => a.startsWith(`${p}=`)) ? "by its name" : args.filter((a) => !a.includes("=")).length > PARAMETERS.indexOf(p) ? "by its place" : "standard value");
  return (
    <section className="box turn lab" aria-label="Build a call">
      <div className="head"><span>Build a call</span>{count(won, BIND_GOALS)}</div>
      <div className="pad">
        <CodeView code={`def trip_price(minutes, rate=15, unlock=100):\n    return unlock + minutes * rate\n\n\nprint(trip_price(${args.join(", ")}))`} language="python" numbers={false} label="Your program" />
        <p style={{ marginTop: "1rem" }}>Add values to the call:</p>
        <div className="row" role="group" aria-label="Values for the call">{ARGUMENTS.map((a) => <button key={a} type="button" className="btn mono" disabled={args.length >= 4} onClick={() => change([...args, a])}>{a}</button>)}</div>
        <div className="row" style={{ marginTop: "0.7rem" }}><button type="button" className="btn quiet" disabled={!args.length} onClick={() => change(args.slice(0, -1))}>Take the last one away</button><button type="button" className="btn quiet" disabled={!args.length} onClick={() => change([])}>Empty the call</button></div>
        <div className="two-places three" style={{ marginTop: "1.1rem" }}>{PARAMETERS.map((p) => <div key={p}><span className="mono">{p}</span><Flap text={r.ok ? String(r.values[p]) : " "} /><small className="muted">{r.ok ? from(p) : "no value"}</small></div>)}</div>
        <p className="lab-says" aria-live="polite">{r.ok ? `It works: ${r.values.unlock} + ${r.values.minutes} * ${r.values.rate} is ${r.price}.` : BIND_SAY[r.why]}</p>
        <Goals items={BIND_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Names inside and outside: where does Python find a name? ---------- */
export interface Places { outside: boolean; parameter: boolean; before: boolean; after: boolean }
export const scopeProgram = (p: Places) => [
  ...(p.outside ? ["rate = 10", "", ""] : []), `def show(${p.parameter ? "rate" : ""}):`, ...(p.before ? ["    rate = 20"] : []), "    print(rate)", ...(p.after ? ["    rate = 30"] : []),
  "", "", `show(${p.parameter ? "40" : ""})`, "print(rate)",
].join("\n");
export interface Found { shown: number[]; own: boolean; error: null | "UnboundLocalError" | "NameError"; where: "function" | "program" }
/** What the program prints, and where it stops. `own` says whether rate belongs to the function. */
export function lookUp(p: Places): Found {
  const own = p.parameter || p.before || p.after;
  const inside = p.before ? 20 : p.parameter ? 40 : own ? null : p.outside ? 10 : null;
  if (inside === null) return { shown: [], own, error: own ? "UnboundLocalError" : "NameError", where: "function" };
  return p.outside ? { shown: [inside, 10], own, error: null, where: "program" } : { shown: [inside], own, error: "NameError", where: "program" };
}
const SWITCHES = [["outside", "rate = 10 in the main program"], ["parameter", "rate as a parameter"], ["before", "rate = 20 before the print"], ["after", "rate = 30 after the print"]] as const;
const SCOPE_GOALS = [["reads", "Let the function print 10, a value from outside."], ["shadow", "Print 20 in the function, and 10 after the call."], ["passed", "Print 40 in the function, and 10 after the call."], ["unbound", "Get an UnboundLocalError, although rate = 10 stands outside."]] as const;
export function NameFinderPy() {
  const [p, setP] = useState<Places>({ outside: false, parameter: false, before: false, after: false });
  const [won, setWon] = useState(new Set<string>());
  const f = lookUp(p);
  const change = (key: keyof Places) => {
    const n = { ...p, [key]: !p[key] }, x = lookUp(n), shown = x.shown.join();
    setP(n);
    const goal = shown === "10,10" ? "reads" : shown === "20,10" ? "shadow" : shown === "40,10" ? "passed" : x.error === "UnboundLocalError" && n.outside ? "unbound" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab wide" aria-label="Who is rate?">
      <div className="head"><span>Who is rate?</span>{count(won, SCOPE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Four places where <code>rate</code> can get a value. Switch each one on or off. Before every change, guess what will be printed.</p>
        <div className="row" role="group" aria-label="Lines of the program">{SWITCHES.map(([key, name]) => <button key={key} type="button" className="btn" aria-pressed={p[key]} onClick={() => change(key)}>{name}</button>)}</div>
        <div style={{ marginTop: "1.1rem" }}><CodeView code={scopeProgram(p)} language="python" label="Your program" /></div>
        <div className="two-places" style={{ marginTop: "1.1rem" }}><div><span>print in the function</span><Flap text={f.shown.length ? String(f.shown[0]) : "error"} /></div><div><span>print after the call</span><Flap text={f.shown.length > 1 ? String(f.shown[1]) : f.where === "program" ? "error" : "not reached"} /></div></div>
        <p className="lab-says" aria-live="polite">
          {f.where === "function" ? (f.own ? "UnboundLocalError. The line below the print gives rate a value, so rate is the function's own name in every line. At the print, it has no value yet. " + (p.outside ? "The 10 outside is not used." : "") : "NameError. The function has no rate of its own, and there is none outside either.")
            : `${f.own ? "The function has its own rate, so Python uses that one." : "The function has no rate of its own, so Python looks outside and finds 10."} ${f.error ? "After the call, that name is gone, and the main program has no rate: NameError." : f.own ? "The rate outside is another name. It is still 10." : "Reading it changed nothing."}`}
        </p>
        <Goals items={SCOPE_GOALS} won={won} />
      </div>
    </section>
  );
}
