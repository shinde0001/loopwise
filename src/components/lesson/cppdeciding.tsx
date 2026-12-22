"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ module "Decisions". The rules are exported, so they can be tested against real C++. */

const plus = (won: Set<string>, goals: readonly (string | false)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);

/* ---------- Comparisons: the same two inputs, read as numbers or as text ---------- */
export const SIGNS = ["==", "!=", "<", "<=", ">", ">="] as const;
export type Sign = (typeof SIGNS)[number];
/** Below 0: a comes first. 0: equal. Above 0: b comes first. Text is compared character by character, by its code. */
const place = (a: string, b: string, text: boolean) => (text ? (a < b ? -1 : a > b ? 1 : 0) : Number(a) - Number(b));
export function ask(a: string, sign: Sign, b: string, text: boolean): boolean {
  const p = place(a, b, text);
  return { "==": p === 0, "!=": p !== 0, "<": p < 0, "<=": p <= 0, ">": p > 0, ">=": p >= 0 }[sign];
}
const isInt = (s: string) => /^-?\d{1,6}$/.test(s);
/** Says which character decides. */
export function why(a: string, b: string): string {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  if (i === a.length && i === b.length) return "All characters are the same.";
  if (i === a.length || i === b.length) return `${i === a.length ? a || "The empty text" : b || "The empty text"} ends first, and everything before that is the same. The shorter text comes first.`;
  return `Character ${i + 1} decides: '${a[i]}' has the number ${a.charCodeAt(i)}, '${b[i]}' has the number ${b.charCodeAt(i)}. The rest is not looked at.`;
}
const ASK_GOALS = [["limit", "Take two equal numbers. Ask >= and also >."], ["digits", "Find two numbers for which < changes its answer when you switch to text."], ["capital", "As text: find a capital letter that comes before a small letter, although the alphabet says otherwise."], ["prefix", "As text: let a short text come before a longer one that begins in the same way."]] as const;

export function AskLabCpp() {
  const [s, setS] = useState({ a: "70", b: "60", text: false, sign: null as Sign | null });
  const [equal, setEqual] = useState(new Set<Sign>());
  const [won, setWon] = useState(new Set<string>());
  const good = s.text ? /^[ -~]*$/.test(s.a + s.b) : isInt(s.a) && isInt(s.b);
  const change = (part: Partial<typeof s>) => {
    if (part.a !== undefined || part.b !== undefined) setEqual(new Set());
    setS({ ...s, sign: null, ...part });
  };
  const press = (sign: Sign) => {
    const yes = ask(s.a, sign, s.b, s.text), low = [s.a, s.b].sort(), flat = (x: string) => x[0]?.toLowerCase() ?? "";
    const both = !s.text && Number(s.a) === Number(s.b) ? new Set(equal).add(sign) : equal;
    setEqual(both);
    setS({ ...s, sign });
    setWon((w) => plus(w, [
      both.has(">") && both.has(">=") && "limit",
      s.text && sign === "<" && isInt(s.a) && isInt(s.b) && ask(s.a, "<", s.b, false) !== yes && "digits",
      s.text && /^[A-Z]/.test(low[0]) && /^[a-z]/.test(low[1]) && flat(low[0]) > flat(low[1]) && "capital",
      s.text && low[0] !== "" && low[0] !== low[1] && low[1].startsWith(low[0]) && "prefix",
    ]));
  };
  const q = s.text ? '"' : "", type = s.text ? "std::string" : "int";
  const yes = s.sign && good ? ask(s.a, s.sign, s.b, s.text) : null;
  return (
    <section className="box turn lab decide cd" aria-label="Question desk">
      <div className="head"><span>Question desk</span>{count(won, ASK_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Type of both variables">{[false, true].map((t) => <button key={String(t)} type="button" className="btn" aria-pressed={s.text === t} onClick={() => change({ text: t })}>{t ? "As text" : "As whole numbers"}</button>)}</div>
        <div className="row cd-gap"><label>a <input type="text" className="mono" value={s.a} maxLength={8} autoComplete="off" autoCapitalize="none" spellCheck={false} onChange={(e) => change({ a: e.target.value })} /></label><label>b <input type="text" className="mono" value={s.b} maxLength={8} autoComplete="off" autoCapitalize="none" spellCheck={false} onChange={(e) => change({ b: e.target.value })} /></label></div>
        <pre className="codeview cd-gap"><code>{`${type} a = ${q}${s.a}${q};\n${type} b = ${q}${s.b}${q};\nstd::cout << std::boolalpha << (a ${s.sign ?? "?"} b);`}</code></pre>
        <div className="row signs" role="group" aria-label="Choose the sign between a and b">{SIGNS.map((x) => <button key={x} type="button" className="btn mono" disabled={!good} aria-pressed={s.sign === x} onClick={() => press(x)}>{x}</button>)}</div>
        <div className="kept"><span>The screen shows</span><Flap text={yes === null ? "?" : String(yes)} /></div>
        <p className="lab-says" aria-live="polite">{!good ? (s.text ? "Use only plain English letters, digits and signs here." : "Type whole numbers with at most six digits, or switch to text.") : yes === null ? "Guess the answer. Then choose a sign." : `The answer is ${yes}. ${s.text ? why(s.a, s.b) : "The two values are compared as numbers."}`}</p>
        <Goals items={ASK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- if and else: the order of the tests, and else if against separate ifs ---------- */
export const STAGES = [{ limit: 80, say: "Stop the cable car" }, { limit: 60, say: "Drive slowly" }, { limit: 40, say: "Watch the wind" }] as const;
export const CALM = "All normal";
export type State = "yes" | "no" | "not asked";
/** Runs three tests. The last else belongs to the whole chain, or, with separate ifs, only to the last if. */
export function board(wind: number, weakFirst: boolean, separate: boolean) {
  let done = false;
  const tests = (weakFirst ? [...STAGES].reverse() : [...STAGES]).map((t) => {
    const state: State = done && !separate ? "not asked" : wind >= t.limit ? "yes" : "no";
    if (state === "yes") done = true;
    return { ...t, state };
  });
  const calm = separate ? tests[2].state === "no" : !done;
  return { tests, calm, screen: [...tests.filter((t) => t.state === "yes").map((t) => t.say as string), ...(calm ? [CALM] : [])] };
}
export const boardCode = (weakFirst: boolean, separate: boolean) =>
  board(0, weakFirst, separate).tests.map((t, i) => `${i && !separate ? "else if" : "if"} (wind >= ${t.limit}) {\n    std::cout << "${t.say}\\n";\n}`).join("\n") + `\nelse {\n    std::cout << "${CALM}\\n";\n}`;
const WINDS = [25, 40, 59, 60, 75, 80, 95];
const BOARD_GOALS = [["edge", "Wind exactly on a limit: let the board show only: Drive slowly."], ["hidden", "A storm of 80 or more, and the board shows only: Watch the wind."], ["three", "Make the board show three messages at once."], ["clash", "Make the board say All normal and a warning at the same time."]] as const;

export function SwitchBoardLabCpp() {
  const [s, setS] = useState({ wind: 25, weakFirst: false, separate: false });
  const [won, setWon] = useState(new Set<string>());
  const r = board(s.wind, s.weakFirst, s.separate);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = board(n.wind, n.weakFirst, n.separate).screen;
    setS(n);
    setWon((w) => plus(w, [n.wind === 60 && x.join() === STAGES[1].say && "edge", n.wind >= 80 && x.join() === STAGES[2].say && "hidden", x.length === 3 && !x.includes(CALM) && "three", x.length > 1 && x.includes(CALM) && "clash"]));
  };
  return (
    <section className="box turn lab decide cd" aria-label="The wind board">
      <div className="head"><span>The wind board</span>{count(won, BOARD_GOALS)}</div>
      <div className="pad">
        <div className="row signs" role="group" aria-label="Wind in km/h">{WINDS.map((w) => <button key={w} type="button" className="btn mono" aria-pressed={s.wind === w} onClick={() => change({ wind: w })}>{w}</button>)}</div>
        <div className="row cd-gap"><button type="button" className="btn" onClick={() => change({ weakFirst: !s.weakFirst })}>Turn the order round</button><button type="button" className="btn" onClick={() => change({ separate: !s.separate })}>{s.separate ? "Join them with else if" : "Make them separate ifs"}</button></div>
        <ol className="branches" aria-label="The tests, from top to bottom">
          {r.tests.map((t, i) => <li key={t.limit} className={t.state.replace(" ", "-")}><code>{i && !s.separate ? "else if" : "if"} (wind &gt;= {t.limit})</code><span>{t.say}</span><b>{{ yes: "true", no: "false", "not asked": "not asked" }[t.state]}</b></li>)}
          <li className={r.calm ? "yes" : "not-asked"}><code>else</code><span>{CALM}</span><b>{r.calm ? "runs" : "skipped"}</b></li>
        </ol>
        <p className="cd-gap">wind is <b>{s.wind}</b>. The board shows:</p>
        <div aria-live="polite"><pre className="out" role="group" aria-label="Output">{r.screen.join("\n")}</pre></div>
        <p className="lab-says">{s.separate ? "Separate ifs: every test is asked. The else belongs only to the last if." : "One chain: after the first true, nothing below is asked."}</p>
        <Goals items={BOARD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- and, or, not: which side is asked at all? ---------- */
export type Join = "&&" | "||";
export interface Gate { wind: number; closed: boolean; join: Join; not: boolean }
export function gate({ wind, closed, join, not }: Gate) {
  const left = wind <= 60, asked = join === "&&" ? left : !left;
  const inner = asked ? closed : left;
  return { left, right: asked ? closed : null, inner, answer: not ? !inner : inner };
}
const GATE_WINDS = [20, 60, 61, 90];
export const gateCode = (g: Pick<Gate, "join" | "not">) => { const c = `wind <= 60 ${g.join} doorClosed`; return g.not ? `!(${c})` : c; };
const GATE_GOALS = [["drive", "With &&: let the car drive, with the strongest wind that is allowed."], ["and", "With &&: find a case where the door is not asked about."], ["or", "With ||: find a case where the door is not asked about."], ["danger", "Show why || is dangerous here: the car drives with an open door."], ["not", "With ! and &&: make the whole condition true."]] as const;

export function GateLabCpp() {
  const [s, setS] = useState<Gate>({ wind: 20, closed: false, join: "&&", not: false });
  const [won, setWon] = useState(new Set<string>());
  const r = gate(s);
  const change = (part: Partial<Gate>) => {
    const n = { ...s, ...part }, x = gate(n), and = n.join === "&&";
    setS(n);
    setWon((w) => plus(w, [and && !n.not && x.answer && n.wind === 60 && "drive", and && x.right === null && "and", !and && x.right === null && "or", !and && !n.not && x.answer && !n.closed && "danger", and && n.not && x.answer && "not"]));
  };
  const mark = (v: boolean | null) => (v === null ? "not asked" : String(v));
  return (
    <section className="box turn lab decide cd" aria-label="May the car drive?">
      <div className="head"><span>May the car drive?</span>{count(won, GATE_GOALS)}</div>
      <div className="pad">
        <div className="row signs" role="group" aria-label="Wind in km/h">{GATE_WINDS.map((w) => <button key={w} type="button" className="btn mono" aria-pressed={s.wind === w} onClick={() => change({ wind: w })}>{w}</button>)}</div>
        <div className="row cd-gap"><button type="button" className="btn" onClick={() => change({ closed: !s.closed })}>{s.closed ? "Open the door" : "Close the door"}</button><button type="button" className="btn" onClick={() => change({ join: s.join === "&&" ? "||" : "&&" })}>Change to <span className="mono">{s.join === "&&" ? "||" : "&&"}</span></button><button type="button" className="btn" onClick={() => change({ not: !s.not })}>{s.not ? "Remove the !" : "Put ! in front"}</button></div>
        <pre className="codeview cd-gap"><code>{`int wind = ${s.wind};\nbool doorClosed = ${s.closed};\nif (${gateCode(s)}) {\n    std::cout << "Drive\\n";\n}`}</code></pre>
        <ol className="branches" aria-label="The two questions, from left to right">
          <li className={r.left ? "yes" : ""}><code>wind &lt;= 60</code><span>asked first</span><b>{mark(r.left)}</b></li>
          <li className={r.right === null ? "not-asked" : r.right ? "yes" : ""}><code>doorClosed</code><span>{r.right === null ? "the answer is already certain" : "asked second"}</span><b>{mark(r.right)}</b></li>
        </ol>
        <p className="lab-says" aria-live="polite">{`${r.left} ${s.join} ${r.right === null ? "(not needed)" : r.right} gives ${r.inner}.${s.not ? ` The ! turns it into ${r.answer}.` : ""} The screen shows ${r.answer ? "Drive" : "nothing"}.`}</p>
        <Goals items={GATE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- switch: jump in, and run until a break ---------- */
export const STOPS = [{ label: "case 1:", say: "Valley" }, { label: "case 2:", say: "Middle station" }, { label: "case 3:", say: "Summit" }, { label: "default:", say: "Unknown station" }] as const;
/** The places that run for this number. breaks[i] says whether part i ends with break. */
export function jump(station: number, breaks: readonly boolean[]): number[] {
  const ran: number[] = [];
  for (let i = station >= 1 && station <= 3 ? station - 1 : 3; i < STOPS.length; i++) {
    ran.push(i);
    if (breaks[i]) break;
  }
  return ran;
}
const JUMP_GOALS = [["one", "Station 2: show exactly one name."], ["default", "Reach default with a number that has no case."], ["two", "Station 1: show Valley and Middle station, and nothing else."], ["all", "Station 1: make all four lines appear."]] as const;

export function JumpLabCpp() {
  const [breaks, setBreaks] = useState([true, true, true]);
  const [station, setStation] = useState<number | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const ran = station === null ? [] : jump(station, breaks);
  const look = (n: number | null, b: boolean[]) => {
    setStation(n); setBreaks(b);
    if (n === null) return;
    const len = jump(n, b).length;
    setWon((w) => plus(w, [n === 2 && len === 1 && "one", n > 3 && "default", n === 1 && len === 2 && "two", n === 1 && len === 4 && "all"]));
  };
  return (
    <section className="box turn lab decide cd" aria-label="Station board">
      <div className="head"><span>Station board</span>{count(won, JUMP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a station. Then press a <span className="mono">break;</span> to take it out, or to put it back.</p>
        <div className="row signs" role="group" aria-label="Value of station">{[1, 2, 3, 7].map((k) => <button key={k} type="button" className="btn mono digit" aria-pressed={station === k} onClick={() => look(k, breaks)}>{k}</button>)}</div>
        <div className="switch-code cd-gap"><code>switch (station) {"{"}</code>
          {STOPS.map((c, i) => <div key={c.label} className={ran.includes(i) ? "ran" : ""}><code>{c.label}</code><code>std::cout &lt;&lt; &quot;{c.say}\n&quot;;</code>{i < 3 && <button type="button" className={`btn mono${breaks[i] ? "" : " gone"}`} aria-pressed={breaks[i]} aria-label={`break after ${c.say}`} onClick={() => look(station, breaks.map((b, j) => (j === i ? !b : b)))}>break;</button>}</div>)}
          <code>{"}"}</code></div>
        <div aria-live="polite"><pre className="out" role="group" aria-label="Output">{station === null ? <span className="none">Choose a station. Guess first what appears.</span> : ran.map((i) => STOPS[i].say).join("\n")}</pre></div>
        <Goals items={JUMP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Checking input: what is waiting, and is std::cin still working? ---------- */
export interface Stream { n: number; ok: boolean; waiting: string }
export type Order = "read" | "clear" | "ignore";
const MAX = 2147483647, MIN = -2147483648;
/** One order for std::cin, as g++ carries it out for an int n. */
export function carry({ n, ok, waiting }: Stream, order: Order): Stream {
  if (order === "clear") return { n, ok: true, waiting };
  if (!ok) return { n, ok, waiting };
  if (order === "ignore") { const end = waiting.indexOf("\n"); return { n, ok, waiting: end < 0 ? "" : waiting.slice(end + 1) }; }
  const text = waiting.replace(/^\s+/, "");
  if (!text) return { n, ok: false, waiting: "" };
  const taken = text.match(/^[+-]?\d*/)![0], rest = text.slice(taken.length);
  if (!/\d/.test(taken)) return { n: 0, ok: false, waiting: rest };
  const value = Number(taken);
  return { n: Math.min(MAX, Math.max(MIN, value)), ok: value <= MAX && value >= MIN, waiting: rest };
}
export const ORDERS: Record<Order, string> = { read: "std::cin >> n;", clear: "std::cin.clear();", ignore: "std::cin.ignore(1000, '\\n');" };
const STREAM_GOALS = [["read", "Type a number and read it."], ["half", "Let the reading work, although letters are left behind."], ["stuck", "After a failed reading, read again. Nothing moves."], ["useless", "Use ignore while std::cin is still refusing to work."], ["repair", "Repair std::cin after a word, and read the 45 of the next line."]] as const;

export function StreamLabCpp() {
  const [line, setLine] = useState("strong");
  const fresh = (l: string): Stream => ({ n: -1, ok: true, waiting: `${l}\n45\n` });
  const [s, setS] = useState<Stream>(fresh("strong"));
  const [failed, setFailed] = useState(false);
  const [say, setSay] = useState("The operator has typed two lines. Nothing has been read yet.");
  const [won, setWon] = useState(new Set<string>());
  const restart = (l: string) => { setLine(l); setS(fresh(l)); setFailed(false); setSay("The operator has typed two lines. Nothing has been read yet."); };
  const press = (o: Order) => {
    const r = carry(s, o);
    setS(r);
    if (o === "read" && s.ok && !r.ok) setFailed(true);
    setWon((w) => plus(w, [o === "read" && s.ok && r.ok && "read", o === "read" && r.ok && /^[^\n]*[A-Za-z]/.test(r.waiting) && "half", o === "read" && !s.ok && "stuck", o === "ignore" && !s.ok && "useless", o === "read" && failed && r.ok && r.n === 45 && "repair"]));
    setSay(o === "clear" ? (s.ok ? "There was no error to clear. Nothing changed." : "std::cin works again. But look: the waiting text has not moved.")
      : !s.ok ? "std::cin is in the failed state. It ignores this order. Nothing changed."
      : o === "ignore" ? "Everything up to and including the next Enter is thrown away."
      : r.ok ? `n is now ${r.n}. Reading stopped at the first character that does not belong to a whole number.`
      : !s.waiting.trim() ? "There is nothing left to read. The reading failed, and n keeps its value."
      : r.n === 0 ? "There is no number at this place. The reading failed, and n became 0." : `The number does not fit into an int. The reading failed, and n became ${r.n}.`);
  };
  return (
    <section className="box turn lab decide cd" aria-label="Inside std::cin">
      <div className="head"><span>Inside std::cin</span>{count(won, STREAM_GOALS)}</div>
      <div className="pad">
        <div className="row"><label>First line <input type="text" className="mono" value={line} maxLength={12} autoComplete="off" autoCapitalize="none" spellCheck={false} onChange={(e) => restart(e.target.value.replace(/[^ -~]/g, ""))} /></label><button type="button" className="btn" onClick={() => restart(line)}>Start again</button></div>
        <p className="cd-gap">Waiting to be read (<span className="mono">⏎</span> is the Enter key):</p>
        <pre className="out cd-wait" role="group" aria-label="Waiting text">{s.waiting.replaceAll("\n", "⏎") || <span className="none">nothing</span>}</pre>
        <div className="two-places cd-gap"><div><span className="mono">n</span><Flap text={String(s.n)} /></div><div><span className="mono">std::cin</span><Flap text={s.ok ? "works" : "failed"} /></div></div>
        <div className="row cd-gap" role="group" aria-label="Orders">{(Object.keys(ORDERS) as Order[]).map((o) => <button key={o} type="button" className="btn mono" onClick={() => press(o)}>{ORDERS[o]}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={STREAM_GOALS} won={won} />
      </div>
    </section>
  );
}
