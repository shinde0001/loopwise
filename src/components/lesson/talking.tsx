"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { Workbench } from "../Workbench";
import { useLesson } from "./context";
import { count, Goals } from "./start";

/* Interactive parts for the module "Talking to users". The rules are exported, so they can be tested against real C. */

/** A program that reads input: the same workbench as <Code>, with the box for the input. */
export function Talk({ name, title }: { name: string; title: string }) {
  const { view } = useLesson();
  const p = name === "example" ? view.example : view.demos[name];
  return <Workbench title={title} language={view.ref.language} start={p.code} stdin={p.stdin} showInput draftKey={`draft/${view.ref.language}/${view.ref.level}/${view.ref.lesson}/code-${name}`} />;
}

/* ---------- printf: how a number is put on the paper ---------- */
export const VALUES = [
  { text: "42", type: "int" }, { text: "5", type: "int" }, { text: "-7", type: "int" }, { text: "1999", type: "int" },
  { text: "19.5", type: "double" }, { text: "1234.567", type: "double" }, { text: "-0.75", type: "double" },
] as const;
export const SIDES = ["right", "left", "zeros"] as const;
export type Side = (typeof SIDES)[number];
export interface Form { value: (typeof VALUES)[number]; width: number; side: Side; digits: number | null }
/** The seat that printf gets, and the signs that it writes. Width 0 and digits null mean: not given. */
export function format({ value, width, side, digits }: Form) {
  const real = value.type === "double";
  const code = `%${width ? { right: "", left: "-", zeros: "0" }[side] + width : ""}${real && digits !== null ? `.${digits}` : ""}${real ? "f" : "d"}`;
  const body = real ? Number(value.text).toFixed(digits ?? 6) : value.text;
  const shows = side === "left" ? body.padEnd(width) : side === "right" ? body.padStart(width)
    : body[0] === "-" ? "-" + body.slice(1).padStart(width - 1, "0") : body.padStart(width, "0");
  return { code, body, shows };
}
const FORMAT_GOALS = [["six", "Put 42 at the right end of a field that is 6 wide."], ["clock", "Show 5 as 05, like the minutes of a clock."], ["price", "Show 19.5 as 19.50."], ["out", "Give a number a field that is too narrow. What does printf do?"]] as const;
const SIDE_SAY: Record<Side, string> = { right: "right, with spaces", left: "left, with spaces", zeros: "right, with zeros" };

export function FormatLab() {
  const [f, setF] = useState<Form>({ value: VALUES[0], width: 0, side: "right", digits: null });
  const [won, setWon] = useState(new Set<string>());
  const r = format(f);
  const change = (part: Partial<Form>) => {
    const next = { ...f, ...part }, n = format(next);
    setF(next);
    const goal = [n.shows === "    42" && "six", n.shows === "05" && "clock", n.shows === "19.50" && "price", next.width > 0 && n.body.length > next.width && "out"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const real = f.value.type === "double";
  const free = f.width - r.body.length;
  const say = !f.width ? `No width is given, so the number takes only the room that it needs: ${r.body.length} ${r.body.length === 1 ? "sign" : "signs"}.`
    : free < 0 ? `The number needs ${r.body.length} signs, and the field has only ${f.width}. printf never cuts off a number. It writes all of it, and the column is pushed to the side.`
    : free === 0 ? `The number needs ${r.body.length} ${r.body.length === 1 ? "sign" : "signs"}. It fills the field exactly.`
    : `The number needs ${r.body.length} ${r.body.length === 1 ? "sign" : "signs"}, and the field is ${f.width} wide. printf fills ${free} ${free === 1 ? "place" : "places"} with ${f.side === "zeros" ? "zeros" : "spaces"}.`;
  return (
    <section className="box turn lab" aria-label="Format lab">
      <div className="head"><span>Format lab</span>{count(won, FORMAT_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The value <select value={f.value.text} onChange={(e) => change({ value: VALUES.find((v) => v.text === e.target.value)! })}>{VALUES.map((v) => <option key={v.text} value={v.text}>{v.text} ({v.type})</option>)}</select></label>
          <label>The width <select value={f.width} onChange={(e) => change({ width: Number(e.target.value) })}>{Array.from({ length: 13 }, (_, i) => <option key={i} value={i}>{i || "none"}</option>)}</select></label>
          <label>The side <select value={f.side} disabled={!f.width} onChange={(e) => change({ side: e.target.value as Side })}>{SIDES.map((s) => <option key={s} value={s}>{SIDE_SAY[s]}</option>)}</select></label>
          <label>After the point <select value={f.digits ?? ""} disabled={!real} onChange={(e) => change({ digits: e.target.value === "" ? null : Number(e.target.value) })}><option value="">not given</option>{[0, 1, 2, 3, 4].map((d) => <option key={d} value={d}>{d} {d === 1 ? "digit" : "digits"}</option>)}</select></label>
        </div>
        <p className="build mono">printf(&quot;<b>{r.code}</b>&quot;, value);</p>
        <div className="paper" role="img" aria-label={`On the paper: ${r.shows.replaceAll(" ", " space ")}`}>{[...r.shows].map((c, i) => <Flap key={i} text={c} className={i >= r.shows.trimEnd().length || i < r.shows.length - r.shows.trimStart().length ? "blank" : ""} />)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={FORMAT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- scanf: one seat takes signs out of the queue, one after the other ---------- */
export const SEATS = ["%d", "%c", " %c"] as const;
export type Seat = (typeof SEATS)[number];
export interface Move { at: number; hand: string; say: string; done?: true }
export interface Scan {
  moves: Move[];
  /** What scanf gives back for this one seat: 1, 0, or -1 when the input is over. */
  got: 1 | 0 | -1;
  value: number | null;
  /** The position of the first sign that stays in the queue. */
  at: number;
}
const blank = (c: string | undefined) => c === " " || c === "\n" || c === "\t";
export const signName = (c: string) => (c === "\n" ? "Enter" : c === " " ? "a space" : c === "\t" ? "a tab" : c);
export function scan(seat: Seat, input: string, from = 0): Scan {
  const moves: Move[] = [];
  let at = from, hand = "";
  const end = (got: Scan["got"], value: number | null = null): Scan => ({ moves, got, value, at });
  if (seat !== "%c") while (blank(input[at])) { at++; moves.push({ at, hand, say: `${input[at - 1] === "\n" ? "Enter" : "A space"} comes first. ${seat} throws it away and looks at the next sign.` }); }
  if (at >= input.length) return end(-1);
  if (seat !== "%d") {
    const c = input[at++];
    moves.push({ at, hand: c, done: true, say: `The seat takes exactly one sign, whatever it is. Here it is ${signName(c)}, number ${c.charCodeAt(0)}.` });
    return end(1, c.charCodeAt(0));
  }
  if (/[+-]/.test(input[at])) { hand = input[at++]; moves.push({ at, hand, say: `${hand} may stand in front of a number. It goes into the hand.` }); }
  while (/\d/.test(input[at] ?? "")) { hand += input[at++]; moves.push({ at, hand, say: `${input[at - 1]} is a digit. The hand now holds ${hand}.` }); }
  const next = input[at] === undefined ? "Nothing more" : input[at] === " " ? "A space" : signName(input[at]);
  if (!/\d/.test(hand)) {
    moves.push({ at, hand: "", done: true, say: `${next} cannot be part of a whole number. scanf gives up, and stores nothing. ${next} stays in the queue.` });
    return end(0);
  }
  const n = Number(hand), fits = n >= -2147483648 && n <= 2147483647;
  moves.push({ at, hand: "", done: true, say: `${next} is not a digit, so the number is complete. ${next} stays in the queue. ${fits ? `${n} goes into the place in memory.` : "But the number is too big for an int, and C does not say what is stored now."}` });
  return end(1, fits ? n : null);
}

/** Every move of two scanf lines with %d, and where the reading stops. */
export function twoNumbers(input: string) {
  const first = scan("%d", input);
  const one = first.moves.map((m) => ({ ...m, line: 0 }));
  if (first.got < 0) return { moves: one, calls: [first] };
  const second = scan("%d", input, first.at);
  return { moves: [...one, ...second.moves.map((m) => ({ ...m, line: 1 }))], calls: [first, second] };
}
const Tiles = ({ text, at }: { text: string; at: number }) => (
  <div className="queue" role="img" aria-label={at < text.length ? `In the queue: ${[...text.slice(at)].map(signName).join(", ")}` : "The queue is empty"}>
    {text ? [...text].map((c, i) => <Flap key={i} text={c === "\n" ? "↵" : c} className={i < at ? "eaten" : i === at ? "next" : ""} />) : <span className="muted small">The queue is empty.</span>}
  </div>
);
const QUEUE_GOALS = [["line", "Type two numbers on one line. Both scanf lines must get one."], ["spaces", "Type some spaces in front of a number. It must still arrive."], ["stuck", "Make something other than Enter stay in the queue at the end."]] as const;
const asCode = ["scanf(\"%d\", &amount);", "scanf(\"%d\", &machine);"];

export function QueueLab() {
  const [typed, setTyped] = useState("80 7");
  const [queue, setQueue] = useState("");
  const [n, setN] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const { moves, calls } = twoNumbers(queue);
  const now = moves[n - 1];
  const at = now?.at ?? 0;
  const finished = calls.length === 2 && calls[1].got >= 0 && n === moves.length;
  const waits = !finished && n === moves.length;
  const line = finished ? -1 : now ? (now.done ? now.line + 1 : now.line) : 0;
  const value = (i: number) => {
    const c = calls[i];
    if (!c || c.got < 1 || !moves.slice(0, n).some((m) => m.line === i && m.done)) return "0";
    return c.value === null ? "?" : String(c.value);
  };
  const enter = () => { setQueue(queue + typed + "\n"); setTyped(""); };
  const step = () => {
    const after = n + 1;
    setN(after);
    if (after < moves.length || calls.length < 2 || calls[1].got < 0) return;
    const both = calls[0].got === 1 && calls[1].got === 1;
    const goal = [both && !queue.slice(0, calls[1].at).includes("\n") && "line", both && /^ | {2}|\n /.test(queue.slice(0, calls[1].at)) && "spaces", /[^\s]/.test(queue.slice(calls[1].at)) && "stuck"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Input queue">
      <div className="head"><span>The input queue</span>{count(won, QUEUE_GOALS)}</div>
      <div className="pad">
        <div className="calls">{asCode.map((c, i) => <code key={c} className={line === i ? "on" : ""}>{c}</code>)}</div>
        <form className="row" onSubmit={(e) => { e.preventDefault(); if (queue.length + typed.length < 40) enter(); }}>
          <label>You type <input type="text" className="mono long" value={typed} maxLength={14} autoComplete="off" spellCheck={false} onChange={(e) => setTyped(e.target.value.replace(/[^ -~]/g, ""))} /></label>
          <button type="submit" className="btn" disabled={finished || queue.length + typed.length >= 40}>Press Enter</button>
        </form>
        <Tiles text={queue} at={at} />
        <div className="two-places"><div><span className="mono">amount</span><Flap text={value(0)} /></div><div><span className="mono">machine</span><Flap text={value(1)} /></div></div>
        <p className="lab-says" aria-live="polite">{now?.say ?? "Both places hold 0."} {waits && (queue.length >= 39 ? "The queue of this lab is full. Start over." : "The queue is empty, so scanf waits. Type something and press Enter.")}{finished && "Both lines have run."}</p>
        <div className="row"><button type="button" className="btn main" disabled={n >= moves.length} onClick={step}>Read the next sign</button><button type="button" className="btn quiet" onClick={() => { setQueue(""); setN(0); setTyped("80 7"); }}>Start over</button></div>
        <Goals items={QUEUE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Wrong input: what does each scanf report, and what stays behind? ---------- */
export function twoCalls(seats: readonly [Seat, Seat], input: string) {
  const a = scan(seats[0], input), b = scan(seats[1], input, a.at);
  return [{ ...a, from: 0 }, { ...b, from: a.at }] as const;
}
const LEFT_GOALS = [["both", "Make both lines report 1, with a number and the letter B."], ["jam", "Type a word. Both lines with %d must report 0."], ["point", "Use a number with a point, so that the first line reports 1 and the second one 0."], ["enter", "Make %c store the Enter key."]] as const;
const shown = (seat: Seat, c: Scan) => (c.got < 1 ? (seat === "%d" ? "0" : "?") : seat !== "%d" ? (c.value === 10 ? "↵" : c.value === 32 ? "space" : String.fromCharCode(c.value!)) : c.value === null ? "?" : String(c.value));

export function LeftoverLab() {
  const [text, setText] = useState(["50", "20"]);
  const [seats, setSeats] = useState<[Seat, Seat]>(["%d", "%d"]);
  const [won, setWon] = useState(new Set<string>());
  const input = text.map((t) => t + "\n").join("");
  const calls = twoCalls(seats, input);
  const change = (t: string[], s: [Seat, Seat]) => {
    setText(t); setSeats(s);
    const all = t.map((x) => x + "\n").join(""), [a, b] = twoCalls(s, all);
    const numbers = s[0] === "%d" && s[1] === "%d";
    const goal = [s[0] === "%d" && a.got === 1 && s[1] !== "%d" && b.value === 66 && "both", numbers && !a.got && !b.got && /^\s*[A-Za-z]{2}/.test(all) && "jam", numbers && a.got === 1 && !b.got && all[a.at] === "." && "point", [0, 1].some((i) => s[i] === "%c" && [a, b][i].value === 10) && "enter"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const said = (c: Scan) => (c.got === 1 ? "One value was read and stored." : c.got === 0 ? "The next sign did not fit. Nothing was stored." : "The input was over before anything could be read. Nothing was stored.");
  const rest = input.slice(calls[1].at);
  return (
    <section className="box turn lab" aria-label="What stays behind">
      <div className="head"><span>What stays behind?</span>{count(won, LEFT_GOALS)}</div>
      <div className="pad">
        <div className="settings">{["The customer types", "And then"].map((l, i) => <label key={l}>{l} <input type="text" className="mono long" value={text[i]} maxLength={9} autoComplete="off" spellCheck={false} onChange={(e) => change(text.map((t, k) => (k === i ? e.target.value.replace(/[^ -~]/g, "") : t)), seats)} /></label>)}</div>
        {calls.map((c, i) => (
          <div key={i} className="call">
            <p className="mono">result = scanf(&quot;<select aria-label={`The seat in line ${i + 1}`} value={seats[i]} onChange={(e) => change(text, (i ? [seats[0], e.target.value] : [e.target.value, seats[1]]) as [Seat, Seat])}>{SEATS.map((s) => <option key={s} value={s}>{s.replace(" ", " ")}</option>)}</select>&quot;, &amp;{["first", "second"][i]});</p>
            <div className="two-places"><div><span>result</span><Flap text={String(c.got)} /></div><div><span className="mono">{["first", "second"][i]}</span><Flap text={shown(seats[i], c)} /></div></div>
            <p>{said(c)}</p>
          </div>
        ))}
        <p className="lab-says" aria-live="polite">Line 1 reports {calls[0].got}, and line 2 reports {calls[1].got}. {rest ? `In the queue, this stays behind: ${[...rest].map(signName).join(", ")}.` : "The queue is empty."}</p>
        <Tiles text={input} at={calls[1].at} />
        <Goals items={LEFT_GOALS} won={won} />
      </div>
    </section>
  );
}
