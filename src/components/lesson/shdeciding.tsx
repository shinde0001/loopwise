"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "Decisions". The rules are exported, so they can be tested. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, ids: (string | false)[]) => set((w) => new Set([...w, ...ids.filter((x): x is string => !!x)]));

/* ---------- && and || : who runs? ---------- */
export type Join = "&&" | "||";
/** Which of the commands run, from left to right, and whether the whole line succeeded. */
export function chain(joins: readonly Join[], works: readonly boolean[]) {
  const ran = [true];
  let ok = works[0];
  joins.forEach((j, i) => {
    const run = j === "&&" ? ok : !ok;
    ran.push(run);
    if (run) ok = works[i + 1];
  });
  return { ran, ok };
}
const NAMES = ["A", "B", "C"] as const;
const CHAIN_GOALS = [["both", "Run A and B, but not C."], ["only", "Run A and nothing else."], ["trap", "In A && B || C, make C run although A worked."]] as const;

export function ChainLabSh() {
  const [joins, setJoins] = useState<Join[]>(["&&", "||"]);
  const [works, setWorks] = useState([true, true, true]);
  const [won, setWon] = useState<Won>(new Set());
  const { ran, ok } = chain(joins, works);
  const change = (j: Join[], w: boolean[]) => {
    setJoins(j); setWorks(w);
    const r = chain(j, w).ran.join();
    add(setWon, [r === "true,true,false" && "both", r === "true,false,false" && "only", j.join() === "&&,||" && w[0] && r.endsWith("true") && "trap"]);
  };
  const flip = (i: number) => change(joins, works.map((w, k) => (k === i ? !w : w)));
  const swap = (i: number) => change(joins.map((j, k) => (k === i ? (j === "&&" ? "||" : "&&") : j)), works);
  return (
    <section className="box turn lab" aria-label="Who runs?">
      <div className="head"><span>Who runs?</span>{count(won, CHAIN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Three commands on one line. Press a command to make it succeed or fail. Press a sign to change it.</p>
        <div className="row shd-chain">
          {NAMES.map((n, i) => (
            <span key={n} className="shd-part">
              {i > 0 && <button type="button" className="btn mono" aria-label={`Sign before ${n}: ${joins[i - 1]}. Change it`} onClick={() => swap(i - 1)}>{joins[i - 1]}</button>}
              <button type="button" className={`shd-cmd${ran[i] ? " on" : ""}`} aria-label={`${n} ${works[i] ? "succeeds" : "fails"}, ${ran[i] ? "runs" : "is skipped"}. Change it`} onClick={() => flip(i)}>
                <b>{n}</b><span>{works[i] ? "succeeds" : "fails"}</span><small>{ran[i] ? "runs" : "skipped"}</small>
              </button>
            </span>
          ))}
        </div>
        <p className="lab-says" aria-live="polite">{`${NAMES.filter((_, i) => ran[i]).join(", ")} run${ran.filter(Boolean).length === 1 ? "s" : ""}. The line ends with ${ok ? "success (status 0)" : "a failure (status not 0)"}.`}</p>
        <Goals items={CHAIN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- the spaces in a test ---------- */
/** The line with each of its four spaces present or missing. */
export const testLine = (s: readonly boolean[]) => `[[${s[0] ? " " : ""}$answer${s[1] ? " " : ""}=${s[2] ? " " : ""}yes${s[3] ? " " : ""}]]`;
/** What Bash does with `if <line>; then echo Deleting; else echo Keeping; fi`. */
export function spaced(s: readonly boolean[], answer: "yes" | "no"): { kind: "compared" | "word" | "unknown" | "broken"; out: "Deleting" | "Keeping" | null; command?: string } {
  const [open, before, after, close] = s;
  if (!open) {
    const command = `[[${answer}${before ? "" : `=${after ? "" : `yes${close ? "" : "]]"}`}`}`;
    return { kind: "unknown", out: "Keeping", command };
  }
  if (!close || before !== after) return { kind: "broken", out: null };
  if (!before) return { kind: "word", out: "Deleting" };
  return { kind: "compared", out: answer === "yes" ? "Deleting" : "Keeping" };
}
const SPACES = ["after [[", "before =", "after =", "before ]]"] as const;
const SPACE_GOALS = [["keep", "Make the script keep the files after a no, without any message."], ["silent", "Make it delete after a no, without any message."], ["name", "Make Bash look for a command that does not exist."]] as const;

export function SpaceLabSh() {
  const [spaces, setSpaces] = useState([true, true, true, true]);
  const [answer, setAnswer] = useState<"yes" | "no">("no");
  const [ran, setRan] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const r = spaced(spaces, answer);
  const run = () => {
    setRan(true);
    add(setWon, [answer === "no" && r.kind === "compared" && "keep", answer === "no" && r.kind === "word" && "silent", r.kind === "unknown" && "name"]);
  };
  const says = {
    compared: `Bash compared ${answer} with yes. The screen shows: ${r.out}.`,
    word: "Nothing was compared. The test holds one word that is not empty, so it says yes. The screen shows: Deleting.",
    unknown: `Bash says: ${r.command}: command not found. The test counts as failed, so the screen then shows: Keeping.`,
    broken: "Bash cannot read the line. It reports a syntax error, and neither echo runs.",
  }[r.kind];
  return (
    <section className="box turn lab" aria-label="Where are the spaces?">
      <div className="head"><span>Where are the spaces?</span>{count(won, SPACE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The script deletes if the test says yes, and keeps otherwise. Take spaces away, say what will happen, then run it.</p>
        <div className="row" role="group" aria-label="Value of answer">{(["no", "yes"] as const).map((a) => <button key={a} type="button" className="btn" aria-pressed={a === answer} onClick={() => { setAnswer(a); setRan(false); }}>answer={a}</button>)}</div>
        <pre tabIndex={0} className="out shd-line">{`if ${testLine(spaces)}; then`}</pre>
        <div className="row" role="group" aria-label="Spaces">{SPACES.map((name, i) => <button key={name} type="button" className="btn" aria-pressed={spaces[i]} onClick={() => { setSpaces(spaces.map((s, k) => (k === i ? !s : s))); setRan(false); }}>space {name}</button>)}</div>
        <div className="row"><button type="button" className="btn main" onClick={run}>Run it</button></div>
        <p className="lab-says" aria-live="polite">{ran ? says : "Not run yet."}</p>
        <Goals items={SPACE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- -e -f -d -s ---------- */
export const PATHS = { "members.txt": "file", "new.txt": "empty", books: "folder", "ghost.txt": "missing" } as const;
export type Path = keyof typeof PATHS;
export const FLAGS = ["-e", "-f", "-d", "-s"] as const;
export type Flag = (typeof FLAGS)[number];
const ABOUT: Record<Path, string> = { "members.txt": "a file with names in it", "new.txt": "a file with nothing in it", books: "a folder with three files", "ghost.txt": "no such name" };
/** The answer of [[ -x name ]], or of [[ ! -x name ]]. */
export function fileTest(flag: Flag, path: Path, not = false) {
  const kind = PATHS[path];
  const yes = kind !== "missing" && (flag === "-e" || (flag === "-f" && kind !== "folder") || (flag === "-d" && kind === "folder") || (flag === "-s" && kind !== "empty"));
  return yes !== not;
}
const FILE_GOALS = [["folder", "Find a test that says yes for the folder and no for every file."], ["empty", "Find a yes for new.txt that shows it is empty."], ["gone", "Find a test that says yes for the missing name."]] as const;

export function FileTestLabSh() {
  const [flag, setFlag] = useState<Flag>("-e");
  const [not, setNot] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const change = (f: Flag, n: boolean) => {
    setFlag(f); setNot(n);
    add(setWon, [f === "-d" && !n && "folder", f === "-s" && n && "empty", n && "gone"]);
  };
  return (
    <section className="box turn lab" aria-label="Ask about a name">
      <div className="head"><span>Ask about a name</span>{count(won, FILE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">One test, asked of four names at once.</p>
        <div className="row" role="group" aria-label="Test">
          <button type="button" className="btn mono" aria-pressed={not} onClick={() => change(flag, !not)}>!</button>
          {FLAGS.map((f) => <button key={f} type="button" className="btn mono" aria-pressed={f === flag} onClick={() => change(f, not)}>{f}</button>)}
        </div>
        <ul className="sh-files" aria-live="polite">
          {(Object.keys(PATHS) as Path[]).map((p) => <li key={p}><b>{`[[ ${not ? "! " : ""}${flag} ${p} ]]`}</b><span>{ABOUT[p]}: <strong className={fileTest(flag, p, not) ? "shd-yes" : ""}>{fileTest(flag, p, not) ? "yes" : "no"}</strong></span></li>)}
        </ul>
        <Goals items={FILE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- case: the first pattern that fits ---------- */
export const ARMS = ["help", "list|ls", "l?", "*.log", "*"] as const;
export const WORDS = ["help", "list", "ls", "lo", "door.log", "List"] as const;
/** Whether a case pattern made of text, ?, * and | fits the word. */
export const fits = (pattern: string, word: string) =>
  pattern.split("|").some((p) => new RegExp(`^${p.replace(/[.]/g, "\\.").replace(/\*/g, ".*").replace(/\?/g, ".")}$`).test(word));
/** The position of the branch that runs, or -1. */
export const winner = (arms: readonly string[], word: string) => arms.findIndex((a) => fits(a, word));
const CASE_GOALS = [["lost", "Make the word help end up in the * branch."], ["two", "Make ls run the branch l?."], ["capital", "Find a word that only * fits, because of a capital letter."]] as const;

export function CaseLabSh() {
  const [arms, setArms] = useState<string[]>([...ARMS]);
  const [word, setWord] = useState<string>("list");
  const [won, setWon] = useState<Won>(new Set());
  const at = winner(arms, word);
  const change = (a: string[], w: string) => {
    setArms(a); setWord(w);
    const got = a[winner(a, w)];
    add(setWon, [w === "help" && got === "*" && "lost", w === "ls" && got === "l?" && "two", w === "List" && got === "*" && "capital"]);
  };
  const up = (i: number) => change(arms.map((a, k) => (k === i - 1 ? arms[i] : k === i ? arms[i - 1] : a)), word);
  return (
    <section className="box turn lab" aria-label="Which branch wins?">
      <div className="head"><span>Which branch wins?</span>{count(won, CASE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a word. Then change the order of the patterns and watch which one catches it.</p>
        <div className="row" role="group" aria-label="Word">{WORDS.map((w) => <button key={w} type="button" className="btn mono" aria-pressed={w === word} onClick={() => change(arms, w)}>{w}</button>)}</div>
        <ol className="shd-arms">
          {arms.map((a, i) => (
            <li key={a} className={i === at ? "on" : ""}>
              <code>{a})</code><span>{i === at ? "runs" : fits(a, word) ? "fits, but too late" : "does not fit"}</span>
              <button type="button" className="btn" disabled={i === 0} aria-label={`Move ${a} up`} onClick={() => up(i)}>Up</button>
            </li>
          ))}
        </ol>
        <p className="lab-says" aria-live="polite">{`The word ${word} runs the branch ${arms[at]}).`}</p>
        <Goals items={CASE_GOALS} won={won} />
      </div>
    </section>
  );
}
