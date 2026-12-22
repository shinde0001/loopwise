"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "The preprocessor". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/** Whole numbers with + - * / and parentheses, the way C calculates with int: / cuts off towards zero. */
export function evaluate(text: string): number {
  const t = text.match(/\d+|[-+*/()]/g) ?? [];
  let i = 0;
  const atom = (): number => {
    const x = t[i++];
    if (x === "(") { const v = sum(); i++; return v; }
    if (x === "-") return -atom();
    return Number(x);
  };
  const product = (): number => {
    let v = atom();
    while (t[i] === "*" || t[i] === "/") { const o = t[i++], r = atom(); v = o === "*" ? v * r : Math.trunc(v / r); }
    return v;
  };
  const sum = (): number => {
    let v = product();
    while (t[i] === "+" || t[i] === "-") { const o = t[i++], r = product(); v = o === "+" ? v + r : v - r; }
    return v;
  };
  return sum();
}

/* ---------- Macros: the preprocessor pastes text, and the compiler calculates later ---------- */
export const FEE_BODIES = ["amount * 2 / 100", "(amount) * 2 / 100", "((amount) * 2 / 100)"] as const;
export const FEE_CALLS = [{ before: "", arg: "500" }, { before: "", arg: "1100 - 100" }, { before: "1000 / ", arg: "500" }, { before: "1000 / ", arg: "400 + 100" }] as const;
type Call = (typeof FEE_CALLS)[number];
export const callText = (c: Call) => `${c.before}FEE(${c.arg})`;
/** What the compiler receives: the body, with the argument pasted in place of every amount. */
export const expand = (body: string, c: Call) => c.before + body.replaceAll("amount", c.arg);
/** The fee that the writer of the call had in mind. */
export const meant = (c: Call) => evaluate(expand(FEE_BODIES[2], c));
const MACRO_GOALS = [["bare", "Find a call where amount * 2 / 100 gives a wrong result."], ["inner", "Find a call where parentheses around amount are not enough."], ["safe", "Choose the definition that is right everywhere, and try all four calls with it."]] as const;

export function MacroLab() {
  const [body, setBody] = useState(0);
  const [call, setCall] = useState(1);
  const [did, setDid] = useState<{ body: number; call: number } | null>(null);
  const [safe, setSafe] = useState(new Set<number>());
  const [won, setWon] = useState(new Set<string>());
  const paste = () => {
    const c = FEE_CALLS[call], wrong = evaluate(expand(FEE_BODIES[body], c)) !== meant(c);
    const tried = body === 2 ? new Set(safe).add(call) : safe;
    setDid({ body, call }); setSafe(tried);
    add(setWon, [body === 0 && wrong && "bare", body === 1 && wrong && "inner", tried.size === FEE_CALLS.length && "safe"]);
  };
  const c = did && FEE_CALLS[did.call], text = did && expand(FEE_BODIES[did.body], c!), got = text && evaluate(text), want = c && meant(c);
  return (
    <section className="box turn lab" aria-label="Macro lab">
      <div className="head"><span>Macro lab</span>{count(won, MACRO_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The fee is 2 cents per 100. Choose how the macro is written and where it is used. Then let the preprocessor paste.</p>
        <div className="settings">
          <label>The definition <select className="mono" value={body} onChange={(e) => setBody(Number(e.target.value))}>{FEE_BODIES.map((b, i) => <option key={b} value={i}>{`#define FEE(amount) ${b}`}</option>)}</select></label>
          <label>The call <select className="mono" value={call} onChange={(e) => setCall(Number(e.target.value))}>{FEE_CALLS.map((x, i) => <option key={i} value={i}>{callText(x)}</option>)}</select></label>
        </div>
        <div className="row" style={{ marginTop: "0.9rem" }}><button type="button" className="btn main" onClick={paste}>Paste the text</button></div>
        <pre tabIndex={0} className="out" role="group" aria-label="What the compiler receives">{text ?? " "}</pre>
        <p className="lab-says" aria-live="polite">
          {!did ? "Nothing pasted yet. The compiler never sees the name FEE: it only sees the text that the preprocessor leaves."
            : got === want ? `The compiler calculates ${got}, and ${got} is the right result.${did.body < 2 ? " This time. The same definition can still fail in another call." : ""}`
            : `The compiler calculates ${got}, but the right result is ${want}. ${did.body === 0 ? "Without parentheses, the * and the / of the macro take the parts of the argument that stand next to them." : "The parentheses around amount protect the inside. But nothing holds the whole fee together, so the / in front takes only the first part of it."}`}
        </p>
        <Goals items={MACRO_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Conditional compilation: which lines does the compiler receive? ---------- */
export const BUILD_SOURCE = [
  "int main(void) {",
  "#ifdef DEBUG",
  '    printf("Debug: start\\n");',
  "#endif",
  "#if LEVEL >= 2",
  '    printf("Every detail\\n");',
  "#elif LEVEL == 1",
  '    printf("Short report\\n");',
  "#else",
  '    printf("No report\\n");',
  "#endif",
  "#ifndef DEBUG",
  '    printf("Release build\\n");',
  "#endif",
  "    return 0;",
  "}",
] as const;
export interface Defines { [name: string]: number }

/** Tests one condition after #if or #elif. A name that is not defined counts as 0, like in C. */
function test(cond: string, d: Defines) {
  const m = cond.trim().match(/^(?:defined\s*\(?\s*(\w+)\s*\)?|(\w+)(?:\s*(>=|==|>|<|<=|!=)\s*(\d+))?)$/);
  if (!m) throw new Error(`cannot read: ${cond}`);
  if (m[1]) return m[1] in d;
  const v = /^\d+$/.test(m[2]) ? Number(m[2]) : d[m[2]] ?? 0, n = Number(m[4]);
  return !m[3] ? v !== 0 : { ">=": v >= n, "==": v === n, ">": v > n, "<": v < n, "<=": v <= n, "!=": v !== n }[m[3]]!;
}
/** For every line: does the compiler receive it? Lines with # are always used up by the preprocessor. */
export function keep(lines: readonly string[], d: Defines) {
  const stack: { on: boolean; taken: boolean; outer: boolean }[] = [];
  const now = () => stack.every((s) => s.on);
  return lines.map((line) => {
    const m = line.trim().match(/^#\s*(\w+)\s*(.*)$/);
    if (!m) return now();
    const [, word, rest] = m;
    const outer = now();
    if (word === "ifdef" || word === "ifndef" || word === "if") {
      const on = word === "if" ? test(rest, d) : (rest.trim() in d) === (word === "ifdef");
      stack.push({ on, taken: on, outer });
    } else if (word === "elif" || word === "else") {
      const s = stack.at(-1)!;
      s.on = !s.taken && (word === "else" || test(rest, d));
      s.taken ||= s.on;
    } else if (word === "endif") stack.pop();
    return false;
  });
}
/** What the program prints when it is built with these definitions. */
export const printed = (lines: readonly string[], d: Defines) => {
  const k = keep(lines, d);
  return lines.filter((_, i) => k[i]).map((l) => l.match(/printf\("(.*)\\n"\)/)?.[1]).filter((x): x is string => !!x);
};
export const LEVELS = [null, 0, 1, 2] as const;
const BUILD_GOALS = [["all", "Make a debug build that prints every detail."], ["short", "Get the short report, and no line Release build."], ["zero", "Find a second setting that prints exactly what the start setting prints."]] as const;

export function BuildLab() {
  const [debug, setDebug] = useState(false);
  const [level, setLevel] = useState<(typeof LEVELS)[number]>(null);
  const [won, setWon] = useState(new Set<string>());
  const defs = (dbg: boolean, lv: (typeof LEVELS)[number]): Defines => ({ ...(dbg ? { DEBUG: 1 } : {}), ...(lv === null ? {} : { LEVEL: lv }) });
  const change = (dbg: boolean, lv: (typeof LEVELS)[number]) => {
    setDebug(dbg); setLevel(lv);
    const out = printed(BUILD_SOURCE, defs(dbg, lv)).join("|");
    add(setWon, [dbg && (lv ?? 0) >= 2 && "all", out === "Debug: start|Short report" && "short", (dbg || lv !== null) && out === printed(BUILD_SOURCE, {}).join("|") && "zero"]);
  };
  const d = defs(debug, level), k = keep(BUILD_SOURCE, d), out = printed(BUILD_SOURCE, d);
  const command = ["gcc", debug && "-DDEBUG", level !== null && `-DLEVEL=${level}`, "main.c"].filter(Boolean).join(" ");
  return (
    <section className="box turn lab" aria-label="Build lab">
      <div className="head"><span>Build lab</span>{count(won, BUILD_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the settings on the command line. The struck lines never reach the compiler.</p>
        <div className="settings">
          <label>DEBUG <select className="mono" value={debug ? "on" : "off"} onChange={(e) => change(e.target.value === "on", level)}><option value="off">not defined</option><option value="on">-DDEBUG</option></select></label>
          <label>LEVEL <select className="mono" value={level ?? "none"} onChange={(e) => change(debug, e.target.value === "none" ? null : (Number(e.target.value) as 0 | 1 | 2))}>{LEVELS.map((l) => <option key={l ?? "none"} value={l ?? "none"}>{l === null ? "not defined" : `-DLEVEL=${l}`}</option>)}</select></label>
        </div>
        <p className="build mono">{command}</p>
        <ol className="pp-lines mono" aria-label="main.c, as the preprocessor hands it on">
          {BUILD_SOURCE.map((l, i) => <li key={i} className={k[i] ? "" : l.trim().startsWith("#") ? "directive" : "gone"}>{l}{!k[i] && <span className="sr">{l.trim().startsWith("#") ? " (read by the preprocessor)" : " (removed)"}</span>}</li>)}
        </ol>
        <pre tabIndex={0} className="out" role="group" aria-label="Output">{out.join("\n")}</pre>
        <p className="lab-says" aria-live="polite">
          {`The compiler receives ${k.filter(Boolean).length} of ${BUILD_SOURCE.length} lines.${level === null ? " LEVEL is not defined, so #if counts it as 0." : ""} ${debug ? "-DDEBUG works like #define DEBUG 1 at the top of the file." : "Without -DDEBUG, #ifndef DEBUG is true."}`}
        </p>
        <Goals items={BUILD_GOALS} won={won} />
      </div>
    </section>
  );
}
