"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Decisions". The rules are exported, so they can be tested. */

type Won = (update: (w: Set<string>) => Set<string>) => void;
const reach = (setWon: Won, ids: (string | false)[]) => setWon((w) => new Set([...w, ...ids.filter((x): x is string => !!x)]));

/* ---------- Comparisons: two values, six questions ---------- */
export const SIGNS_PY = ["==", "!=", "<", "<=", ">", ">="] as const;
export type SignPy = (typeof SIGNS_PY)[number];
/** What stands in the program, and the value that Python makes of it. */
export const VALUES_PY: readonly { code: string; value: number | string }[] = [
  { code: "30", value: 30 }, { code: "45", value: 45 }, { code: "9", value: 9 }, { code: "30.0", value: 30 },
  { code: '"9"', value: "9" }, { code: '"30"', value: "30" }, { code: '"Noor"', value: "Noor" }, { code: '"noor"', value: "noor" }, { code: '"Sam"', value: "Sam" },
];
export type AnswerPy = "True" | "False" | "TypeError";
export function askPy(left: number | string, sign: SignPy, right: number | string): AnswerPy {
  if (typeof left !== typeof right && sign !== "==" && sign !== "!=") return "TypeError";
  const yes = { "==": left === right, "!=": left !== right, "<": left < right, "<=": left <= right, ">": left > right, ">=": left >= right }[sign];
  return yes ? "True" : "False";
}
const WORDS: Record<SignPy, string> = { "==": "equal to", "!=": "different from", "<": "less than", "<=": "less than or equal to", ">": "greater than", ">=": "greater than or equal to" };
const TEXT_WORDS: Record<SignPy, string> = { ...WORDS, "<": "before", "<=": "before or equal to", ">": "after", ">=": "after or equal to" };
const ASK_GOALS = [["limit", "Find two values for which <= says True, but < says False. Ask both."], ["text", 'Ask Python if the text "9" comes after the text "30", and get True.'], ["capital", "Compare a name with itself in small letters: get True with <."], ["never", "Get False from ==, although both sides look like the same number."], ["error", "Ask a question that Python refuses to answer."]] as const;

export function AskLabPy() {
  const [left, setLeft] = useState(1);
  const [right, setRight] = useState(0);
  const [asked, setAsked] = useState<{ sign: SignPy; answer: AnswerPy } | null>(null);
  const [edge, setEdge] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const a = VALUES_PY[left], b = VALUES_PY[right];
  const choose = (set: (n: number) => void, n: string) => { set(Number(n)); setAsked(null); setEdge(new Set()); };
  const ask = (sign: SignPy) => {
    const answer = askPy(a.value, sign, b.value);
    const both = new Set(answer !== "TypeError" && a.value === b.value ? [...edge, sign] : []);
    setEdge(both);
    setAsked({ sign, answer });
    reach(setWon, [
      both.has("<") && both.has("<=") && "limit",
      ((a.code === '"9"' && b.code === '"30"' && sign === ">") || (a.code === '"30"' && b.code === '"9"' && sign === "<")) && "text",
      a.code === '"Noor"' && b.code === '"noor"' && sign === "<" && "capital",
      sign === "==" && typeof a.value !== typeof b.value && String(a.value) === String(b.value) && "never",
      answer === "TypeError" && "error",
    ]);
  };
  const texts = typeof a.value === "string" && typeof b.value === "string";
  const say = !asked ? "Choose a sign. Guess the answer before you press it."
    : asked.answer === "TypeError" ? "A text and a number have no common order. Python does not guess. It stops with a TypeError."
    : `Is ${a.code} ${(texts ? TEXT_WORDS : WORDS)[asked.sign]} ${b.code}? ${asked.answer}. ${typeof a.value !== typeof b.value ? "One side is a text and the other is a number, so they are never equal." : texts && asked.sign !== "==" && asked.sign !== "!=" ? "Both are texts, so the first sign that is different decides." : ""}`;
  const pick = (label: string, value: number, set: (n: number) => void) => (
    <label>{label} <select className="mono" value={value} onChange={(e) => choose(set, e.target.value)}>{VALUES_PY.map((v, i) => <option key={v.code} value={i}>{v.code}</option>)}</select></label>
  );
  return (
    <section className="box turn lab" aria-label="Question lab">
      <div className="head"><span>Question lab</span>{count(won, ASK_GOALS)}</div>
      <div className="pad">
        <div className="row">{pick("Left", left, setLeft)}{pick("Right", right, setRight)}</div>
        <div className="row" style={{ marginTop: "0.8rem" }} role="group" aria-label="Choose the sign between the two values">{SIGNS_PY.map((s) => <button key={s} type="button" className="btn mono" aria-pressed={asked?.sign === s} onClick={() => ask(s)}>{s}</button>)}</div>
        <div className="kept"><span className="mono">answer = {a.code} {asked?.sign ?? "?"} {b.code}</span><Flap text={asked ? asked.answer : "?"} /></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={ASK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- if, elif, else: which questions are asked, and which block runs ---------- */
export const LISTS_PY = {
  right: { name: "The right way", code: "if minutes <= 30:\n    price = 150\nelif minutes <= 60:\n    price = 250\nelse:\n    price = 400" },
  wide: { name: "The wide question first", code: "if minutes <= 60:\n    price = 250\nelif minutes <= 30:\n    price = 150\nelse:\n    price = 400" },
  ifs: { name: "Only separate ifs", code: "price = 400\nif minutes <= 30:\n    price = 150\nif minutes <= 60:\n    price = 250" },
} as const;
export type ListPy = keyof typeof LISTS_PY;
export type LineState = "runs" | "skipped" | "yes" | "no" | "not asked";
/** Follows one price list. There is one state for each line of its code. */
export function followPy(list: ListPy, minutes: number): { price: number; states: LineState[] } {
  if (list === "ifs") {
    const short = minutes <= 30, medium = minutes <= 60;
    return { price: medium ? 250 : short ? 150 : 400, states: ["runs", short ? "yes" : "no", short ? "runs" : "skipped", medium ? "yes" : "no", medium ? "runs" : "skipped"] };
  }
  const [one, two] = list === "right" ? [{ limit: 30, price: 150 }, { limit: 60, price: 250 }] : [{ limit: 60, price: 250 }, { limit: 30, price: 150 }];
  const first = minutes <= one.limit, second = minutes <= two.limit;
  return {
    price: first ? one.price : second ? two.price : 400,
    states: [first ? "yes" : "no", first ? "runs" : "skipped", first ? "not asked" : second ? "yes" : "no", !first && second ? "runs" : "skipped", first || second ? "skipped" : "runs", first || second ? "skipped" : "runs"],
  };
}
export const fairPrice = (minutes: number) => (minutes <= 30 ? 150 : minutes <= 60 ? 250 : 400);
const BRANCH_GOALS = [["skip", "In the right way, choose a trip for which the second question is never asked."], ["else", "In the right way, reach the else block."], ["limit", "In the right way, find the longest trip for 250 cents."], ["wide", "With the wide question first, find a trip with a wrong price."], ["over", "With separate ifs, make a right price disappear under a wrong one."]] as const;
const STATE_SAY: Record<LineState, string> = { yes: "True", no: "False", "not asked": "not asked", runs: "runs", skipped: "skipped" };

export function BranchLabPy() {
  const [list, setList] = useState<ListPy>("right");
  const [minutes, setMinutes] = useState(45);
  const [won, setWon] = useState(new Set<string>());
  const r = followPy(list, minutes);
  const fair = fairPrice(minutes);
  const change = (l: ListPy, m: number) => {
    setList(l); setMinutes(m);
    const n = followPy(l, m), wrong = n.price !== fairPrice(m);
    reach(setWon, [l === "right" && m <= 30 && "skip", l === "right" && m > 60 && "else", l === "right" && m === 60 && "limit", l === "wide" && wrong && "wide", l === "ifs" && wrong && "over"]);
  };
  const lines = LISTS_PY[list].code.split("\n");
  return (
    <section className="box turn lab" aria-label="Follow the price list">
      <div className="head"><span>Follow the price list</span>{count(won, BRANCH_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a version">{(Object.keys(LISTS_PY) as ListPy[]).map((k) => <button key={k} type="button" aria-pressed={k === list} onClick={() => change(k, minutes)}>{LISTS_PY[k].name}</button>)}</div>
        <div className="row"><label>minutes <input type="range" min={1} max={90} value={minutes} onChange={(e) => change(list, Number(e.target.value))} /></label><button type="button" className="btn" disabled={minutes <= 1} onClick={() => change(list, minutes - 1)}>One less</button><b className="mono">{minutes}</b><button type="button" className="btn" disabled={minutes >= 90} onClick={() => change(list, minutes + 1)}>One more</button></div>
        <ol className="pd-way">{lines.map((l, i) => <li key={i} className={r.states[i] === "runs" || r.states[i] === "yes" ? "on" : r.states[i] === "no" ? "" : "off"}><code>{l}</code><span>{STATE_SAY[r.states[i]]}</span></li>)}</ol>
        <div className="kept"><span className="mono">price</span><Flap text={String(r.price)} /></div>
        <p className="lab-says" aria-live="polite">{r.price === fair ? `A trip of ${minutes} minutes costs ${r.price} cents. That is what the price list says.` : `The program says ${r.price}, but the price list says ${fair}. ${list === "wide" ? "The first question is so wide that it catches the short trips too." : "First the price was right. Then the second if was asked as well, and it replaced the price."}`}</p>
        <Goals items={BRANCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- and, or: which question is asked, and which is not ---------- */
export type WordPy = "and" | "or";
export interface AskedPy { code: string; answer: "True" | "False" | "not asked" | "ZeroDivisionError" }
/** Works out `trips > 0 word minutes / trips > 45`, or the same with the two questions swapped. */
export function shortPy(trips: number, minutes: number, word: WordPy, guardFirst: boolean): { parts: [AskedPy, AskedPy]; result: "True" | "False" | "ZeroDivisionError" } {
  const guard = () => (trips > 0 ? "True" : "False");
  const average = () => (trips === 0 ? "ZeroDivisionError" : minutes / trips > 45 ? "True" : "False");
  const both = [{ code: "trips > 0", ask: guard }, { code: "minutes / trips > 45", ask: average }] as const;
  const [a, b] = guardFirst ? both : [both[1], both[0]];
  const first = a.ask();
  const stop = first === "ZeroDivisionError" || first === (word === "and" ? "False" : "True");
  const second = stop ? "not asked" : b.ask();
  return { parts: [{ code: a.code, answer: first }, { code: b.code, answer: second }], result: second === "not asked" ? first : second };
}
const RULE_GOALS = [["yes", "Use and, and get the answer True."], ["late", "Use and, let both questions be asked, and still get False."], ["and", "Use and, and stop after the first question."], ["or", "Use or, and stop after the first question."], ["crash", "Break the program: divide by zero."]] as const;

export function RuleLabPy() {
  const [s, setS] = useState({ trips: 3, minutes: 90, word: "and" as WordPy, guardFirst: true });
  const [won, setWon] = useState(new Set<string>());
  const r = shortPy(s.trips, s.minutes, s.word, s.guardFirst);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = shortPy(n.trips, n.minutes, n.word, n.guardFirst);
    const crash = x.result === "ZeroDivisionError", stopped = !crash && x.parts[1].answer === "not asked";
    setS(n);
    reach(setWon, [n.word === "and" && x.result === "True" && "yes", n.word === "and" && !stopped && x.result === "False" && "late", n.word === "and" && stopped && "and", n.word === "or" && stopped && "or", crash && "crash"]);
  };
  const crash = r.result === "ZeroDivisionError", stopped = !crash && r.parts[1].answer === "not asked";
  const step = (key: "trips" | "minutes", by: number, max: number) => (
    <div className="row"><button type="button" className="btn" disabled={s[key] - by < 0} onClick={() => change({ [key]: s[key] - by })} aria-label={`Fewer ${key}`}>Less</button><span className="mono">{key} = {s[key]}</span><button type="button" className="btn" disabled={s[key] + by > max} onClick={() => change({ [key]: s[key] + by })} aria-label={`More ${key}`}>More</button></div>
  );
  return (
    <section className="box turn lab" aria-label="Asked, or not asked">
      <div className="head"><span>Asked, or not asked</span>{count(won, RULE_GOALS)}</div>
      <div className="pad">
        <div className="pd-steps">{step("trips", 1, 5)}{step("minutes", 30, 300)}</div>
        <div className="row" style={{ marginTop: "0.8rem" }}>
          <label>Word <select className="mono" value={s.word} onChange={(e) => change({ word: e.target.value as WordPy })}><option>and</option><option>or</option></select></label>
          <button type="button" className="btn" onClick={() => change({ guardFirst: !s.guardFirst })}>Swap the two questions</button>
        </div>
        <ol className="pd-way">{r.parts.map((p, i) => <li key={p.code} className={p.answer === "not asked" ? "off" : p.answer === "ZeroDivisionError" ? "bad" : "on"}><code>{i ? `${s.word} ` : ""}{p.code}</code><span>{p.answer}</span></li>)}</ol>
        <div className="kept"><span>The whole condition</span><Flap text={crash ? "ERROR" : r.result} /></div>
        <p className="lab-says" aria-live="polite">
          {crash ? `Python had to work out ${s.minutes} / 0, and there is no such number. The program stops. ${s.guardFirst ? "With or, a False on the left does not decide anything, so Python goes on to the division." : "The question that should protect the division stands behind it."}`
            : stopped ? `The first answer is ${r.parts[0].answer}. With ${s.word}, that decides everything, so Python does not look at the second question.`
            : `The first answer is ${r.parts[0].answer}. With ${s.word}, that is not enough, so Python asks the second question too. Its answer decides: ${r.result}.`}
        </p>
        <Goals items={RULE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Checking input: how far does a typed text get? ---------- */
/** Signs for which isdigit() is True in Python 3.10, although int() cannot read them. */
const ODD_DIGIT = "\\u{b2}-\\u{b3}\\u{b9}\\u{1369}-\\u{1371}\\u{19da}\\u{2070}\\u{2074}-\\u{2079}\\u{2080}-\\u{2089}\\u{2460}-\\u{2468}\\u{2474}-\\u{247c}\\u{2488}-\\u{2490}\\u{24ea}\\u{24f5}-\\u{24fd}\\u{24ff}\\u{2776}-\\u{277e}\\u{2780}-\\u{2788}\\u{278a}-\\u{2792}\\u{10a40}-\\u{10a43}\\u{10e60}-\\u{10e68}\\u{11052}-\\u{1105a}\\u{1f100}-\\u{1f10a}";
const ONLY_DIGITS = new RegExp(`^[\\p{Nd}${ODD_DIGIT}]+$`, "u");
export const isdigitPy = (text: string) => ONLY_DIGITS.test(text);
/** The value of one decimal digit in any script: such digits stand in the table in rows of ten. */
function digitValue(sign: string) {
  let n = 0;
  while (/\p{Nd}/u.test(String.fromCodePoint(sign.codePointAt(0)! - n - 1))) n++;
  return n % 10;
}
/** int(text) as in Python. null means: ValueError. */
export function intPy(text: string): number | null {
  const m = text.trim().match(/^([+-]?)(\p{Nd}+(?:_\p{Nd}+)*)$/u);
  if (!m) return null;
  const n = Number([...m[2].replaceAll("_", "")].map(digitValue).join(""));
  return m[1] === "-" && n ? -n : n;
}
export type EndPy = "digits" | "error" | "limits" | "passed";
export function gatePy(typed: string, strip: boolean, check: boolean): { text: string; end: EndPy; value: number | null } {
  const text = strip ? typed.trim() : typed;
  if (check && !isdigitPy(text)) return { text, end: "digits", value: null };
  const value = intPy(text);
  if (value === null) return { text, end: "error", value };
  return { text, end: value < 1 || value > 1440 ? "limits" : "passed", value };
}
const GATE_GOALS = [["pass", "Get a number through all the checks."], ["limits", "Be stopped only by the limits."], ["real", "Type a real number, and be refused by isdigit()."], ["space", "Switch strip() off, and be refused because of a space."], ["crash", "Switch the isdigit() check off, and crash the program."]] as const;

export function GateLabPy() {
  const [s, setS] = useState({ typed: "twenty", strip: true, check: true });
  const [won, setWon] = useState(new Set<string>());
  const r = gatePy(s.typed, s.strip, s.check);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = gatePy(n.typed, n.strip, n.check);
    setS(n);
    reach(setWon, [
      x.end === "passed" && n.strip && n.check && "pass", x.end === "limits" && "limits",
      x.end === "digits" && /^\s*[+-]?(\d+(\.\d*)?|\.\d+)\s*$/.test(n.typed) && !isdigitPy(n.typed.trim()) && "real",
      x.end === "digits" && !n.strip && isdigitPy(n.typed.trim()) && "space", x.end === "error" && !n.check && "crash",
    ]);
  };
  const quoted = (t: string) => `'${t}'`;
  const steps: { code: string; say: string; state: "on" | "off" | "bad" }[] = [
    { code: "typed.strip()", say: s.strip ? quoted(r.text) : "switched off", state: s.strip ? "on" : "off" },
    { code: "typed.isdigit()", say: !s.check ? "switched off" : r.end === "digits" ? "False" : "True", state: !s.check ? "off" : r.end === "digits" ? "bad" : "on" },
    { code: "int(typed)", say: r.end === "digits" ? "never called" : r.end === "error" ? "ValueError" : String(r.value), state: r.end === "digits" ? "off" : r.end === "error" ? "bad" : "on" },
    { code: "1 <= int(typed) <= 1440", say: r.end === "passed" ? "True" : r.end === "limits" ? "False" : "never asked", state: r.end === "passed" ? "on" : r.end === "limits" ? "bad" : "off" },
  ];
  const say = r.end === "passed" ? `${r.value} is a number that makes sense. The program can calculate the price.`
    : r.end === "limits" ? `${r.value} is a number, but no trip takes that long${(r.value ?? 0) < 1 ? ", or rather that short" : ""}. The program asks for 1 to 1440 minutes.`
    : r.end === "error" ? `int() cannot read ${quoted(r.text)}. The program stops with red text.${s.check ? " And that although every sign counts as a digit. Read the part \"For the curious\" below." : ""}`
    : r.text === "" ? "There is not a single sign to check. The program refuses politely."
    : `In ${quoted(r.text)}, not every sign is a digit. The program refuses politely, and int() is never called.`;
  return (
    <section className="box turn lab" aria-label="How far does it get?">
      <div className="head"><span>How far does it get?</span>{count(won, GATE_GOALS)}</div>
      <div className="pad">
        <div className="row"><label>The customer types <input type="text" className="mono long" value={s.typed} maxLength={12} autoComplete="off" spellCheck={false} onChange={(e) => change({ typed: e.target.value })} /></label></div>
        <div className="row" style={{ marginTop: "0.8rem" }}><button type="button" className="btn" aria-pressed={s.strip} onClick={() => change({ strip: !s.strip })}>strip() is {s.strip ? "on" : "off"}</button><button type="button" className="btn" aria-pressed={s.check} onClick={() => change({ check: !s.check })}>isdigit() is {s.check ? "on" : "off"}</button></div>
        <ol className="pd-way">{steps.map((x) => <li key={x.code} className={x.state}><code>{x.code}</code><span>{x.say}</span></li>)}</ol>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={GATE_GOALS} won={won} />
      </div>
    </section>
  );
}
