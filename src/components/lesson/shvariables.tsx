"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "Variables and input". The rules are exported, so they can be tested. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, ids: (string | false)[]) => set((w) => new Set([...w, ...ids.filter((x): x is string => !!x)]));

/* ---------- name=value: how does Bash read the line? ---------- */
export const ASSIGNS = [
  { line: "name=Ines", value: "Ines", error: "", say: "No spaces around =. Bash stores the text Ines under the name." },
  { line: "name = Ines", value: "", error: "name: command not found", say: "Spaces make three words. The first word is always taken for a command, so Bash looks for a command called name." },
  { line: "name= Ines", value: "", error: "Ines: command not found", say: "name= stores nothing, and only for the command that follows. That command is Ines, and there is none." },
  { line: "name =Ines", value: "", error: "name: command not found", say: "Again the first word is name, so Bash tries to run it." },
  { line: "name=Ines Patel", value: "", error: "Patel: command not found", say: "Bash reads: run the command Patel, and only for it let name be Ines. Nothing stays behind." },
  { line: 'name="Ines Patel"', value: "Ines Patel", error: "", say: "The quotes keep both words together, so the whole text is stored." },
] as const;
const ASSIGN_GOALS = [["store", "Store a text that has a space in it."], ["look", "Find a line that makes Bash look for a command called name."], ["vanish", "Find the line where Ines is taken for a command."]] as const;

export function AssignLabSh() {
  const [at, setAt] = useState<number | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const a = at === null ? null : ASSIGNS[at];
  const run = (i: number) => {
    setAt(i);
    const x = ASSIGNS[i];
    add(setWon, [x.value.includes(" ") && "store", x.error.startsWith("name:") && "look", x.error.startsWith("Ines:") && "vanish"]);
  };
  return (
    <section className="box turn lab" aria-label="How does Bash read this line?">
      <div className="head"><span>How does Bash read this line?</span>{count(won, ASSIGN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each line tries to store something under the name <code>name</code>. Guess what happens, then choose it.</p>
        <div className="sh-choices" role="group" aria-label="Lines">{ASSIGNS.map((x, i) => <button key={x.line} type="button" className="btn" aria-pressed={i === at} onClick={() => run(i)}><code>{x.line}</code></button>)}</div>
        <div aria-live="polite">
          {a && <>
            <p className="small muted">The screen</p>
            <pre tabIndex={0} className="out">{a.error || <span className="none">nothing appears</span>}</pre>
            <p className="small muted">name holds afterwards</p>
            <pre tabIndex={0} className="out">{a.value || <span className="none">nothing</span>}</pre>
            <p className="lab-says">{a.say}</p>
          </>}
        </div>
        <Goals items={ASSIGN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- quotes: how many words does the command get? ---------- */
export const VALUES = [
  { label: "one word", text: "Amara" },
  { label: "two words", text: "Blue Hour" },
  { label: "many spaces", text: "A    B" },
  { label: "a star", text: "*.txt" },
  { label: "empty", text: "" },
] as const;
export const FORMS = ["$title", '"$title"', "'$title'"] as const;
export type Form = (typeof FORMS)[number];
/** The .txt files in the practice folder. */
export const TXT = ["members.txt", "todo.txt", "welcome.txt"];

/** The words that a command receives, when the value is written in this form. */
export function received(value: string, form: Form): string[] {
  if (form === "'$title'") return ["$title"];
  if (form === '"$title"') return [value];
  return value.split(/[ \t\n]+/).filter(Boolean).flatMap((w) => (w === "*.txt" ? TXT : [w]));
}
const QUOTE_GOALS = [["split", "Make one value arrive as two words."], ["whole", "Keep a value with a space as one word."], ["gone", "Make the word disappear completely."], ["literal", "Hand over the dollar sign itself."]] as const;

export function QuoteLabSh() {
  const [v, setV] = useState(0);
  const [form, setForm] = useState<Form>("$title");
  const [won, setWon] = useState<Won>(new Set());
  const value = VALUES[v].text;
  const words = received(value, form);
  const change = (i: number, f: Form) => {
    setV(i); setForm(f);
    const t = VALUES[i].text, w = received(t, f);
    add(setWon, [f === "$title" && t === "Blue Hour" && "split", f === '"$title"' && t.includes(" ") && "whole", w.length === 0 && "gone", f === "'$title'" && "literal"]);
  };
  return (
    <section className="box turn lab" aria-label="How many words arrive?">
      <div className="head"><span>How many words arrive?</span>{count(won, QUOTE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what is stored in <code>title</code>, then how you write it after a command. You are in the practice folder.</p>
        <div className="tabs" role="group" aria-label="Value">{VALUES.map((x, i) => <button key={x.label} type="button" aria-pressed={i === v} onClick={() => change(i, form)}>{x.label}</button>)}</div>
        <div className="tabs" role="group" aria-label="Way of writing it">{FORMS.map((f) => <button key={f} type="button" aria-pressed={f === form} onClick={() => change(v, f)}><code>{f}</code></button>)}</div>
        <pre tabIndex={0} className="out">{`title="${value}"\nls ${form}`}</pre>
        <div aria-live="polite">
          <p className="lab-says">{words.length === 0 ? "ls receives no word at all, as if you had written nothing." : `ls receives ${words.length} ${words.length === 1 ? "word" : "words"}.`}</p>
          <ol className="sh-lines">{words.map((w, i) => <li key={i} className="on">{w || <span className="none">an empty word</span>}</li>)}</ol>
        </div>
        <Goals items={QUOTE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- $( ): run first, then put the answer into the line ---------- */
export const INNERS = [
  { command: "wc -l < members.txt", output: "6\n" },
  { command: "ls books", output: "history.txt\nnovels.txt\nscience.txt\n" },
  { command: "head -n 1 todo.txt", output: "check the backup\n" },
  { command: "pwd", output: "/home/student\n" },
] as const;

/** What $(command) is replaced by, and what echo then prints. */
export function capture(output: string, quoted: boolean) {
  const value = output.replace(/\n+$/, "");
  return { value, screen: (quoted ? value : value.split(/[ \t\n]+/).filter(Boolean).join(" ")) + "\n" };
}
const CAPTURE_GOALS = [["flat", "Get the three file names onto one line."], ["kept", "Keep the three file names on three lines."], ["number", "Catch a number."]] as const;

export function CaptureLabSh() {
  const [at, setAt] = useState(0);
  const [quoted, setQuoted] = useState(true);
  const [step, setStep] = useState(0);
  const [won, setWon] = useState<Won>(new Set());
  const inner = INNERS[at];
  const r = capture(inner.output, quoted);
  const line = `echo ${quoted ? `"$(${inner.command})"` : `$(${inner.command})`}`;
  const next = () => {
    setStep(step + 1);
    if (step === 1) add(setWon, [at === 1 && !quoted && "flat", at === 1 && quoted && "kept", /^\d+$/.test(r.value) && "number"]);
  };
  return (
    <section className="box turn lab" aria-label="Inside first, then outside">
      <div className="head"><span>Inside first, then outside</span>{count(won, CAPTURE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the inner command, with or without quotes around it. Then go through the two steps.</p>
        <div className="tabs" role="group" aria-label="Inner command">{INNERS.map((x, i) => <button key={x.command} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setStep(0); }}><code>{x.command}</code></button>)}</div>
        <div className="row"><label><input type="checkbox" checked={quoted} onChange={(e) => { setQuoted(e.target.checked); setStep(0); }} /> Quotes around <code>$( )</code></label></div>
        <pre tabIndex={0} className="out">{line}</pre>
        <div className="row"><button type="button" className="btn main" disabled={step >= 2} onClick={next}>{step === 0 ? "Run the inner command" : "Run echo"}</button></div>
        <div aria-live="polite">
          {step > 0 && <><p className="small muted">The inner command writes this. Bash catches it and drops the line ends at the very end.</p><pre tabIndex={0} className="out">{r.value}</pre></>}
          {step > 1 && <><p className="small muted">{quoted ? "Inside quotes it stays as it is. The screen:" : "Without quotes Bash cuts it into words, and echo puts one space between them. The screen:"}</p><pre tabIndex={0} className="out">{r.screen}</pre></>}
        </div>
        <Goals items={CAPTURE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- $(( )): whole numbers only ---------- */
export const LEFTS = [7, 17, 100, 135, -7] as const;
export const RIGHTS = [2, 5, 60, 0] as const;
export const OPS = ["+", "-", "*", "/", "%"] as const;
export type Op = (typeof OPS)[number];

/** What $(( a op b )) gives in Bash. Null: Bash stops with "division by 0". */
export function calc(a: number, op: Op, b: number): number | null {
  if ((op === "/" || op === "%") && b === 0) return null;
  const x = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : op === "/" ? Math.trunc(a / b) : a % b;
  return x + 0; // turns -0 into 0
}
const DIVIDE_GOALS = [["cut", "Lose something in a division: the exact answer has a part after the point."], ["rest", "Get a remainder that is not 0."], ["zero", "Ask Bash for something that has no answer."]] as const;

export function DivideLabSh() {
  const [a, setA] = useState<number>(7);
  const [op, setOp] = useState<Op>("+");
  const [b, setB] = useState<number>(2);
  const [won, setWon] = useState<Won>(new Set());
  const change = (x: number, o: Op, y: number) => {
    setA(x); setOp(o); setB(y);
    const r = calc(x, o, y);
    add(setWon, [o === "/" && y !== 0 && x % y !== 0 && "cut", o === "%" && r !== null && r !== 0 && "rest", r === null && "zero"]);
  };
  const r = calc(a, op, b);
  const say = r === null ? "Nobody can divide by 0. Bash writes an error message instead of a number."
    : op === "/" ? (a % b ? `${b} goes into ${a} a whole number of times: ${r}. The rest, ${a % b}, is thrown away.` : `${b} goes into ${a} exactly ${r} times.`)
    : op === "%" ? `This is the rest that is left over when ${a} is divided by ${b}.`
    : "With whole numbers this is ordinary arithmetic.";
  return (
    <section className="box turn lab" aria-label="Whole numbers only">
      <div className="head"><span>Whole numbers only</span>{count(won, DIVIDE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a number, a sign and a second number. Guess the result before you look.</p>
        <div className="tabs" role="group" aria-label="First number">{LEFTS.map((x) => <button key={x} type="button" aria-pressed={x === a} onClick={() => change(x, op, b)}>{x}</button>)}</div>
        <div className="tabs" role="group" aria-label="Sign">{OPS.map((o) => <button key={o} type="button" aria-pressed={o === op} onClick={() => change(a, o, b)}><code>{o}</code></button>)}</div>
        <div className="tabs" role="group" aria-label="Second number">{RIGHTS.map((x) => <button key={x} type="button" aria-pressed={x === b} onClick={() => change(a, op, x)}>{x}</button>)}</div>
        <pre tabIndex={0} className="out" aria-live="polite">{`echo $(( ${a} ${op} ${b} ))\n${r === null ? "division by 0" : r}`}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={DIVIDE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- arguments: which word goes to which number ---------- */
/** Cuts what stands after the script name into words. Only spaces and quotes are understood. */
export function words(text: string): string[] | null {
  if (/[$`\\*?[\]|&;<>()#~{}!]/.test(text)) return null;
  if (!/^(?:[ \t]+|[^ \t"']+|"[^"]*"|'[^']*')*$/.test(text)) return null;
  return (text.match(/(?:[^ \t"']+|"[^"]*"|'[^']*')+/g) ?? []).map((w) => w.replace(/"([^"]*)"|'([^']*)'/g, (_, a, b) => a ?? b));
}
const ARGS_GOALS = [["three", "Hand over three arguments."], ["space", "Make one argument that holds a space."], ["empty", "Hand over an argument that is empty."]] as const;

export function ArgsLabSh() {
  const [text, setText] = useState("Amara Water");
  const [won, setWon] = useState<Won>(new Set());
  const all = words(text);
  const change = (t: string) => {
    setText(t);
    const w = words(t);
    if (w) add(setWon, [w.length === 3 && "three", w.some((x) => x.includes(" ")) && "space", w.includes("") && "empty"]);
  };
  return (
    <section className="box turn lab" aria-label="Which word gets which number?">
      <div className="head"><span>Which word gets which number?</span>{count(won, ARGS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Type what stands after <code>bash card.sh</code>. Use words, spaces and quotes.</p>
        <div className="line"><code>bash card.sh</code><input className="sh-wide" aria-label="Arguments" value={text} spellCheck={false} autoCapitalize="off" onChange={(e) => change(e.target.value)} /></div>
        <div aria-live="polite">
          {all === null ? <p className="lab-says">Finish every quote, and leave out signs such as <code>$</code> and <code>*</code>. This part only knows words and quotes.</p> : <>
            <p className="lab-says">Inside the script, <code>$#</code> is {all.length}.</p>
            <ul className="sh-files">{all.map((w, i) => <li key={i}><b>{i < 9 ? `$${i + 1}` : `\${${i + 1}}`}</b><span>{w === "" ? "empty" : w}</span></li>)}</ul>
          </>}
        </div>
        <Goals items={ARGS_GOALS} won={won} />
      </div>
    </section>
  );
}
