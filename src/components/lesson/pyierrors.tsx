"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Intermediate module "When things go wrong". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false | undefined)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);

/** A program with a mark at each line: ran, stopped here, or left out. */
type Mark = "ran" | "error" | "skip" | "";
const SAY: Record<Mark, string> = { ran: "ran", error: "error", skip: "left out", "": "" };
function Marked({ code, marks }: { code: readonly string[]; marks: readonly Mark[] }) {
  return <pre className="codeview pe-code"><code>{code.map((l, i) => <span key={i} className={`ln ${marks[i] ? `pe-${marks[i]}` : ""}`}><span className="pe-mark">{SAY[marks[i]]}</span>{l}{"\n"}</span>)}</code></pre>;
}
const Screen = ({ lines, stopped }: { lines: readonly string[]; stopped?: string }) => <pre className="out" aria-label="Screen">{lines.join("\n")}{stopped ? `${lines.length ? "\n" : ""}${stopped}` : ""}{!lines.length && !stopped ? " " : ""}</pre>;

/* ---------- try and except: which except takes it? ---------- */
export const TRY_LINES = ["Mira;42", "Mira", "Mira;4x", "Mira;0"] as const;
export const TYPES = ["ValueError", "IndexError", "LookupError", "ZeroDivisionError", "Exception"] as const;
export type ErrorType = (typeof TYPES)[number];
/** The family of each type, from itself upwards. Only the types of the lab are named. */
const FAMILY: Record<ErrorType, readonly ErrorType[]> = { ValueError: ["ValueError", "Exception"], IndexError: ["IndexError", "LookupError", "Exception"], LookupError: ["LookupError", "Exception"], ZeroDivisionError: ["ZeroDivisionError", "Exception"], Exception: ["Exception"] };
export const fits = (error: ErrorType, written: ErrorType) => FAMILY[error].includes(written);
export const tryCode = (a: ErrorType, b: ErrorType) => ["try:", '    minutes = int(line.split(";")[1])', '    print(300 // minutes, "cents per minute")', `except ${a}:`, '    print("Plan A")', `except ${b}:`, '    print("Plan B")', 'print("Next customer")'];
export function catchRun(line: string, a: ErrorType, b: ErrorType) {
  const second = line.split(";")[1];
  const error: ErrorType | null = second === undefined ? "IndexError" : !/^\d+$/.test(second) ? "ValueError" : Number(second) === 0 ? "ZeroDivisionError" : null;
  const at = error === "ZeroDivisionError" ? 2 : 1;
  if (!error) return { error, plan: "" as const, out: [`${Math.floor(300 / Number(second))} cents per minute`, "Next customer"], marks: ["ran", "ran", "ran", "skip", "skip", "skip", "skip", "ran"] as Mark[] };
  const plan = fits(error, a) ? "A" as const : fits(error, b) ? "B" as const : null;
  const marks: Mark[] = ["ran", at === 1 ? "error" : "ran", at === 2 ? "error" : "skip", "ran", plan === "A" ? "ran" : "skip", plan === "A" ? "skip" : "ran", plan === "B" ? "ran" : "skip", plan ? "ran" : "skip"];
  return { error, plan, out: plan ? [`Plan ${plan}`, "Next customer"] : [], marks };
}
const CATCH_GOALS = [["calm", "Run it without any error. Which lines are left out?"], ["b", "Reach Plan B."], ["parent", "Catch an IndexError, but do not write that name anywhere."], ["stop", "Let the program stop, although there are two excepts."], ["useless", "Write two excepts so that Plan B can never run, whatever the data is. Then run it."]] as const;
export function catchGoals(line: string, a: ErrorType, b: ErrorType) {
  const r = catchRun(line, a, b);
  return [r.plan === "" && "calm", r.plan === "B" && "b", r.error === "IndexError" && !!r.plan && a !== "IndexError" && b !== "IndexError" && "parent", r.plan === null && "stop", fits(b, a) && "useless"].filter((x): x is string => !!x);
}

export function CatchLabPy() {
  const [line, setLine] = useState<string>(TRY_LINES[0]);
  const [a, setA] = useState<ErrorType>("ValueError");
  const [b, setB] = useState<ErrorType>("IndexError");
  const [ran, setRan] = useState<ReturnType<typeof catchRun> | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const run = () => { setRan(catchRun(line, a, b)); setWon((w) => plus(w, catchGoals(line, a, b))); };
  const pick = (label: string, value: ErrorType, set: (t: ErrorType) => void) => <label className="pe-pick"><span>{label}</span><select value={value} onChange={(e) => { set(e.target.value as ErrorType); setRan(null); }}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>;
  return (
    <section className="box turn lab" aria-label="Which except takes it?">
      <div className="head"><span>Which except takes it?</span>{count(won, CATCH_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="The value of line"><span className="mono">line =</span>{TRY_LINES.map((x) => <button key={x} type="button" className="btn mono" aria-pressed={x === line} onClick={() => { setLine(x); setRan(null); }}>{`"${x}"`}</button>)}</div>
        <div className="pe-picks">{pick("First except", a, setA)}{pick("Second except", b, setB)}</div>
        <Marked code={tryCode(a, b)} marks={ran?.marks ?? []} />
        <div className="row pe-gap"><button type="button" className="btn main" onClick={run}>Run it</button></div>
        <div aria-live="polite">
          {ran && <Screen lines={ran.out} stopped={ran.plan === null ? `${ran.error}: the program stops here` : undefined} />}
          <p className="lab-says">{!ran ? "Before you run it: which error will there be, and which except fits first?"
            : ran.plan === "" ? "No error. Python passes both excepts and goes on below them."
            : ran.plan === null ? `The line raises ${ran.error}. Python asks both excepts, and neither fits. So the error leaves the try, and the program stops.`
            : ran.plan === "A" ? `The line raises ${ran.error}. The first except fits${ran.error === a ? "" : `, because ${ran.error} belongs to the family of ${a}`}. The second one is not even asked.`
            : `The line raises ${ran.error}. The first except does not fit, the second one does${ran.error === b ? "" : `, because ${ran.error} belongs to the family of ${b}`}.`}</p>
        </div>
        <Goals items={CATCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- else and finally: which words appear? ---------- */
export const WAY_CODE = `def close_day(text):
    try:
        minutes = int(text)
        if minutes == 0:
            return
        print("end of try")
    except ValueError:
        print("except")
    else:
        print("else")
    finally:
        print("finally")
    print("after")`;
export const WORDS = ["end of try", "except", "else", "finally", "after"] as const;
export type Word = (typeof WORDS)[number];
export const WAYS: readonly { call: string; words: readonly Word[]; say: string; hint: string }[] = [
  { call: 'close_day("42")', words: ["end of try", "else", "finally", "after"], say: "The try reached its end, so else ran. Then came finally, and then the rest of the function.", hint: "int(\"42\") works. Which block is only for errors, and which one only for a try that reached its end?" },
  { call: 'close_day("4x")', words: ["except", "finally", "after"], say: "The error ended the try early, so else was left out. The except dealt with the error, so the function went on after finally.", hint: "The error happens in the first line of the try. What is left of the try? And is the error still there after the except?" },
  { call: 'close_day("0")', words: ["finally"], say: "return leaves the function. But on the way out, Python still runs finally. else is left out, because the try did not reach its end.", hint: "There is no error here. But return wants to leave the function at once. Which block insists on being run first?" },
  { call: "close_day(None)", words: ["finally"], say: "int(None) raises a TypeError, and no except fits. Python runs finally, and after that the error goes on and stops the program.", hint: "int(None) raises a TypeError. Does the except fit? What must still happen before the error leaves the function?" },
];
export const sameWords = (a: ReadonlySet<string>, b: readonly string[]) => a.size === b.length && b.every((x) => a.has(x));

export function WayOutPy() {
  const [n, setN] = useState(0);
  const [on, setOn] = useState(new Set<string>());
  const [checked, setChecked] = useState(false);
  const [solved, setSolved] = useState(new Set<number>());
  const w = WAYS[n], right = sameWords(on, w.words);
  const choose = (i: number) => { setN(i); setOn(new Set()); setChecked(false); };
  const toggle = (x: string) => { setChecked(false); setOn((s) => { const t = new Set(s); if (!t.delete(x)) t.add(x); return t; }); };
  const check = () => { setChecked(true); if (right) setSolved((s) => new Set(s).add(n)); };
  return (
    <section className="box turn" aria-label="Every way out">
      <div className="head"><span>Every way out</span><small className="muted">{solved.size} of {WAYS.length} calls done</small></div>
      <div className="pad">
        <p className="lead-in">One function, four calls. For each call, choose all the words that appear on the screen.</p>
        <div className="tabs" role="group" aria-label="Choose a call">{WAYS.map((x, i) => <button key={x.call} type="button" aria-pressed={i === n} onClick={() => choose(i)}>{x.call.slice(9)}{solved.has(i) && <span className="sr"> (done)</span>}</button>)}</div>
        <pre className="codeview"><code>{`${WAY_CODE}\n\n${w.call}`}</code></pre>
        <div className="row pe-gap" role="group" aria-label="Words on the screen">{WORDS.map((x) => <button key={x} type="button" className="btn mono" aria-pressed={on.has(x)} onClick={() => toggle(x)}>{x}</button>)}</div>
        <div className="row pe-gap"><button type="button" className="btn main" onClick={check}>Check</button></div>
        <div aria-live="polite">{checked && <div className={`result${right ? " good" : ""}`}><b>{right ? "Right." : "Not yet."}</b><p>{right ? w.say : w.hint}</p></div>}</div>
      </div>
    </section>
  );
}

/* ---------- raise: four ways to say "I cannot do this" ---------- */
export const SIGNALS = ["return 0", "return -1", "return None", "raise"] as const;
export type Signal = (typeof SIGNALS)[number];
export const DAYS = [["42", "4x", "8"], ["42", "0", "8"]] as const;
/** The whole program for one setting. The lab shows it, and the test runs it. */
export function signalCode(day: readonly string[], signal: Signal, careful: boolean) {
  const bad = signal === "raise" ? 'raise ValueError(f"no number: {text}")' : signal;
  const call = !careful ? ["    total = total + read_minutes(text)"]
    : signal === "raise" ? ["    try:", "        minutes = read_minutes(text)", "    except ValueError as error:", '        print("Skipped,", error)', "        continue", "    total = total + minutes"]
    : ["    minutes = read_minutes(text)", `    if minutes ${signal === "return None" ? "is None" : `== ${signal.slice(7)}`}:`, '        print("Skipped:", text)', "        continue", "    total = total + minutes"];
  return ["def read_minutes(text):", "    if not text.isdecimal():", `        ${bad}`, "    return int(text)", "", "", "total = 0", `for text in [${day.map((x) => `"${x}"`).join(", ")}]:`, ...call, 'print("Total:", total)'].join("\n");
}
export function signalRun(day: readonly string[], signal: Signal, careful: boolean) {
  const out: string[] = [];
  let total = 0;
  for (const text of day) {
    const bad = !/^\d+$/.test(text);
    if (bad && signal === "raise") {
      if (!careful) return { out, stopped: `ValueError: no number: ${text}` };
      out.push(`Skipped, no number: ${text}`);
      continue;
    }
    const value = !bad ? Number(text) : signal === "return 0" ? 0 : signal === "return -1" ? -1 : null;
    if (careful && value === (signal === "return 0" ? 0 : signal === "return -1" ? -1 : signal === "return None" ? null : undefined)) { out.push(`Skipped: ${text}`); continue; }
    if (value === null) return { out, stopped: "TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'" };
    total += value;
  }
  return { out: [...out, `Total: ${total}`], stopped: "" };
}
const SIGNAL_GOALS = [["wrong", "Get a wrong total, without a single word of warning."], ["far", "Let the program stop with a message that does not name the bad text."], ["near", "Let it stop with a message that names the bad text."], ["blamed", "Let a good text be skipped, as if it were bad."], ["calm", "Use raise, skip only the bad text, and get the right total."]] as const;
export function signalGoals(day: readonly string[], signal: Signal, careful: boolean) {
  const r = signalRun(day, signal, careful), all = r.out.join("\n"), bad = day.includes("4x");
  return [!r.stopped && !all.includes("Skipped") && !all.includes("50") && "wrong", r.stopped.startsWith("TypeError") && "far", r.stopped.startsWith("ValueError") && "near", !bad && all.includes("Skipped") && "blamed", bad && signal === "raise" && careful && "calm"].filter((x): x is string => !!x);
}

export function SignalLabPy() {
  const [d, setD] = useState(0);
  const [signal, setSignal] = useState<Signal>("return 0");
  const [careful, setCareful] = useState(false);
  const [shown, setShown] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const r = signalRun(DAYS[d], signal, careful), got = signalGoals(DAYS[d], signal, careful);
  const run = () => { setShown(true); setWon((w) => plus(w, got)); };
  const say = got.includes("wrong") ? "42 and 8 are 50. The total is wrong, the program looks healthy, and nobody will search for a mistake."
    : got.includes("far") ? "It stopped, but in the line that adds. The message talks about None and says nothing about the text that caused it."
    : got.includes("near") ? "It stopped too, but the message says what is wrong and names the text. You could repair the data at once."
    : got.includes("blamed") ? "0 is a real number here: somebody took a bike and brought it back at once. But the caller cannot tell this 0 from the sign for a bad text."
    : got.includes("calm") ? "The error cannot be confused with a number, and the caller decided what to do about it."
    : !(DAYS[d] as readonly string[]).includes("4x") ? "All three texts are fine, so the way of reporting did not matter."
    : careful ? `It works, as long as every caller remembers to ask for ${signal.slice(7)}. If one forgets, nothing reminds them.`
    : "The total happens to be right. But nobody learned that one text could not be used.";
  return (
    <section className="box turn lab" aria-label="How to say no">
      <div className="head"><span>How to say no</span>{count(won, SIGNAL_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">What should a function do with a text that it cannot read? Try four answers, with a caller who thinks of it and one who forgets.</p>
        <div className="row" role="group" aria-label="For a bad text, the function uses"><span>Bad text:</span>{SIGNALS.map((s) => <button key={s} type="button" className="btn mono" aria-pressed={s === signal} onClick={() => { setSignal(s); setShown(false); }}>{s}</button>)}</div>
        <div className="row pe-gap" role="group" aria-label="The caller"><span>The caller:</span><button type="button" className="btn" aria-pressed={!careful} onClick={() => { setCareful(false); setShown(false); }}>simply adds</button><button type="button" className="btn" aria-pressed={careful} onClick={() => { setCareful(true); setShown(false); }}>thinks of it</button></div>
        <div className="row pe-gap" role="group" aria-label="The texts"><span>The texts:</span>{DAYS.map((x, i) => <button key={i} type="button" className="btn mono" aria-pressed={i === d} onClick={() => { setD(i); setShown(false); }}>{x.join(", ")}</button>)}</div>
        <pre className="codeview pe-gap"><code>{signalCode(DAYS[d], signal, careful)}</code></pre>
        <div className="row pe-gap"><button type="button" className="btn main" onClick={run}>Run it</button></div>
        <div aria-live="polite">{shown && <Screen lines={r.out} stopped={r.stopped} />}<p className="lab-says">{shown ? say : "What will the screen show?"}</p></div>
        <Goals items={SIGNAL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Where to catch: one try, four places ---------- */
export const PLACES = [["inner", "in read_trip"], ["loop", "around each line"], ["outer", "around the whole day"], ["none", "nowhere"]] as const;
export type Place = (typeof PLACES)[number][0];
export type Catch = "ValueError" | "Exception";
/** The program of the lab. With bug, a name is misspelled, so every line fails for a reason that has nothing to do with the data. */
export function placeCode(place: Place, kind: Catch, bug: boolean) {
  const name = bug ? "minuts" : "minutes";
  const read = place === "inner" ? ["    try:", `        return int(${name})`, `    except ${kind}:`, '        print("Skipped something")', "        return 0"] : [`    return int(${name})`];
  const add = place === "loop" ? ["        try:", "            total = total + read_trip(line)", `        except ${kind}:`, '            print("Skipped:", line)'] : ["        total = total + read_trip(line)"];
  const main = place === "outer" ? ["try:", '    print("Total:", day_total(lines))', `except ${kind}:`, '    print("No total today")'] : ['print("Total:", day_total(lines))'];
  return ["def read_trip(line):", '    name, minutes = line.split(";")', ...read, "", "", "def day_total(lines):", "    total = 0", "    for line in lines:", ...add, "    return total", "", "", 'lines = ["Mira;42", "Jo;4x", "Ana;8"]', ...main, 'print("Good night")'].join("\n");
}
export function placeRun(place: Place, kind: Catch, bug: boolean) {
  const out: string[] = [];
  const error = bug ? "NameError" : "ValueError";
  const caught = place !== "none" && (kind === "Exception" || !bug);
  let total = 0;
  for (const [line, minutes] of [["Mira;42", 42], ["Jo;4x", null], ["Ana;8", 8]] as const) {
    if (!bug && minutes !== null) { total += minutes; continue; }
    if (!caught) return { out, stopped: error };
    if (place === "outer") return { out: ["No total today", "Good night"], stopped: "" };
    out.push(place === "inner" ? "Skipped something" : `Skipped: ${line}`);
  }
  return { out: [...out, `Total: ${total}`, "Good night"], stopped: "" };
}
const PLACE_GOALS = [["named", "Bad data: lose one line, keep the rest, and say which line it was."], ["whole", "Bad data: lose the whole total because of one line, but reach Good night."], ["hidden", "A bug: let the program finish with Total: 0, as if the data were bad."], ["through", "A bug: let it stop the program, although there is a try around it."]] as const;
export function placeGoals(place: Place, kind: Catch, bug: boolean) {
  const r = placeRun(place, kind, bug);
  return [!bug && place === "loop" && "named", !bug && place === "outer" && "whole", bug && r.out.includes("Total: 0") && "hidden", bug && place !== "none" && !!r.stopped && "through"].filter((x): x is string => !!x);
}

export function PlaceLabPy() {
  const [place, setPlace] = useState<Place>("none");
  const [kind, setKind] = useState<Catch>("ValueError");
  const [bug, setBug] = useState(false);
  const [shown, setShown] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const r = placeRun(place, kind, bug);
  const run = () => { setShown(true); setWon((w) => plus(w, placeGoals(place, kind, bug))); };
  const say = r.stopped ? (bug ? `${place === "none" ? "Nothing catches the NameError" : "except ValueError does not fit a NameError"}, so the program stops. That is good news: the report leads you to the misspelled name.` : "One bad line stops the whole evening. Nobody caught the ValueError.")
    : bug ? "The word minuts is a typing mistake in the program. The data has only one bad line. But the screen blames the data, and the bug stays."
    : place === "loop" ? "Here the program knows the line, and it can go on with the next one. So this place can do something useful."
    : place === "inner" ? "read_trip had to return something, so it made up a 0. And it cannot decide for its callers if skipping is right."
    : "The try is so far outside that the loop is over. The 42 that was already added is lost too.";
  return (
    <section className="box turn lab" aria-label="One try, four places">
      <div className="head"><span>One try, four places</span>{count(won, PLACE_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="What is wrong"><span>What is wrong:</span><button type="button" className="btn" aria-pressed={!bug} onClick={() => { setBug(false); setShown(false); }}>one bad line of data</button><button type="button" className="btn" aria-pressed={bug} onClick={() => { setBug(true); setShown(false); }}>a bug in the program</button></div>
        <div className="row pe-gap" role="group" aria-label="Where the try stands"><span>The try stands:</span>{PLACES.map(([id, say]) => <button key={id} type="button" className="btn" aria-pressed={place === id} onClick={() => { setPlace(id); setShown(false); }}>{say}</button>)}</div>
        <div className="row pe-gap" role="group" aria-label="It catches"><span>It catches:</span>{(["ValueError", "Exception"] as const).map((k) => <button key={k} type="button" className="btn mono" aria-pressed={kind === k} disabled={place === "none"} onClick={() => { setKind(k); setShown(false); }}>{k}</button>)}</div>
        <pre className="codeview pe-gap"><code>{placeCode(place, kind, bug)}</code></pre>
        <div className="row pe-gap"><button type="button" className="btn main" onClick={run}>Run it</button></div>
        <div aria-live="polite">{shown && <Screen lines={r.out} stopped={r.stopped && `${r.stopped}: the program stops here`} />}<p className="lab-says">{shown ? say : "How far will the program get?"}</p></div>
        <Goals items={PLACE_GOALS} won={won} />
      </div>
    </section>
  );
}
