"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "Scripts that others can use". The rules are exported, so they can be tested. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, ids: (string | false)[]) => set((w) => new Set([...w, ...ids.filter((x): x is string => !!x)]));

/* ---------- functions: which word becomes $1? ---------- */
export const CALL_WORDS = ["Bo", '"Ines K"', "Ines K", '""'] as const;
export const CALL_SHOW = 'echo "$#:[$1][$2]"';
/** The arguments that a function gets from the words typed after its name. */
export function argsOf(words: readonly string[]) {
  return words.flatMap((w) => (w.startsWith('"') ? [w.slice(1, -1)] : w.split(" ")));
}
export const callOutput = (words: readonly string[]) => { const a = argsOf(words); return `${a.length}:[${a[0] ?? ""}][${a[1] ?? ""}]`; };
const CALL_GOALS = [["two", "Give the function exactly two arguments with one click."], ["space", "Make $1 hold a name with a space."], ["empty", "Make $# count an argument that is empty."]] as const;

export function CallLabSh() {
  const [words, setWords] = useState<string[]>([]);
  const [won, setWon] = useState<Won>(new Set());
  const change = (w: string[]) => {
    setWords(w);
    const a = argsOf(w);
    add(setWon, [w.length === 1 && a.length === 2 && "two", !!a[0]?.includes(" ") && "space", a.includes("") && "empty"]);
  };
  return (
    <section className="box turn lab" aria-label="Call the function">
      <div className="head"><span>Call the function</span>{count(won, CALL_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The function <code>show</code> contains one line: <code>{CALL_SHOW}</code>. Add words to its call, and watch what arrives.</p>
        <div className="row" role="group" aria-label="Add a word to the call">{CALL_WORDS.map((w) => <button key={w} type="button" className="btn mono" disabled={words.length >= 4} onClick={() => change([...words, w])}>{w}</button>)}<button type="button" className="btn" disabled={!words.length} onClick={() => change([])}>Start again</button></div>
        <pre tabIndex={0} className="codeview"><code>{["show", ...words].join(" ")}</code></pre>
        <p className="lab-says" aria-live="polite">It prints <code>{callOutput(words)}</code></p>
        <Goals items={CALL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- functions: printing against returning ---------- */
export const BODIES = ["echo only", "return only", "echo and return"] as const;
export const CALLERS = ["ask", "x=$(ask)", "if ask; then echo yes; fi"] as const;
export type Body = (typeof BODIES)[number];
export type Caller = (typeof CALLERS)[number];
export const bodyCode = (b: Body) => [b !== "return only" && 'echo "7"', b !== "echo only" && "return 1"].filter((x): x is string => !!x);
/** What the screen shows, what x holds and what $? is after the caller line. */
export function callResult(b: Body, c: Caller) {
  const out = b === "return only" ? "" : "7";
  const status = b === "echo only" ? 0 : 1;
  if (c === "ask") return { screen: out, x: "", status };
  if (c === "x=$(ask)") return { screen: "", x: out, status };
  return { screen: status === 0 ? [out, "yes"].filter(Boolean).join("\n") : out, x: "", status: 0 };
}
const RETURN_GOALS = [["caught", "Catch a printed value in x."], ["silent", "Get a status of 1 with nothing on the screen."], ["yes", "Make the if say yes."]] as const;

export function ReturnLabSh() {
  const [body, setBody] = useState<Body>("echo only");
  const [caller, setCaller] = useState<Caller>("ask");
  const [won, setWon] = useState<Won>(new Set());
  const r = callResult(body, caller);
  const change = (b: Body, c: Caller) => {
    setBody(b); setCaller(c);
    const n = callResult(b, c);
    add(setWon, [n.x !== "" && "caught", n.status === 1 && n.screen === "" && "silent", n.screen.endsWith("yes") && "yes"]);
  };
  return (
    <section className="box turn lab" aria-label="Print it or return it">
      <div className="head"><span>Print it or return it</span>{count(won, RETURN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what the function does, and how the script calls it.</p>
        <div className="tabs" role="group" aria-label="The body">{BODIES.map((b) => <button key={b} type="button" aria-pressed={b === body} onClick={() => change(b, caller)}>{b}</button>)}</div>
        <div className="tabs" role="group" aria-label="The call">{CALLERS.map((c) => <button key={c} type="button" className="mono" aria-pressed={c === caller} onClick={() => change(body, c)}>{c}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{`ask() {\n${bodyCode(body).map((l) => `  ${l}`).join("\n")}\n}\n${caller}`}</code></pre>
        <p className="lab-says" aria-live="polite">{`On the screen: ${r.screen ? r.screen.replace("\n", ", then ") : "nothing"}. x holds: ${r.x || "nothing"}. Afterwards $? is ${r.status}.`}{caller.startsWith("if") && " That status belongs to the whole if, not to ask."}</p>
        <Goals items={RETURN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- permissions: nine letters ---------- */
export const WHO = ["owner", "group", "others"] as const;
const RIGHTS = ["r", "w", "x"] as const;
/** The nine letters of ls -l for a mode such as 0o640. */
export const letters = (mode: number) => Array.from({ length: 9 }, (_, i) => (mode & (0o400 >> i) ? RIGHTS[i % 3] : "-")).join("");
export const digits = (mode: number) => mode.toString(8).padStart(3, "0");
/** What the owner of a script can do with it. */
export function owner(mode: number) {
  const r = !!(mode & 0o400), x = !!(mode & 0o100);
  return { read: r, direct: r && x, withBash: r };
}
const PERM_GOALS = [["private", "Only the owner may read and write. Nobody may do anything else."], ["shared", "Everybody may read and run, only the owner may change."], ["bashonly", "bash x.sh works, but ./x.sh does not."]] as const;

export function PermLabSh() {
  const [mode, setMode] = useState(0o664);
  const [won, setWon] = useState<Won>(new Set());
  const can = owner(mode);
  const flip = (bit: number) => {
    const m = mode ^ bit;
    setMode(m);
    const o = owner(m);
    add(setWon, [m === 0o600 && "private", m === 0o755 && "shared", o.withBash && !o.direct && "bashonly"]);
  };
  return (
    <section className="box turn lab" aria-label="Set the permissions">
      <div className="head"><span>Set the permissions</span>{count(won, PERM_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Nine switches for the file <code>x.sh</code>. Press one to give or take a right.</p>
        {WHO.map((w, g) => (
          <div key={w} className="row shs-row" role="group" aria-label={`Rights of the ${w}`}><span className="shs-who">{w}</span>{RIGHTS.map((l, i) => { const bit = 0o400 >> (g * 3 + i); return <button key={l} type="button" className="btn mono shs-bit" aria-pressed={!!(mode & bit)} aria-label={`${w} ${l}`} onClick={() => flip(bit)}>{mode & bit ? l : "-"}</button>; })}<span className="mono">{digits(mode)[g]}</span></div>
        ))}
        <pre tabIndex={0} className="codeview"><code>{`chmod ${digits(mode)} x.sh\n-${letters(mode)}  x.sh`}</code></pre>
        <p className="lab-says" aria-live="polite">{`For the owner: reading it ${can.read ? "works" : "is refused"}, ./x.sh ${can.direct ? "works" : "is refused"}, bash x.sh ${can.withBash ? "works" : "is refused"}.`}</p>
        <Goals items={PERM_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- set -e: does the script stop here? ---------- */
export const STOPS = [
  { line: "false", stops: true, why: "A command fails and nobody looks at it. set -e ends the script." },
  { line: "false || echo handled", stops: false, why: "The || deals with the failure." },
  { line: "false && echo yes", stops: false, why: "A command before && is being tested." },
  { line: "if false; then echo yes; fi", stops: false, why: "An if condition is allowed to fail." },
  { line: "! true", stops: false, why: "A status turned round with ! is not counted." },
  { line: "false | true", stops: false, why: "A pipe has the status of its last command, and true succeeds." },
  { line: "true | false", stops: true, why: "The last command of the pipe fails, so the pipe fails." },
  { line: 'echo "$(false)"', stops: false, why: "The status of the line is the status of echo, which works." },
  { line: "x=$(false)", stops: true, why: "An assignment alone has the status of the command inside $( )." },
] as const;
export const stopScript = (line: string) => `set -e\n${line}\necho "after"`;

export function StopLabSh() {
  const [i, setI] = useState(0);
  const [said, setSaid] = useState<boolean | null>(null);
  const [won, setWon] = useState(new Set<number>());
  const c = STOPS[i];
  const guess = (stops: boolean) => {
    setSaid(stops);
    if (stops === c.stops) setWon((w) => new Set(w).add(i));
  };
  const next = () => { setI((i + 1) % STOPS.length); setSaid(null); };
  return (
    <section className="box turn lab" aria-label="Does set -e stop here?">
      <div className="head"><span>Does set -e stop here?</span><small className="muted">{won.size} of {STOPS.length} right</small></div>
      <div className="pad">
        <p className="lead-in">Line {i + 1} of {STOPS.length}. Is the word <code>after</code> printed, or does the script end before it? (<code>false</code> always fails, <code>true</code> always works.)</p>
        <pre tabIndex={0} className="codeview"><code>{stopScript(c.line)}</code></pre>
        <div className="row" role="group" aria-label="Your guess"><button type="button" className="btn" aria-pressed={said === true} onClick={() => guess(true)}>The script stops</button><button type="button" className="btn" aria-pressed={said === false} onClick={() => guess(false)}>after is printed</button></div>
        <p className="lab-says" aria-live="polite">{said === null ? "Make your guess." : `${said === c.stops ? "Right." : "Not this time."} ${c.why}`}</p>
        <button type="button" className="btn" onClick={next}>Next line</button>
      </div>
    </section>
  );
}

/* ---------- bash -x: what did ls really get? ---------- */
export const NAMES = ["notes.tmp", "my notes.tmp", "*.tmp", ""] as const;
export type Name = (typeof NAMES)[number];
/** The files of the practice folder `old`, in the order of ls. */
export const OLD_FILES = ["my notes.tmp", "notes.tmp", "report-2023.txt", "report-2024.txt"];
export const xrayScript = (name: Name, quoted: boolean) => `name='${name}'\nset -x\nls ${quoted ? '"$name"' : "$name"}`;
const q = (w: string) => (w === "" || /[\s*]/.test(w) ? `'${w}'` : w);
/** The trace line and the output of the script above, run inside `old`. */
export function xray(name: Name, quoted: boolean) {
  const matches = OLD_FILES.filter((f) => f.endsWith(".tmp"));
  const words: string[] = quoted ? [name] : name === "*.tmp" ? matches : name.split(" ").filter(Boolean);
  const found = words.filter((w) => OLD_FILES.includes(w)).sort((a, b) => OLD_FILES.indexOf(a) - OLD_FILES.indexOf(b));
  const errors = words.filter((w) => !OLD_FILES.includes(w)).map((w) => `ls: cannot access '${w}': No such file or directory`);
  return { trace: ["+ ls", ...words.map(q)].join(" "), output: [...errors, ...(words.length ? found : OLD_FILES)] };
}
const XRAY_GOALS = [["split", "Make one file name fall into two words."], ["vanish", "Make the name disappear from the command completely."], ["star", "Let Bash turn a star into file names."]] as const;

export function XRayLabSh() {
  const [name, setName] = useState<Name>("notes.tmp");
  const [quoted, setQuoted] = useState(true);
  const [won, setWon] = useState<Won>(new Set());
  const r = xray(name, quoted);
  const change = (n: Name, k: boolean) => {
    setName(n); setQuoted(k);
    add(setWon, [!k && n === "my notes.tmp" && "split", !k && n === "" && "vanish", !k && n === "*.tmp" && "star"]);
  };
  return (
    <section className="box turn lab" aria-label="Look through the trace">
      <div className="head"><span>Look through the trace</span>{count(won, XRAY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">You are in the folder <code>old</code>. It holds {OLD_FILES.map((f, i) => <span key={f}>{i ? ", " : ""}<code>{f}</code></span>)}. Choose the value and the quotes.</p>
        <div className="tabs" role="group" aria-label="The value of name">{NAMES.map((n) => <button key={n} type="button" className="mono" aria-pressed={n === name} onClick={() => change(n, quoted)}>{`'${n}'`}</button>)}</div>
        <div className="tabs" role="group" aria-label="Quotes around $name"><button type="button" aria-pressed={quoted} onClick={() => change(name, true)}>with quotes</button><button type="button" aria-pressed={!quoted} onClick={() => change(name, false)}>without quotes</button></div>
        <pre tabIndex={0} className="codeview"><code>{xrayScript(name, quoted)}</code></pre>
        <pre tabIndex={0} className="out" aria-live="polite"><code>{[r.trace, ...r.output].join("\n")}</code></pre>
        <Goals items={XRAY_GOALS} won={won} />
      </div>
    </section>
  );
}
