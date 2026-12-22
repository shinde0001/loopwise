"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Storing data". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false | undefined)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);

/* ---------- Names and values: a name is a label, and = ties it to a value ---------- */
export interface Labels { minutes: number; saved: number | null }
export const LINES = ["saved = minutes", "minutes = minutes + 5", "minutes = saved", "saved = 10"] as const;
/** Carries out one line. null means: Python stops with a NameError. */
export function tie(l: Labels, line: number): Labels | null {
  if (line === 0) return { ...l, saved: l.minutes };
  if (line === 1) return { ...l, minutes: l.minutes + 5 };
  if (line === 2) return l.saved === null ? null : { ...l, minutes: l.saved };
  return { ...l, saved: 10 };
}
const LABEL_GOALS = [["error", "Use a name that has no value yet, and read what Python says."], ["same", "Make both names refer to the same value."], ["apart", "Make minutes refer to 47, while saved still refers to 42."], ["back", "Change minutes, and then bring it back to 42."]] as const;
const LABEL_START = { now: { minutes: 42, saved: null } as Labels, seen: [42], stopped: false, say: "The program began with minutes = 42. Choose the next line. Guess first where the labels will hang." };

export function LabelLabPy() {
  const [s, setS] = useState(LABEL_START);
  const [won, setWon] = useState(new Set<string>());
  const full = s.seen.length > 11;
  const run = (i: number) => {
    const next = tie(s.now, i), name = i === 1 || i === 2 ? "minutes" : "saved";
    if (!next) {
      setS({ ...s, stopped: true, say: "NameError: name 'saved' is not defined. No line has given saved a value yet, so the program stops here. Start it again." });
      return setWon((w) => plus(w, ["error"]));
    }
    const value = next[name]!, old = s.now[name];
    const right = i === 0 ? `minutes refers to ${s.now.minutes}` : i === 1 ? `${s.now.minutes} + 5 is ${value}` : i === 2 ? `saved refers to ${s.now.saved}` : "it is the value 10";
    const lonely = old !== null && old !== next.minutes && old !== next.saved;
    setS({ now: next, stopped: false, seen: s.seen.includes(value) ? s.seen : [...s.seen, value], say: `First the right side: ${right}. Then the label ${name} is tied to ${value}. ${old === value ? "It was tied to this value before." : lonely ? `No name refers to ${old} any more. The program cannot reach it.` : i === 1 && next.saved !== null ? "The label saved has not moved." : ""}` });
    setWon((w) => plus(w, [next.minutes === next.saved && "same", next.minutes === 47 && next.saved === 42 && "apart", next.minutes === 42 && s.now.minutes !== 42 && "back"]));
  };
  return (
    <section className="box turn lab" aria-label="Label lab">
      <div className="head"><span>Label lab</span>{count(won, LABEL_GOALS)}</div>
      <div className="pad">
        <ul className="pv-values" aria-label="Values and their names">{s.seen.map((v) => {
          const names = (["minutes", "saved"] as const).filter((n) => s.now[n] === v);
          return <li key={v} className={names.length ? "" : "loose"}><span className="pv-tags">{names.length ? names.map((n) => <b key={n}>{n}</b>) : <i>no name</i>}</span><Flap text={String(v)} /></li>;
        })}</ul>
        <div className="moves" role="group" aria-label="Lines of the program">{LINES.map((l, i) => <button key={l} type="button" className="btn mono" disabled={s.stopped || full} onClick={() => run(i)}>{l}</button>)}</div>
        <p className="lab-says" aria-live="polite">{full ? "That was a long trip. Start again." : s.say}</p>
        <button type="button" className="btn quiet" onClick={() => setS(LABEL_START)}>Start again</button>
        <Goals items={LABEL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Numbers: what does Python make of what you type? ---------- */
/** Writes a float like Python does. */
export function pyFloat(n: number) {
  const [m, e] = Math.abs(n).toExponential().split("e"), digits = m.replace(".", ""), exp = Number(e), sign = n < 0 || Object.is(n, -0) ? "-" : "";
  if (exp < -4 || exp >= 16) return `${sign}${digits[0]}${digits.length > 1 ? `.${digits.slice(1)}` : ""}e${exp < 0 ? "-" : "+"}${String(Math.abs(exp)).padStart(2, "0")}`;
  if (exp < 0) return `${sign}0.${"0".repeat(-exp - 1)}${digits}`;
  const all = digits.padEnd(exp + 1, "0");
  return `${sign}${all.slice(0, exp + 1)}.${all.slice(exp + 1) || "0"}`;
}
export interface NumberSeen { kind: "none" | "int" | "float" | "two" | "refused"; shows: string; exact?: string; say: string; goal?: string }
export function readNumber(text: string): NumberSeen {
  const none = (say: string): NumberSeen => ({ kind: "none", shows: "?", say });
  const no = (say: string): NumberSeen => ({ kind: "refused", shows: "SyntaxError", say, goal: "refused" });
  if (!text) return none("Type a number, the way you would write it in a program.");
  if (!/^-?[\d_., ]+$/.test(text) || !/^-?[.\d]/.test(text)) return none("This lab knows only digits, a minus at the front, a point, a comma, _ and spaces.");
  const body = text.replace(/^-/, "");
  if (body.includes(",")) {
    return /^(0+|[1-9]\d*)(, ?(0+|[1-9]\d*))+$/.test(body)
      ? { kind: "two", shows: `(${text.split(",").map((p) => BigInt(p.trim())).join(", ")})`, say: "No error, but not your number either. A comma separates values, so Python sees several numbers. Use a point for decimals, and _ to group digits.", goal: "comma" }
      : none("A comma separates values in Python. Try it with whole numbers, such as 2,50.");
  }
  if (body.includes(" ")) return no("A number has no spaces inside. Use _ to group the digits.");
  if ((body.match(/\./g) ?? []).length > 1) return no("A number has at most one point. Use _ to group the digits.");
  if (/__|_$|_\.|\._/.test(body)) return no("An _ must stand between two digits.");
  if (body === ".") return no("A point alone is not a number.");
  if (!body.includes(".")) {
    if (/^0[\d_]*[1-9]/.test(body)) return no("A whole number must not begin with a zero. If the zeros matter, as in a phone number, you need text.");
    const n = BigInt(body.replace(/_/g, "")), size = String(n).length;
    const shows = n === 0n ? "0" : `${text[0] === "-" ? "-" : ""}${n}`;
    return { kind: "int", shows, goal: size > 20 ? "big" : n === 1_000_000n && body.includes("_") ? "million" : undefined, say: size > 20 ? `An int with ${size} digits, and every digit is kept. An int has no fixed limit.` : body.includes("_") ? "An int. The _ is only for people. Python ignores it." : "An int: a whole number, always exact." };
  }
  if (body.replace(/^.*\./, "").length > 8) return none("Eight digits after the point are enough for this lab.");
  const n = Number(text.replace(/_/g, "")), exact = n.toFixed(100).replace(/0+$/, "").replace(/\.$/, ".0");
  const typed = body.replace(/_/g, "").replace(/^0+(?=\d)/, "").replace(/^\./, "0.").replace(/0+$/, "").replace(/\.$/, ".0");
  const right = exact.replace("-", "") === typed;
  return { kind: "float", shows: pyFloat(n), exact, goal: right ? (n % 1 ? "exact" : undefined) : "near", say: right ? (n % 1 ? "A float, and this one is exact. It can be built from halves, quarters, eighths and so on." : "A float, although its value is whole. The point decides the type, not the value.") : "A float. This number cannot be kept exactly, so Python takes the nearest one it has. The number below is what is really stored." };
}
const NUMBER_GOALS = [["million", "Write one million so that a tired person can read it."], ["big", "Make an int with more than 20 digits."], ["near", "Find a number that Python can keep only nearly."], ["exact", "Find a number with decimals that is kept exactly."], ["comma", "Use a decimal comma, and see what Python makes of it."], ["refused", "Write a number that Python refuses to read."]] as const;

export function NumberLabPy() {
  const [text, setText] = useState("42");
  const [won, setWon] = useState(new Set<string>());
  const r = readNumber(text.trim());
  const type = (t: string) => { setText(t); setWon((w) => plus(w, [readNumber(t.trim()).goal])); };
  return (
    <section className="box turn lab" aria-label="Number lab">
      <div className="head"><span>Number lab</span>{count(won, NUMBER_GOALS)}</div>
      <div className="pad">
        <label>print( <input type="text" className="mono long" aria-label="A number" value={text} maxLength={28} autoComplete="off" onChange={(e) => type(e.target.value)} /> )</label>
        <div className="kept"><span>{r.kind === "int" || r.kind === "float" ? `Type: ${r.kind}` : r.kind === "two" ? "Several values" : r.kind === "refused" ? "Python stops" : "Nothing to show"}</span><pre tabIndex={0} className="out">{r.shows}</pre></div>
        <p className="lab-says" aria-live="polite">{r.say}{r.kind === "float" && r.goal === "near" && <><br /><span className="mono pv-exact">{r.exact}</span></>}</p>
        <Goals items={NUMBER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Text: what + and * do with texts and numbers ---------- */
export const PARTS = ['"5"', "5", '"-"', "20", '"Bike "'] as const;
export type Sign = "+" | "*";
/** Works out the line like Python. */
export function combine(a: string, sign: Sign, b: string): { text: boolean; value: string } | { error: string } {
  const isText = (x: string) => x[0] === '"', bare = (x: string) => x.replace(/"/g, "");
  const A = isText(a), B = isText(b);
  if (!A && !B) return { text: false, value: String(sign === "+" ? Number(a) + Number(b) : Number(a) * Number(b)) };
  if (sign === "+") return A && B ? { text: true, value: bare(a) + bare(b) } : { error: A ? 'TypeError: can only concatenate str (not "int") to str' : "TypeError: unsupported operand type(s) for +: 'int' and 'str'" };
  return A && B ? { error: "TypeError: can't multiply sequence by non-int of type 'str'" } : { text: true, value: A ? bare(a).repeat(Number(b)) : bare(b).repeat(Number(a)) };
}
const JOIN_GOALS = [["10", "Get the number 10."], ["55", "Get the text 55."], ["55555", "Get the text 55555."], ["line", "Draw a line that is exactly 20 characters long."], ["error", "Find a line that Python refuses."]] as const;

export function JoinLabPy() {
  const [s, setS] = useState({ a: '"Bike "', sign: "+" as Sign, b: '"5"' });
  const [won, setWon] = useState(new Set<string>());
  const r = combine(s.a, s.sign, s.b);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part }, x = combine(next.a, next.sign, next.b);
    setS(next);
    setWon((w) => plus(w, ["error" in x ? "error" : !x.text ? x.value === "10" && "10" : x.value === "-".repeat(20) ? "line" : ["55", "55555"].includes(x.value) && x.value]));
  };
  const part = (key: "a" | "b", label: string) => <select className="pv-part" aria-label={label} value={s[key]} onChange={(e) => change({ [key]: e.target.value })}>{PARTS.map((p) => <option key={p}>{p}</option>)}</select>;
  return (
    <section className="box turn lab" aria-label="Text lab">
      <div className="head"><span>Text lab</span>{count(won, JOIN_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>print(</span>{part("a", "Left value")}<select aria-label="Sign" value={s.sign} onChange={(e) => change({ sign: e.target.value as Sign })}><option>+</option><option>*</option></select>{part("b", "Right value")}<span>)</span></div>
        <div className="kept"><span>Screen</span><pre tabIndex={0} className="out">{"error" in r ? r.error : r.value}</pre></div>
        <p className="lab-says" aria-live="polite">{"error" in r ? (s.sign === "+" ? "One side is text, and the other side is a number. Python does not guess which of the two you meant." : "How often is \"as often as a text\"? To repeat a text, the other side must be a whole number.")
          : r.text ? `This is a text with ${r.value.length} ${r.value.length === 1 ? "character" : "characters"}. ${s.sign === "+" ? "The two texts stand directly next to each other." : "The text is repeated."}` : "Both sides are numbers, so Python calculates."}</p>
        <Goals items={JOIN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Types: change a value step by step ---------- */
export type Value = { type: "str"; v: string } | { type: "int" | "float"; v: number };
export type Tool = "int" | "float" | "str";
export const STARTS: readonly Value[] = [{ type: "str", v: "42" }, { type: "str", v: "2.9" }, { type: "float", v: 2.9 }, { type: "str", v: " 7 " }, { type: "str", v: "seven" }];
/** The value as you would write it in a program. */
export const written = (x: Value) => (x.type === "str" ? `"${x.v}"` : x.type === "int" ? String(x.v) : pyFloat(x.v));
/** Only for the simple texts of this lab: digits, one point, a minus, spaces around them. */
export function convert(x: Value, tool: Tool): Value | string {
  if (tool === "str") return { type: "str", v: x.type === "str" ? x.v : written(x) };
  if (x.type !== "str") return { type: tool, v: tool === "int" ? Math.trunc(x.v) + 0 : x.v };
  const t = x.v.trim();
  if (tool === "int") return /^-?\d+$/.test(t) ? { type: "int", v: Number(t) } : `ValueError: invalid literal for int() with base 10: '${x.v}'`;
  return /^-?\d+(\.\d+)?$/.test(t) ? { type: "float", v: Number(t) } : `ValueError: could not convert string to float: '${x.v}'`;
}
const CONVERT_GOALS = [["number", "Turn the text \"42\" into the number 42."], ["error", "Make Python stop with a ValueError."], ["cut", "Begin with the text \"2.9\" and reach the number 2."], ["point", "Begin with the text \"42\" and reach the text \"42.0\"."]] as const;

export function ConvertLabPy() {
  const [n, setN] = useState(0);
  const [steps, setSteps] = useState<{ code: string; now: Value }[]>([]);
  const [error, setError] = useState<{ code: string; text: string } | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const now = steps.at(-1)?.now ?? STARTS[n];
  const choose = (i: number) => { setN(i); setSteps([]); setError(null); };
  const use = (tool: Tool) => {
    const code = `${tool}(${written(now)})`, r = convert(now, tool);
    if (typeof r === "string") { setError({ code, text: r }); return setWon((w) => plus(w, ["error"])); }
    setSteps([...steps, { code, now: r }]);
    setWon((w) => plus(w, [n === 0 && r.type === "int" && "number", n === 1 && r.type === "int" && "cut", n === 0 && r.type === "str" && r.v === "42.0" && "point"]));
  };
  const last = steps.at(-1), before = steps.at(-2)?.now ?? STARTS[n];
  return (
    <section className="box turn lab" aria-label="Type changer">
      <div className="head"><span>Type changer</span>{count(won, CONVERT_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose the first value">{STARTS.map((x, i) => <button key={i} type="button" className="mono" aria-pressed={i === n} onClick={() => choose(i)}>{written(x)}</button>)}</div>
        <div className="kept"><span>The value now, of type <b className="mono">{now.type}</b></span><Flap text={written(now)} /></div>
        <div className="row" style={{ marginTop: "1rem" }} role="group" aria-label="Tools">{(["int", "float", "str"] as const).map((t) => <button key={t} type="button" className="btn mono" disabled={!!error || steps.length > 5} onClick={() => use(t)}>{t}( )</button>)}<button type="button" className="btn quiet" disabled={!steps.length && !error} onClick={() => choose(n)}>Start again</button></div>
        <p className="lab-says" aria-live="polite">{error ? <><b className="mono">{error.code}</b> stops the program. {error.text}</> : !last ? "Choose a tool. Which value and which type will come out?" : <><b className="mono">{last.code}</b> gives <b className="mono">{written(last.now)}</b>. {written(before) === written(last.now) ? "Nothing changed: it had this type already." : before.type === "float" && last.now.type === "int" ? "What stood after the point is cut off." : `The type is now ${last.now.type}.`}</>}</p>
        <Goals items={CONVERT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Names: does Python accept it, and would a colleague like it? ---------- */
export const KEYWORDS_PY = "False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" ");
export const BUILTINS_PY = "abs all any bin bool bytes chr dict dir enumerate eval exec exit filter float format hash help hex id input int iter len list map max min next object open ord pow print quit range repr reversed round set slice sorted str sum super tuple type vars zip".split(" ");
const VAGUE = ["a", "b", "c", "n", "t", "x", "y", "z", "tmp", "temp", "data", "value", "number", "num", "thing", "stuff", "var", "foo", "test"];
export function nameVerdictPy(name: string): { kind: "empty" | "refused" | "poor" | "good"; why: string; goal?: string } {
  if (!name) return { kind: "empty", why: "Type a name for the number of trips today." };
  if (/\s/.test(name)) return { kind: "refused", why: "A name is one word. Use _ in place of the space.", goal: "space" };
  if (/^\d/.test(name)) return { kind: "refused", why: "A name must not begin with a digit. Later digits are fine.", goal: "digit" };
  if (name.includes("-")) return { kind: "refused", why: "Python reads - as minus. Use _ to connect words." };
  if (!/^[\p{L}_][\p{L}\p{Nd}_]*$/u.test(name)) return { kind: "refused", why: "Only letters, digits and _ are allowed in a name." };
  if (KEYWORDS_PY.includes(name)) return { kind: "refused", why: `${name} is a keyword. It has a fixed meaning in Python.`, goal: "keyword" };
  if (BUILTINS_PY.includes(name)) return { kind: "poor", why: `Python accepts it, and that is the danger. ${name} is already the name of a tool, and the rest of your program could no longer use it.`, goal: "tool" };
  if (/[^\x00-\x7f]/.test(name)) return { kind: "poor", why: "Python accepts it. But not every colleague has this letter on the keyboard. Most teams use only a to z." };
  if (name[0] === "_") return { kind: "poor", why: "Python accepts it. But an _ at the front tells other programmers: for internal use only. Begin with a letter." };
  if (/[A-Z]/.test(name)) return { kind: "poor", why: /[a-z]/.test(name) ? "Python accepts it. But PEP 8 recommends small letters, with _ between the words." : "Python accepts it. But capital letters say: this value stays the same while the program runs. The number of trips changes." };
  if (VAGUE.includes(name)) return { kind: "poor", why: "Python accepts it. But in three weeks, nobody will know what it means." };
  if (name.length > 30) return { kind: "poor", why: "Python accepts it. But who wants to read this ten times on one page?" };
  return /trip/.test(name) ? { kind: "good", why: "Python accepts it, and a colleague can see what it is about.", goal: "good" } : { kind: "poor", why: "Python accepts it. But does it say that this is about trips?" };
}
const NAME_GOALS = [["space", "A name that Python refuses because of a space."], ["digit", "A name that Python refuses because of its first sign."], ["keyword", "A name that is refused because it is a keyword."], ["tool", "A name that is accepted but takes a tool away from you."], ["good", "A name that Python accepts and a colleague understands."]] as const;

export function NameLabPy() {
  const [name, setName] = useState("");
  const [won, setWon] = useState(new Set<string>());
  const v = nameVerdictPy(name);
  const type = (t: string) => { setName(t); setWon((w) => plus(w, [nameVerdictPy(t).goal])); };
  return (
    <section className="box turn lab" aria-label="Name desk">
      <div className="head"><span>Name desk</span>{count(won, NAME_GOALS)}</div>
      <div className="pad">
        <label><input type="text" className="mono long" aria-label="A name for the number of trips today" value={name} maxLength={50} autoComplete="off" autoCapitalize="off" spellCheck={false} onChange={(e) => type(e.target.value)} /> = 128</label>
        <p className="lab-says" aria-live="polite">{v.kind !== "empty" && <b>{v.kind === "refused" ? "Python refuses it. " : v.kind === "poor" ? "Not good yet. " : "Good. "}</b>}{v.why}</p>
        <Goals items={NAME_GOALS} won={won} />
      </div>
    </section>
  );
}
