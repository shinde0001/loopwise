"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Decisions". The rules are exported, so they can be tested. */

const whole = (text: string) => (/^-?\d{1,6}$/.test(text) ? Number(text) : null);
const reach = (set: (f: (w: Set<string>) => Set<string>) => void, goals: string[]) => { if (goals.length) set((w) => new Set([...w, ...goals])); };

/* ---------- Comparisons: a question gives 1 or 0, and one = is not a question ---------- */
export const SIGNS = ["==", "!=", "<", "<=", ">", ">=", "="] as const;
export type Sign = (typeof SIGNS)[number];
export function compare(left: number, sign: Sign, right: number): { answer: number; left: number } {
  if (sign === "=") return { answer: right, left: right };
  const yes = { "==": left === right, "!=": left !== right, "<": left < right, "<=": left <= right, ">": left > right, ">=": left >= right }[sign];
  return { answer: yes ? 1 : 0, left };
}
const COMPARE_GOALS = [["equal", "Make == answer 1."], ["edge", "Find two numbers for which <= says 1, but < says 0. Ask both."], ["differ", "Make != answer 0."], ["lost", "Use one = by mistake, and lose the amount."]] as const;

export function CompareLab() {
  const [amount, setAmount] = useState("50");
  const [balance, setBalance] = useState("240");
  const [asked, setAsked] = useState<{ sign: Sign; answer: number; say: string } | null>(null);
  const [edge, setEdge] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const a = whole(amount), b = whole(balance);
  const ready = a !== null && b !== null;
  const type = (set: (t: string) => void, t: string) => { set(t.trim()); setAsked(null); setEdge(new Set()); };
  const ask = (sign: Sign) => {
    if (a === null || b === null) return;
    const r = compare(a, sign, b);
    const both = new Set(a === b ? [...edge, sign] : []);
    setEdge(both);
    setAsked({ sign, answer: r.answer, say: sign === "=" ? `This was not a question. ${b} was stored in amount${a === b ? "" : `, and the ${a} is gone`}. The result is the stored value.` : `Is ${a} ${{ "==": "equal to", "!=": "different from", "<": "less than", "<=": "less than or equal to", ">": "greater than", ">=": "greater than or equal to" }[sign]} ${b}? ${r.answer ? "Yes, so the answer is 1." : "No, so the answer is 0."}` });
    setAmount(String(r.left));
    reach(setWon, [sign === "==" && r.answer === 1 && "equal", both.has("<") && both.has("<=") && "edge", sign === "!=" && r.answer === 0 && "differ", sign === "=" && a !== b && "lost"].filter((x): x is string => !!x));
  };
  return (
    <section className="box turn lab decide" aria-label="Question lab">
      <div className="head"><span>Question lab</span>{count(won, COMPARE_GOALS)}</div>
      <div className="pad">
        <div className="row"><label>amount <input type="text" inputMode="numeric" className="mono" value={amount} maxLength={7} autoComplete="off" onChange={(e) => type(setAmount, e.target.value)} /></label><label>balance <input type="text" inputMode="numeric" className="mono" value={balance} maxLength={7} autoComplete="off" onChange={(e) => type(setBalance, e.target.value)} /></label></div>
        <div className="row signs" role="group" aria-label="Choose the sign between amount and balance">{SIGNS.map((s) => <button key={s} type="button" className="btn mono" disabled={!ready} aria-pressed={asked?.sign === s} onClick={() => ask(s)}>{s}</button>)}</div>
        <div className="kept"><span className="mono">int answer = amount {asked?.sign ?? "?"} balance;</span><Flap text={asked ? String(asked.answer) : "?"} /></div>
        <p className="lab-says" aria-live="polite">{!ready ? "Type whole numbers with at most six digits." : asked?.say ?? "Choose a sign. Guess the answer before you press it."}</p>
        <Goals items={COMPARE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- if and else: which block runs, and which questions are never asked ---------- */
const DAY_LIMIT = 500;
export interface Branch { test: string; say: string; state: "yes" | "no" | "not asked" }
/** Asks the questions from top to bottom. After the first yes, nobody asks any more. */
export function desk(balance: number, amount: number, limitFirst: boolean): { branches: Branch[]; say: string } {
  const poor = { test: "amount > balance", yes: amount > balance, say: "Not enough money." };
  const much = { test: `amount > ${DAY_LIMIT}`, yes: amount > DAY_LIMIT, say: "Too much for one day." };
  const list = [{ test: "amount <= 0", yes: amount <= 0, say: "Please choose an amount." }, ...(limitFirst ? [much, poor] : [poor, much])];
  const hit = list.findIndex((x) => x.yes);
  const branches: Branch[] = list.map((x, i) => ({ test: x.test, say: x.say, state: hit === i ? "yes" : hit >= 0 && i > hit ? "not asked" : "no" }));
  return { branches, say: hit >= 0 ? list[hit].say : "Please take your notes." };
}
const DESK_GOALS = [["pay", "Make the machine pay."], ["edge", "Take out everything: the amount is exactly the balance."], ["poor", "Get the message: Not enough money."], ["much", "Get the message: Too much for one day."], ["order", "Find a customer who gets another message when you swap the two questions."]] as const;

export function WithdrawalDesk() {
  const [balance, setBalance] = useState("240");
  const [amount, setAmount] = useState("");
  const [limitFirst, setLimitFirst] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const b = whole(balance), a = whole(amount);
  const ready = a !== null && b !== null;
  const r = ready ? desk(b, a, limitFirst) : null;
  const look = (bt: string, at: string, first: boolean, swapped = false) => {
    setBalance(bt); setAmount(at); setLimitFirst(first);
    const nb = whole(bt), na = whole(at);
    if (nb === null || na === null) return;
    const say = desk(nb, na, first).say;
    const pays = say === "Please take your notes.";
    reach(setWon, [pays && "pay", pays && na === nb && "edge", say === "Not enough money." && "poor", say === "Too much for one day." && "much", swapped && say !== desk(nb, na, !first).say && "order"].filter((x): x is string => !!x));
  };
  return (
    <section className="box turn lab decide" aria-label="The withdrawal desk">
      <div className="head"><span>The withdrawal desk</span>{count(won, DESK_GOALS)}</div>
      <div className="pad">
        <div className="row"><label>balance <input type="text" inputMode="numeric" className="mono" value={balance} maxLength={7} autoComplete="off" onChange={(e) => look(e.target.value.trim(), amount, limitFirst)} /></label><label>amount <input type="text" inputMode="numeric" className="mono" value={amount} maxLength={7} autoComplete="off" onChange={(e) => look(balance, e.target.value.trim(), limitFirst)} /></label><button type="button" className="btn" disabled={!ready} onClick={() => look(balance, amount, !limitFirst, true)}>Swap the last two questions</button></div>
        <ol className="branches" aria-label="The questions, from top to bottom">
          {(r ?? desk(1, 1, limitFirst)).branches.map((x, i) => <li key={x.test} className={r ? x.state.replace(" ", "-") : ""}><code>{i ? "else if" : "if"} ({x.test})</code><span>{x.say}</span><b>{r ? { yes: "1", no: "0", "not asked": "not asked" }[x.state] : "?"}</b></li>)}
          <li className={r ? (r.branches.some((x) => x.state === "yes") ? "not-asked" : "yes") : ""}><code>else</code><span>Please take your notes.</span><b>{r ? (r.branches.some((x) => x.state === "yes") ? "skipped" : "runs") : "?"}</b></li>
        </ol>
        <p className="lab-says" aria-live="polite">{r ? <>The screen shows: <b>{r.say}</b></> : "Type an amount, as a whole number. Guess first which line will light up."}</p>
        <Goals items={DESK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- and, or: the student fills the table ---------- */
export type Join = "&&" | "||";
export const PAIRS = [[0, 0], [0, 1], [1, 0], [1, 1]] as const;
export const join = (l: number, sign: Join, r: number) => ((sign === "&&" ? l && r : l || r) ? 1 : 0);
/** The numbers of the rows that are still wrong or empty. */
export const wrongRows = (sign: Join, filled: (number | null)[]) => PAIRS.flatMap(([l, r], i) => (filled[i] === join(l, sign, r) ? [] : [i + 1]));
const EMPTY = [null, null, null, null] as (number | null)[];

export function TruthTable() {
  const [sign, setSign] = useState<Join>("&&");
  const [all, setAll] = useState<Record<Join, (number | null)[]>>({ "&&": EMPTY, "||": EMPTY });
  const [wrong, setWrong] = useState<number[] | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const filled = all[sign];
  const flip = (i: number) => { setWrong(null); setAll({ ...all, [sign]: filled.map((v, k) => (k === i ? (v === 1 ? 0 : v === 0 ? 1 : 0) : v)) }); };
  const check = () => { const w = wrongRows(sign, filled); setWrong(w); if (!w.length) setWon((x) => new Set(x).add(sign)); };
  const goals = [["&&", "Fill the table for && without a mistake."], ["||", "Fill the table for || without a mistake."]] as const;
  return (
    <section className="box turn lab decide" aria-label="Fill the table">
      <div className="head"><span>Fill the table</span>{count(won, goals)}</div>
      <div className="pad">
        <p className="lead-in">A night withdrawal needs a card and a PIN. 1 means yes, and 0 means no. Press an answer to change it.</p>
        <div className="row" role="group" aria-label="Which table">{(["&&", "||"] as const).map((s) => <button key={s} type="button" className="btn mono" aria-pressed={sign === s} onClick={() => { setSign(s); setWrong(null); }}>{s}</button>)}</div>
        <table className="truth"><thead><tr><th scope="col">card</th><th scope="col">pin</th><th scope="col"><code>card {sign} pin</code></th></tr></thead>
          <tbody>{PAIRS.map(([l, r], i) => <tr key={i} className={wrong?.includes(i + 1) ? "wrong" : ""}><td>{l}</td><td>{r}</td><td><button type="button" className="btn mono digit" aria-label={`Answer for card ${l} and pin ${r}: ${filled[i] ?? "empty"}`} onClick={() => flip(i)}>{filled[i] ?? "?"}</button></td></tr>)}</tbody></table>
        <div className="row"><button type="button" className="btn main" disabled={filled.includes(null)} onClick={check}>Check the table</button></div>
        <p className="lab-says" aria-live="polite">{wrong === null ? `Read ${sign} aloud as "${sign === "&&" ? "and" : "or"}".` : wrong.length ? `Look again at row ${wrong.join(" and row ")}. Say it aloud: card ${sign === "&&" ? "and" : "or"} PIN.` : sign === "&&" ? "Right. && has only one way to say 1: both sides must be yes." : "Right. || has only one way to say 0: both sides must be no."}</p>
        <Goals items={goals} won={won} />
      </div>
    </section>
  );
}

/* ---------- Short-circuit: C stops asking as soon as the answer is sure ---------- */
export interface Asked { text: string; result: string }
/** Is the average of the withdrawals above 100? There may be no withdrawals at all. */
export function guard(total: number, visits: number, guardFirst: boolean): { asked: Asked[]; skipped: boolean; crash: boolean; answer: number | null } {
  const safe = { text: "visits != 0", run: () => (visits !== 0 ? 1 : 0) };
  const divide = { text: "total / visits > 100", run: () => (visits === 0 ? null : Math.trunc(total / visits) > 100 ? 1 : 0) };
  const [first, second] = guardFirst ? [safe, divide] : [divide, safe];
  const l = first.run();
  if (l === null) return { asked: [{ text: first.text, result: "division by 0" }], skipped: true, crash: true, answer: null };
  if (l === 0) return { asked: [{ text: first.text, result: "0" }], skipped: true, crash: false, answer: 0 };
  // The left side was yes. With the division on the left, visits cannot be 0 here.
  const r = second.run()!;
  return { asked: [{ text: first.text, result: "1" }, { text: second.text, result: String(r) }], skipped: false, crash: false, answer: r };
}
const GUARD_GOALS = [["both", "Let C ask both questions."], ["skip", "Let C skip the division, because there were no visits."], ["crash", "Swap the two sides, and crash the program."]] as const;

export function GuardLab() {
  const [visits, setVisits] = useState(4);
  const [first, setFirst] = useState(true);
  const [shown, setShown] = useState<ReturnType<typeof guard> | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const [l, r] = first ? ["visits != 0", "total / visits > 100"] : ["total / visits > 100", "visits != 0"];
  const run = () => {
    const g = guard(600, visits, first);
    setShown(g);
    reach(setWon, [!g.skipped && "both", g.skipped && !g.crash && first && "skip", g.crash && "crash"].filter((x): x is string => !!x));
  };
  return (
    <section className="box turn lab decide" aria-label="The question that is never asked">
      <div className="head"><span>The question that is never asked</span>{count(won, GUARD_GOALS)}</div>
      <div className="pad">
        <p className="lead-in"><span className="mono">total</span> is 600. Is the average of one visit above 100?</p>
        <div className="row" role="group" aria-label="Number of visits"><span className="mono">visits = </span>{[0, 4, 12].map((n) => <button key={n} type="button" className="btn mono digit" aria-pressed={visits === n} onClick={() => { setVisits(n); setShown(null); }}>{n}</button>)}<button type="button" className="btn" onClick={() => { setFirst(!first); setShown(null); }}>Swap the two sides</button></div>
        <CodeView code={`if (${l}\n    && ${r})`} numbers={false} label="The two questions" />
        <div className="row guard-run"><button type="button" className="btn main" onClick={run}>Ask</button></div>
        <div className="lab-says" aria-live="polite">{!shown ? "How many of the two questions will C ask? Guess, then press Ask." : <><ol className="log">{shown.asked.map((x) => <li key={x.text}><code>{x.text}</code>: {x.result}</li>)}</ol>{shown.crash ? "The division came first, and the program was stopped. The safe question was never reached." : shown.skipped ? "The left side says 0. Both sides together can never become 1 now, so C does not look at the right side." : `The left side says 1, so C must also ask the right side. The whole answer is ${shown.answer}.`}</>}</div>
        <Goals items={GUARD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- switch: jump to the case, then run on until a break ---------- */
export const KEYS = [{ label: "case 1:", say: "Show balance" }, { label: "case 2:", say: "Take money" }, { label: "case 3:", say: "Print receipt" }, { label: "default:", say: "Unknown key" }] as const;
/** Which of the four blocks run. breaks[i] says whether block i ends with break. The last block needs none. */
export function pressed(key: number, breaks: boolean[]): number[] {
  const start = key >= 1 && key <= 3 ? key - 1 : 3, ran: number[] = [];
  for (let i = start; i < 4; i++) { ran.push(i); if (breaks[i]) break; }
  return ran;
}
const SWITCH_GOALS = [["one", "Press key 2, and run exactly one printf."], ["default", "Press a key that has no case of its own."], ["two", "Take out one break, so that key 1 runs two printf lines."], ["all", "Make key 1 run all four printf lines."]] as const;

export function SwitchLab() {
  const [breaks, setBreaks] = useState([true, true, true]);
  const [key, setKey] = useState<number | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const ran = key === null ? [] : pressed(key, breaks);
  const press = (k: number) => {
    setKey(k);
    const n = pressed(k, breaks).length;
    reach(setWon, [k === 2 && n === 1 && "one", k > 3 && "default", k === 1 && n === 2 && "two", k === 1 && n === 4 && "all"].filter((x): x is string => !!x));
  };
  return (
    <section className="box turn lab decide" aria-label="Switch lab">
      <div className="head"><span>Switch lab</span>{count(won, SWITCH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Press a <span className="mono">break;</span> to take it out or to put it back. Then press a key on the machine.</p>
        <div className="switch-code"><code>switch (key) {"{"}</code>
          {KEYS.map((c, i) => <div key={c.label} className={ran.includes(i) ? "ran" : ""}><code>{c.label}</code><code>printf(&quot;{c.say}\n&quot;);</code>{i < 3 && <button type="button" className={`btn mono${breaks[i] ? "" : " gone"}`} aria-pressed={breaks[i]} aria-label={`break after ${c.label.replace(":", "")}`} onClick={() => { setKey(null); setBreaks(breaks.map((b, k) => (k === i ? !b : b))); }}>{breaks[i] ? "break;" : "no break"}</button>}</div>)}
          <code>{"}"}</code></div>
        <div className="row signs" role="group" aria-label="Keys of the machine">{[1, 2, 3, 7].map((k) => <button key={k} type="button" className="btn mono digit" aria-pressed={key === k} onClick={() => press(k)}>{k}</button>)}</div>
        <div aria-live="polite"><pre tabIndex={0} className="out" role="group" aria-label="Output">{key === null ? <span className="none">Press a key. Guess first what appears.</span> : ran.map((i) => KEYS[i].say).join("\n")}</pre></div>
        <Goals items={SWITCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The short if: choose the question and the two values ---------- */
export const TESTS = ["amount >= 100", "amount < 100", "amount > 100"] as const;
export const CUSTOMERS = [{ amount: 60, fee: 2 }, { amount: 100, fee: 0 }, { amount: 250, fee: 0 }] as const;
export function shortFee(test: number, yes: number, no: number, amount: number) {
  return [amount >= 100, amount < 100, amount > 100][test] ? yes : no;
}
export const allRight = (test: number, yes: number, no: number) => CUSTOMERS.every((c) => shortFee(test, yes, no, c.amount) === c.fee);
const SHORT_GOALS = [["first", "Give all three customers the right fee with the question amount >= 100."], ["second", "Do it again with the question amount < 100."], ["almost", "Find the question that is wrong for only one customer."]] as const;

export function ShortIfLab() {
  const [test, setTest] = useState(2);
  const [yes, setYes] = useState(2);
  const [no, setNo] = useState(2);
  const [won, setWon] = useState(new Set<string>());
  const look = (t: number, y: number, n: number) => {
    setTest(t); setYes(y); setNo(n);
    reach(setWon, [t === 0 && allRight(t, y, n) && "first", t === 1 && allRight(t, y, n) && "second", t === 2 && y === 0 && n === 2 && "almost"].filter((x): x is string => !!x));
  };
  const value = (label: string, v: number, set: (n: number) => void) => <select className="mono" aria-label={label} value={v} onChange={(e) => set(Number(e.target.value))}><option>0</option><option>2</option></select>;
  return (
    <section className="box turn lab decide" aria-label="Build a short if">
      <div className="head"><span>Build a short if</span>{count(won, SHORT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The rule of the bank: from 100 on, there is no fee. Below 100, the fee is 2.</p>
        <div className="line short-if"><span>fee = </span><select className="mono test" aria-label="The question" value={test} onChange={(e) => look(Number(e.target.value), yes, no)}>{TESTS.map((t, i) => <option key={t} value={i}>{t}</option>)}</select><span>?</span>{value("Value for yes", yes, (n) => look(test, n, no))}<span>:</span>{value("Value for no", no, (n) => look(test, yes, n))}<span>;</span></div>
        <table className="truth"><thead><tr><th scope="col">amount</th><th scope="col">Right fee</th><th scope="col">Your fee</th></tr></thead><tbody>{CUSTOMERS.map((c) => { const f = shortFee(test, yes, no, c.amount); return <tr key={c.amount} className={f === c.fee ? "" : "wrong"}><td>{c.amount}</td><td>{c.fee}</td><td>{f}{f !== c.fee && <span className="sr"> wrong</span>}</td></tr>; })}</tbody></table>
        <p className="lab-says" aria-live="polite">{allRight(test, yes, no) ? "All three customers pay the right fee." : `Wrong for the amount ${CUSTOMERS.filter((c) => shortFee(test, yes, no, c.amount) !== c.fee).map((c) => c.amount).join(" and for ")}.`}</p>
        <Goals items={SHORT_GOALS} won={won} />
      </div>
    </section>
  );
}
