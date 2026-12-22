"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Talking to users" of Python Beginner. The rules are exported, so they can be tested against real Python. */

/** A text the way it is written in Python code. */
export const pyText = (s: string) => `"${s.replaceAll("\\", "\\\\").replaceAll('"', '\\"').replaceAll("\n", "\\n").replaceAll("\t", "\\t")}"`;
const signName = (c: string) => (c === "\n" ? "line end" : c === "\t" ? "tab" : c === " " ? "space" : c);
const spoken = (s: string) => [...s].map(signName).join(" ");
const tile = (c: string) => (c === "\n" ? "↵" : c === "\t" ? "⇥" : c);

/* ---------- print: the gap and the ending ---------- */
export const SEPS = [null, "", "-", ", ", "\t", "\n"] as const;
export const ENDS = [null, "", " ", "!\n", "\n\n"] as const;
export interface PrintSet { sep: string | null; end: string | null }
export const PRINTED = ["Bike", "7", "Robin"] as const;
/** What the two print lines of the lab write. null means: the setting is not given. */
export const labPrint = ({ sep, end }: PrintSet) => PRINTED.join(sep ?? " ") + (end ?? "\n") + "ready\n";
export const printCode = ({ sep, end }: PrintSet) => `print("Bike", 7, "Robin"${sep === null ? "" : `, sep=${pyText(sep)}`}${end === null ? "" : `, end=${pyText(end)}`})\nprint("ready")`;
const PRINT_GOALS = [["dash", "Write Bike-7-Robin, and ready in the next line."], ["one", "Put everything into one line, with a space in every gap."], ["glued", "Glue Robin and ready together."], ["each", "Give every value a line of its own."], ["gap", "Make an empty line above ready."]] as const;
export function printGoals(s: PrintSet) {
  const out = labPrint(s);
  return [out === "Bike-7-Robin\nready\n" && "dash", out === "Bike 7 Robin ready\n" && "one", out.includes("Robinready") && "glued", out === "Bike\n7\nRobin\nready\n" && "each", out.includes("\n\n") && "gap"].filter((x): x is Exclude<typeof x, false> => !!x);
}

export function PrintLabPy() {
  const [s, setS] = useState<PrintSet>({ sep: null, end: null });
  const [won, setWon] = useState(new Set<string>());
  const out = labPrint(s);
  const change = (part: Partial<PrintSet>) => { const next = { ...s, ...part }; setS(next); setWon((w) => new Set([...w, ...printGoals(next)])); };
  const pick = (name: "sep" | "end", list: readonly (string | null)[]) => (
    <label>{name === "sep" ? "The gap, sep" : "The ending, end"} <select value={list.indexOf(s[name])} onChange={(e) => change({ [name]: list[Number(e.target.value)] })}>{list.map((v, i) => <option key={i} value={i}>{v === null ? "not given" : pyText(v)}</option>)}</select></label>
  );
  const sep = s.sep ?? " ", end = s.end ?? "\n";
  return (
    <section className="box turn lab pytalk" aria-label="Gap and ending">
      <div className="head"><span>Gap and ending</span>{count(won, PRINT_GOALS)}</div>
      <div className="pad">
        <div className="settings">{pick("sep", SEPS)}{pick("end", ENDS)}</div>
        <pre tabIndex={0} className="codeview" style={{ marginTop: "1rem" }}><code>{printCode(s)}</code></pre>
        <p className="small muted">Every character that is written, one after another. ↵ is a line end, ⇥ is a tab, an empty tile is a space.</p>
        <div className="paper" role="img" aria-label={`Written: ${spoken(out)}`}>{[...out].map((c, i) => <Flap key={i} text={tile(c)} className={/\s/.test(c) ? "blank" : ""} />)}</div>
        <p className="small muted" style={{ marginTop: "1rem" }}>And this is what you see:</p>
        <pre tabIndex={0} className="out">{out}</pre>
        <p className="lab-says" aria-live="polite">{`Between two values: ${sep ? spoken(sep) : "nothing"}. After the last value: ${end ? spoken(end) : "nothing"}. `}{end.includes("\n") ? "The line is finished, so ready begins a new one." : "The line is not finished, so ready goes on in the same line."}</p>
        <Goals items={PRINT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- input: what arrives, and what int and float make of it ---------- */
/** How Python shows a float, for example 5.0 or 1e-05. */
export function showFloat(n: number) {
  if (Number.isNaN(n)) return "nan";
  if (!Number.isFinite(n)) return n > 0 ? "inf" : "-inf";
  if (Object.is(n, -0)) return "-0.0";
  if (n === 0) return "0.0";
  const [digits, e] = n.toExponential().split("e"), exp = Number(e);
  if (exp < -4 || exp >= 16) return `${digits}e${exp < 0 ? "-" : "+"}${String(Math.abs(exp)).padStart(2, "0")}`;
  const plain = exp < 0 ? (n < 0 ? "-" : "") + "0." + "0".repeat(-exp - 1) + digits.replace(/[-.]/g, "") : String(n);
  return plain.includes(".") ? plain : plain + ".0";
}
const DIGITS = "\\d+(?:_\\d+)*";
const INT = new RegExp(`^[+-]?${DIGITS}$`);
const FLOAT = new RegExp(`^[+-]?(?:(?:${DIGITS}\\.?(?:${DIGITS})?|\\.${DIGITS})(?:e[+-]?${DIGITS})?|inf|infinity|nan)$`, "i");
export type Reading = { ok: true; value: string; twice: string } | { ok: false; error: string };
export type Way = "text" | "int" | "float";
/** The answer after input(), int(input()) or float(input()), and what `a + a` gives then. */
export function readAs(way: Way, typed: string): Reading {
  const quoted = typed.includes("'") && !typed.includes('"') ? `"${typed.replaceAll("\\", "\\\\")}"` : `'${typed.replaceAll("\\", "\\\\").replaceAll("'", "\\'")}'`;
  if (way === "text") return { ok: true, value: quoted, twice: typed + typed };
  const t = typed.trim();
  if (way === "int") {
    if (!INT.test(t)) return { ok: false, error: `ValueError: invalid literal for int() with base 10: ${quoted}` };
    const n = BigInt(t.replace(/^\+/, "").replaceAll("_", "").replace(/^-/, "")) * (t[0] === "-" ? -1n : 1n);
    return { ok: true, value: String(n), twice: String(n + n) };
  }
  if (!FLOAT.test(t)) return { ok: false, error: `ValueError: could not convert string to float: ${quoted}` };
  const bare = t.toLowerCase().replaceAll("_", ""), size = bare.replace(/^[+-]/, "");
  const n = (bare[0] === "-" ? -1 : 1) * (size.startsWith("inf") ? Infinity : size === "nan" ? NaN : Number(size));
  return { ok: true, value: showFloat(n), twice: showFloat(n + n) };
}
const WAYS: { way: Way; code: string }[] = [{ way: "text", code: "a = input()" }, { way: "int", code: "a = int(input())" }, { way: "float", code: "a = float(input())" }];
const INPUT_GOALS = [["add", "Find an answer that all three programs accept."], ["point", "Make float accept an answer that int refuses."], ["refuse", "Make both conversions refuse."], ["zeros", "Type a number that comes out of int with fewer digits."], ["spaces", "Type spaces before a number. Does int mind?"]] as const;
export function inputGoals(typed: string) {
  const i = readAs("int", typed), f = readAs("float", typed);
  return [i.ok && f.ok && "add", !i.ok && f.ok && "point", !i.ok && !f.ok && "refuse", i.ok && /^\s*[+-]?0[\d_]/.test(typed) && "zeros", i.ok && /^ /.test(typed) && "spaces"].filter((x): x is Exclude<typeof x, false> => !!x);
}

export function InputLabPy() {
  const [typed, setTyped] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const send = (t: string) => { setTyped(t); setSent(t); setWon((w) => new Set([...w, ...inputGoals(t)])); };
  const i = sent === null ? null : readAs("int", sent), f = sent === null ? null : readAs("float", sent);
  const say = !i || !f ? "Type an answer and send it, or choose one of the examples."
    : i.ok ? "The text works for all three. Compare the last lines: the first program joins, and the other two add."
    : f.ok ? "This is a number with a decimal point, or a special form of one. float can read it. int accepts only whole numbers."
    : sent === "" ? "The user pressed only Enter. input hands back an empty text, and no number can be made from that."
    : "This text is fine for input. But it is not written like a number in Python, so both conversions stop the program.";
  return (
    <section className="box turn lab wide pytalk" aria-label="One answer, three programs">
      <div className="head"><span>One answer, three programs</span>{count(won, INPUT_GOALS)}</div>
      <div className="pad">
        <form className="row" onSubmit={(e) => { e.preventDefault(); send(typed); }}>
          <label>The answer <input className="mono answer" type="text" maxLength={12} autoComplete="off" spellCheck={false} value={typed} onChange={(e) => setTyped(e.target.value.replace(/[^\x20-\x7e]/g, ""))} /></label>
          <button type="submit" className="btn main">Enter</button>
        </form>
        <div className="row" role="group" aria-label="Examples" style={{ marginTop: "0.7rem" }}>{["45", "2.5", "ninety", "2,5"].map((t) => <button key={t} type="button" className="btn" onClick={() => send(t)}>{t}</button>)}</div>
        <div className="three-ways">
          {WAYS.map(({ way, code }) => {
            const r = sent === null ? null : readAs(way, sent);
            return <div key={way}>
              <pre tabIndex={0} className="codeview"><code>{`${code}\nprint(a + a)`}</code></pre>
              <p className="small">{r?.ok ? <>a is {way === "text" ? "the text" : way === "int" ? "the whole number" : "the number"} <code>{r.value}</code></> : r ? "a gets no value" : "a has no value yet"}</p>
              <pre tabIndex={0} className="out">{r ? (r.ok ? r.twice : r.error) : " "}</pre>
            </div>;
          })}
        </div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={INPUT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- f-strings: one gap and its format ---------- */
export const GAP_VALUES = [
  { name: "customer", code: '"Robin"', kind: "text" }, { name: "typed", code: '"2.5"', kind: "text" }, { name: "bike", code: "7", kind: "int" }, { name: "minutes", code: "130", kind: "int" },
  { name: "price", code: "2.5", kind: "float" }, { name: "total", code: "1234.5", kind: "float" }, { name: "km", code: "3.14159", kind: "float" },
] as const;
export interface Gap { value: (typeof GAP_VALUES)[number]; width: number; align: "" | "<" | ">"; digits: number | null }
/** The gap as it is written, and what Python puts there. Width 0 and digits null mean: not given. The digits stay between 1 and 3, so no value lies exactly between two results. */
export function fillGap({ value, width, align, digits }: Gap) {
  const format = `${width ? align + width : ""}${digits === null ? "" : `.${digits}f`}`;
  const code = `{${value.name}${format && ":" + format}}`;
  if (value.kind === "text" && digits !== null) return { code, shows: null, body: "", error: "ValueError: Unknown format code 'f' for object of type 'str'" };
  const plain = value.kind === "text" ? value.code.slice(1, -1) : value.code;
  const body = digits === null ? plain : Number(plain).toFixed(digits);
  const left = align ? align === "<" : value.kind === "text";
  return { code, body, shows: left ? body.padEnd(width) : body.padStart(width), error: null };
}
const GAP_GOALS = [["price", "Show the price as 2.50."], ["name", "Put Robin at the right end of a field that is 8 wide."], ["both", "Show the total with two digits, at the right end of a field of 10."], ["narrow", "Give a value a field that is too narrow. What does Python do?"], ["refuse", "Find a format that Python refuses."]] as const;
export function gapGoals(g: Gap) {
  const r = fillGap(g);
  return [r.shows === "2.50" && g.value.name === "price" && "price", r.shows === "   Robin" && "name", r.shows === "   1234.50" && "both", !r.error && g.width > 0 && r.body.length > g.width && "narrow", r.error && "refuse"].filter((x): x is "price" | "name" | "both" | "narrow" | "refuse" => !!x);
}

export function GapLabPy() {
  const [g, setG] = useState<Gap>({ value: GAP_VALUES[4], width: 0, align: "", digits: null });
  const [won, setWon] = useState(new Set<string>());
  const r = fillGap(g);
  const change = (part: Partial<Gap>) => { const next = { ...g, ...part }; setG(next); setWon((w) => new Set([...w, ...gapGoals(next)])); };
  const free = g.width - r.body.length, n = r.body.length, characters = (k: number) => `${k} ${k === 1 ? "character" : "characters"}`;
  const say = r.error ? "A format with f is for numbers, and this value is a text. Python stops the program here."
    : !g.width ? `No width is given, so the value takes only the room that it needs: ${characters(n)}.`
    : free < 0 ? `The value needs ${characters(n)}, and the field has only ${g.width}. Python never cuts it off here. The field becomes wider, and a column would be crooked.`
    : free === 0 ? `The value needs ${characters(n)}. It fills the field exactly.`
    : `The value needs ${characters(n)}, and the field has ${g.width}. Python adds ${free} ${free === 1 ? "space" : "spaces"}.${g.align ? "" : g.value.kind === "text" ? " Without an arrow, text goes to the left." : " Without an arrow, numbers go to the right."}`;
  return (
    <section className="box turn lab pytalk" aria-label="Fill the gap">
      <div className="head"><span>Fill the gap</span>{count(won, GAP_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The value <select value={g.value.name} onChange={(e) => change({ value: GAP_VALUES.find((v) => v.name === e.target.value)! })}>{GAP_VALUES.map((v) => <option key={v.name} value={v.name}>{v.name} = {v.code}</option>)}</select></label>
          <label>The width <select value={g.width} onChange={(e) => change({ width: Number(e.target.value) })}>{Array.from({ length: 13 }, (_, i) => <option key={i} value={i}>{i || "not given"}</option>)}</select></label>
          <label>The side <select value={g.align} disabled={!g.width} onChange={(e) => change({ align: e.target.value as Gap["align"] })}><option value="">not given</option><option value="<">&lt; left</option><option value=">">&gt; right</option></select></label>
          <label>After the point <select value={g.digits ?? ""} onChange={(e) => change({ digits: e.target.value === "" ? null : Number(e.target.value) })}><option value="">not given</option>{[1, 2, 3].map((d) => <option key={d} value={d}>.{d}f</option>)}</select></label>
        </div>
        <p className="build mono">print(f&quot;<b>{r.code}</b>&quot;)</p>
        {r.shows === null ? <pre tabIndex={0} className="out">{r.error}</pre>
          : <div className="paper" role="img" aria-label={`Printed: ${spoken(r.shows)}`}>{[...r.shows].map((c, i) => <Flap key={i} text={c} className={c === " " ? "blank" : ""} />)}</div>}
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={GAP_GOALS} won={won} />
      </div>
    </section>
  );
}
