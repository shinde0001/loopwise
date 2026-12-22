"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ module "Talking to users". The rules are exported, so they can be tested against real C++. */

/* ---------- How std::cout writes a number ---------- */
/** The first n digits of a positive number, rounded as g++ rounds: to the nearest, and from the exact middle to the even digit. */
function digits(v: number, n: number) {
  const all = v.toExponential(60).split("e")[0].replace(".", "");
  const keep = BigInt(all.slice(0, n) || "0"), rest = all.slice(n), half = "5".padEnd(rest.length, "0");
  return rest > half || (rest === half && keep % BigInt(2) === BigInt(1)) ? keep + BigInt(1) : keep;
}
const exponent = (v: number) => (v ? Number(v.toExponential(60).split("e")[1]) : 0);
const minus = (v: number) => (v < 0 || Object.is(v, -0) ? "-" : "");
const point = (s: string, d: number) => (d ? `${s.slice(0, -d)}.${s.slice(-d)}` : s);
/** A double after std::fixed, with d digits after the point. */
export function fixedText(v: number, d: number) {
  const a = Math.abs(v), n = exponent(a) + 1 + d;
  return minus(v) + point((n < 0 ? "0" : digits(a, n).toString()).padStart(d + 1, "0"), d);
}
/** A double without std::fixed: at most p digits that count, and no zeros at the end. */
export function plainText(v: number, p = 6) {
  const a = Math.abs(v), n = Math.max(1, p);
  if (!a) return minus(v) + "0";
  let e = exponent(a), k = digits(a, n).toString();
  if (k.length > n) { e++; k = k.slice(0, n); }
  const trim = (s: string) => (s.includes(".") ? s.replace(/\.?0+$/, "") : s);
  if (e < -4 || e >= n) return `${minus(v)}${trim(point(k, n - 1))}e${e < 0 ? "-" : "+"}${String(Math.abs(e)).padStart(2, "0")}`;
  return minus(v) + trim(point(k.padStart(n - e, "0"), n - 1 - e));
}

export const WEIGHTS = ["2350.25", "812.75", "96", "1234.567", "7.1"] as const;
export interface Board { fixed: boolean; digits: number | null; rows: readonly { value: (typeof WEIGHTS)[number]; width: number }[] }
/** What the two lines of the lab put on the screen, without the | at the end. */
export const board = (b: Board) => b.rows.map(({ value, width }) => {
  const body = b.fixed ? fixedText(Number(value), b.digits ?? 6) : plainText(Number(value), b.digits ?? 6);
  return { body, shows: body.padStart(width), width };
});
const BOARD_GOALS = [
  ["points", "Bring the two decimal points exactly under each other, with two different weights."],
  ["forget", "Give only the first line a width that you can see. Does the second line remember it?"],
  ["narrow", "Make a field too narrow for its number. Is anything cut off?"],
  ["science", "Get a number with an e in it."],
] as const;
export function boardGoals(b: Board) {
  const [x, y] = board(b), wide = (r: typeof x) => r.width > r.body.length;
  return [
    b.rows[0].value !== b.rows[1].value && x.body.includes(".") && y.body.includes(".") && !/e/.test(x.body + y.body) && x.shows.indexOf(".") === y.shows.indexOf(".") && x.shows.length === y.shows.length && "points",
    wide(x) && !y.width && "forget", [x, y].some((r) => r.width && r.width < r.body.length) && "narrow", [x, y].some((r) => r.body.includes("e")) && "science",
  ].filter((g): g is string => !!g);
}

export function BoardLabCpp() {
  const [b, setB] = useState<Board>({ fixed: false, digits: null, rows: [{ value: "2350.25", width: 0 }, { value: "812.75", width: 0 }] });
  const [won, setWon] = useState(new Set<string>());
  const shown = board(b);
  const change = (part: Partial<Board>) => { const next = { ...b, ...part }; setB(next); setWon((w) => new Set([...w, ...boardGoals(next)])); };
  const row = (i: number, part: Partial<Board["rows"][number]>) => change({ rows: b.rows.map((r, k) => (k === i ? { ...r, ...part } : r)) });
  const n = b.digits ?? 6;
  return (
    <section className="box turn lab" aria-label="The weight board">
      <div className="head"><span>The weight board</span>{count(won, BOARD_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>std::fixed <select value={b.fixed ? "yes" : "no"} onChange={(e) => change({ fixed: e.target.value === "yes" })}><option value="no">not used</option><option value="yes">used</option></select></label>
          <label>std::setprecision <select value={b.digits ?? ""} onChange={(e) => change({ digits: e.target.value === "" ? null : Number(e.target.value) })}><option value="">not used (6)</option>{[0, 1, 2, 3, 4].map((d) => <option key={d}>{d}</option>)}</select></label>
          {b.rows.flatMap((r, i) => [
            <label key={`v${i}`}>Weight in line {i + 1} <select value={r.value} onChange={(e) => row(i, { value: e.target.value as typeof r.value })}>{WEIGHTS.map((w) => <option key={w}>{w}</option>)}</select></label>,
            <label key={`w${i}`}>std::setw in line {i + 1} <select value={r.width} onChange={(e) => row(i, { width: Number(e.target.value) })}><option value={0}>not used</option>{[2, 4, 6, 8, 10, 12].map((w) => <option key={w}>{w}</option>)}</select></label>,
          ])}
        </div>
        <pre tabIndex={0} className="codeview cppt-code"><code>{`${b.fixed || b.digits !== null ? `std::cout${b.fixed ? " << std::fixed" : ""}${b.digits !== null ? ` << std::setprecision(${b.digits})` : ""};\n` : ""}${b.rows.map((r) => `std::cout << ${r.width ? `std::setw(${r.width}) << ` : ""}${r.value} << "|\\n";`).join("\n")}`}</code></pre>
        {shown.map((r, i) => <div key={i} className="paper cppt-row" role="img" aria-label={`Line ${i + 1}: ${r.shows.length - r.body.length} spaces, then ${r.body}`}>{[...r.shows, "|"].map((c, k) => <Flap key={k} text={c} className={c === " " ? "blank" : ""} />)}</div>)}
        <p className="lab-says" aria-live="polite">
          {b.fixed ? `std::fixed: every double gets exactly ${n} ${n === 1 ? "digit" : "digits"} after the point. ` : `Without std::fixed, a double shows at most ${Math.max(1, n)} ${n < 2 ? "digit" : "digits"} in all, and zeros at the end are left out. `}
          {shown.map((r, i) => `Line ${i + 1} ${!r.width ? "has no width, so the number takes only the room that it needs." : r.width < r.body.length ? `has a field of ${r.width}, but the number needs ${r.body.length} characters. It is written completely.` : `has a field of ${r.width}, and ${r.width - r.body.length} of it ${r.width - r.body.length === 1 ? "is a space" : "are spaces"}.`}`).join(" ")}
        </p>
        <Goals items={BOARD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- How std::cin and std::getline take characters from the waiting input ---------- */
export const KINDS = ["int", "double", "std::string", "char"] as const;
export type Kind = (typeof KINDS)[number];
export type Way = Kind | "line" | "ws line";
export interface Piece { text: string; to: "thrown" | "value" }
export interface Reading { at: number; value: string; failed: boolean; waits: boolean; pieces: Piece[]; say: string }
const isBlank = (c: string | undefined) => c === " " || c === "\n" || c === "\t";
export const nameOf = (c: string) => (c === "\n" ? "Enter" : c === " " ? "a space" : c);

/** One reading. `old` is what the variable held before, `failed` tells whether an earlier reading went wrong. */
export function readOne(way: Way, input: string, at: number, old: string, failed: boolean): Reading {
  const pieces: Piece[] = [];
  const take = (to: number, kind: Piece["to"]) => { if (to > at) pieces.push({ text: input.slice(at, to), to: kind }); at = to; };
  const end = (value: string, say: string, more: Partial<Reading> = {}): Reading => ({ at, value, failed: false, waits: false, pieces, say, ...more });
  if (failed) return end(old, "An earlier reading failed, so std::cin does nothing here. The variable keeps its old value.", { failed: true });
  if (way !== "line") { let i = at; while (isBlank(input[i])) i++; take(i, "thrown"); }
  if (at >= input.length) return end(old, "Nothing is left in the input. The program waits until somebody types more.", { waits: true });
  if (way === "line" || way === "ws line") {
    const stop = input.indexOf("\n", at), value = input.slice(at, stop);
    take(stop, "value"); take(stop + 1, "thrown");
    return end(value, value ? "It takes everything up to Enter, with the spaces. Enter itself is thrown away." : "The very next character is Enter. So the line is already over, and the text is empty.");
  }
  if (way === "char") { const c = input[at]; take(at + 1, "value"); return end(c, "A char takes exactly one character."); }
  const rest = input.slice(at);
  if (way === "std::string") { const word = rest.match(/^\S+/)![0]; take(at + word.length, "value"); return end(word, "A text takes everything up to the next space or Enter: one word."); }
  const found = rest.match(way === "int" ? /^[+-]?\d*/ : /^[+-]?(?:(?=\.?\d)\d*\.?\d*(?:[eE][+-]?\d*)?|\.)?/)![0];
  const good = way === "int" ? /\d/.test(found) : /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(found);
  if (!good) { take(at + found.length, "thrown"); return end("0", `${nameOf(input[at] ?? "")} cannot be part of ${way === "int" ? "a whole number" : "a number"} here. The reading fails, and the variable becomes 0.`, { failed: true }); }
  take(at + found.length, "value");
  const n = Number(found), next = nameOf(input[at]);
  if (way === "int" && (n > 2147483647 || n < -2147483648)) return end(n > 0 ? "2147483647" : "-2147483648", "The number is too big for an int. The reading fails, and the variable gets the limit of int.", { failed: true });
  if (!Number.isFinite(n)) return end(n > 0 ? "1.79769e+308" : "-1.79769e+308", "The number is too big for a double. The reading fails, and the variable gets the limit of double.", { failed: true });
  return end(way === "int" ? String(n || 0) : plainText(n), `The number ends where ${next} begins. ${next[0].toUpperCase() + next.slice(1)} stays in the input.`);
}
/** Two readings, one after the other. The second begins where the first stopped. */
export function readTwo(ways: readonly [Way, Way], input: string, old: readonly [string, string]) {
  const a = readOne(ways[0], input, 0, old[0], false);
  const b: Reading = a.waits ? { at: a.at, value: old[1], failed: false, waits: true, pieces: [], say: "The program has not come this far. It still waits." } : readOne(ways[1], input, a.at, old[1], a.failed);
  return [a, b] as const;
}
export const firstValue = (k: Kind) => ({ int: "-1", double: "-1", "std::string": "none", char: "-" })[k];

/** The typed characters, in groups that say where each one went. */
function Groups({ names, reads, input }: { names: readonly [string, string]; reads: readonly [Reading, Reading]; input: string }) {
  const groups = [...reads.flatMap((r, i) => r.pieces.map((p) => ({ text: p.text, to: p.to === "value" ? names[i] : "thrown away", on: p.to === "value" }))), { text: input.slice(reads[1].at), to: "still waiting", on: false }].filter((g) => g.text);
  return (
    <ul className="cppt-groups" aria-label="Where every character went">
      {groups.map((g, i) => <li key={i} className={g.on ? "on" : g.to === "still waiting" ? "left" : ""}><span className="queue" role="img" aria-label={[...g.text].map(nameOf).join(", ")}>{[...g.text].map((c, k) => <Flap key={k} text={c === "\n" ? "↵" : c === " " ? "␣" : c} />)}</span><small>{g.to}</small></li>)}
    </ul>
  );
}
const typable = (s: string) => s.replace(/[^ -~]/g, "");
const showValue = (v: string) => (v === "" ? "(empty)" : v);

const INPUT_GOALS = [
  ["both", "Fill both variables from one line."],
  ["point", "Let an int stop at a decimal point."],
  ["glue", "Fill both variables from one line without any space in it."],
  ["fail", "Make the first reading fail. What happens to the second one?"],
] as const;
export function inputGoals(kinds: readonly [Kind, Kind], typed: string) {
  const input = typed + "\n", [a, b] = readTwo(kinds, input, [firstValue(kinds[0]), firstValue(kinds[1])]);
  const both = [a, b].every((r) => !r.failed && !r.waits);
  return [both && "both", both && !typed.includes(" ") && "glue", ((kinds[0] === "int" && !a.failed && input[a.at] === ".") || (kinds[1] === "int" && both && input[b.at] === ".")) && "point", a.failed && "fail"].filter((g): g is string => !!g);
}

export function InputLabCpp() {
  const [kinds, setKinds] = useState<[Kind, Kind]>(["int", "int"]);
  const [typed, setTyped] = useState("4");
  const [won, setWon] = useState(new Set<string>());
  const input = typed + "\n", reads = readTwo(kinds, input, [firstValue(kinds[0]), firstValue(kinds[1])]);
  const change = (k: [Kind, Kind], t: string) => { setKinds(k); setTyped(t); setWon((w) => new Set([...w, ...inputGoals(k, t)])); };
  const names = ["first", "second"] as const;
  const start = (k: Kind) => ({ int: "-1", double: "-1.0", "std::string": '"none"', char: "'-'" })[k];
  return (
    <section className="box turn lab" aria-label="Who takes which character?">
      <div className="head"><span>Who takes which character?</span>{count(won, INPUT_GOALS)}</div>
      <div className="pad">
        {names.map((n, i) => <div key={n} className="line"><select className="cppt-kind" aria-label={`Type of ${n}`} value={kinds[i]} onChange={(e) => change((i ? [kinds[0], e.target.value] : [e.target.value, kinds[1]]) as [Kind, Kind], typed)}>{KINDS.map((k) => <option key={k}>{k}</option>)}</select><span>{n} = {start(kinds[i])};</span></div>)}
        <div className="line"><span>std::cin &gt;&gt; first &gt;&gt; second;</span></div>
        <p className="cppt-gap"><label>The operator types <input type="text" className="mono long" value={typed} maxLength={14} autoComplete="off" spellCheck={false} onChange={(e) => change(kinds, typable(e.target.value))} /></label> and presses Enter.</p>
        <Groups names={names} reads={reads} input={input} />
        <div className="two-places">{names.map((n, i) => <div key={n}><span className="mono">{n}</span><Flap text={showValue(reads[i].value)} /></div>)}</div>
        <p className="lab-says" aria-live="polite"><b>first:</b> {reads[0].say} <b>second:</b> {reads[1].say}</p>
        <Goals items={INPUT_GOALS} won={won} />
      </div>
    </section>
  );
}

const SECOND = [["std::string", "std::cin >> note;"], ["line", "std::getline(std::cin, note);"], ["ws line", "std::getline(std::cin >> std::ws, note);"]] as const;
type Second = (typeof SECOND)[number][0];
const LINE_GOALS = [
  ["empty", "A note was typed, but the program stores an empty text."],
  ["word", "Only the first word of a longer note arrives."],
  ["full", "The whole note arrives, with every space inside it."],
  ["kg", "Something from the first line lands in the note."],
  ["wait", "Type no note at all, and make the program wait for one."],
] as const;
export function lineGoals(way: Second, one: string, two: string) {
  const [a, b] = readTwo(["int", way], `${one}\n${two}\n`, ["0", ""]), note = two.trim();
  if (a.failed || a.waits) return [];
  return [!b.waits && b.value === "" && note && "empty", way === "std::string" && note.includes(" ") && b.value === note.split(" ")[0] && one.trim() === a.value && "word", b.value === note && note.includes(" ") && "full", one.slice(a.at).trim() && b.value.trim() && one.slice(a.at).includes(b.value.trim()) && "kg", b.waits && way === "ws line" && !note && "wait"].filter((g): g is string => !!g);
}

export function LineLabCpp() {
  const [way, setWay] = useState<Second>("std::string");
  const [text, setText] = useState<[string, string]>(["4", "Door is slow"]);
  const [won, setWon] = useState(new Set<string>());
  const input = `${text[0]}\n${text[1]}\n`, reads = readTwo(["int", way], input, ["0", ""]);
  const change = (w: Second, t: [string, string]) => { setWay(w); setText(t); setWon((s) => new Set([...s, ...lineGoals(w, t[0], t[1])])); };
  return (
    <section className="box turn lab" aria-label="Where does the note go?">
      <div className="head"><span>Where does the note go?</span>{count(won, LINE_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="codeview cppt-code"><code>{`int car = 0;\nstd::string note = "";\nstd::cin >> car;\n${SECOND.find(([k]) => k === way)![1]}`}</code></pre>
        <p className="cppt-gap">Choose the last line:</p>
        <div className="row" role="group" aria-label="The last line of the program">{SECOND.map(([k, code]) => <button key={k} type="button" className="btn mono cppt-pick" aria-pressed={k === way} onClick={() => change(k, text)}>{code}</button>)}</div>
        <div className="settings cppt-gap">{["Line 1 that is typed", "Line 2 that is typed"].map((l, i) => <label key={l}>{l} <input type="text" className="mono long" value={text[i]} maxLength={i ? 16 : 8} autoComplete="off" spellCheck={false} onChange={(e) => change(way, text.map((t, k) => (k === i ? typable(e.target.value) : t)) as [string, string])} /></label>)}</div>
        <Groups names={["car", "note"]} reads={reads} input={input} />
        <div className="two-places"><div><span className="mono">car</span><Flap text={reads[0].value} /></div><div><span className="mono">note</span><Flap text={showValue(reads[1].value)} /></div></div>
        <p className="lab-says" aria-live="polite"><b>car:</b> {reads[0].say} <b>note:</b> {reads[1].say}</p>
        <Goals items={LINE_GOALS} won={won} />
      </div>
    </section>
  );
}
