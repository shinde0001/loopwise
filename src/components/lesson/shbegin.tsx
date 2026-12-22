"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "First contact". The rules are exported, so they can be tested. */

/* ---------- One typed line, and who does the work ---------- */
export type Doer = "bash" | "program" | "nobody";
export const RELAY = [
  { line: "echo Hello", doer: "bash", screen: "Hello", why: "echo is built into Bash, so Bash prints the text itself." },
  { line: "whoami", doer: "program", screen: "student", why: "whoami is a small program of its own. Bash finds it, starts it and waits until it has finished." },
  { line: "pwd", doer: "bash", screen: "/home/student", why: "pwd is built into Bash. Bash knows in which folder it is, so it needs no help." },
  { line: "lss", doer: "nobody", screen: "main.sh: line 1: lss: command not found", why: "Bash has no command of this name and finds no program of this name. So Bash writes an error message." },
] as const;
const DOERS = [["bash", "Bash does it itself"], ["program", "Bash starts another program"], ["nobody", "Nobody can do it"]] as const;
const RELAY_GOALS = [["bash", "Find a command that Bash carries out itself."], ["program", "Find a command for which Bash starts another program."], ["nobody", "Find a line that nobody can carry out."]] as const;

export function RelaySh() {
  const [n, setN] = useState(0);
  const [pick, setPick] = useState<Doer | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const c = RELAY[n], right = pick === c.doer;
  const answer = (d: Doer) => { setPick(d); if (d === c.doer) setWon((w) => new Set(w).add(d)); };
  return (
    <section className="box turn lab" aria-label="Who does the work?">
      <div className="head"><span>Who does the work?</span>{count(won, RELAY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a line. You type it, the terminal hands it to Bash, and then somebody has to do the job. Guess who.</p>
        <div className="row" role="group" aria-label="The line you type">{RELAY.map((r, i) => <button key={r.line} type="button" className="btn" aria-pressed={i === n} onClick={() => { setN(i); setPick(null); }}><code>{r.line}</code></button>)}</div>
        <ol className="log">
          <li><b>You</b> type <code>{c.line}</code> and press Enter.</li>
          <li><b>The terminal</b> hands this line of text to the shell.</li>
          <li><b>The shell, Bash,</b> reads the first word: <code>{c.line.split(" ")[0]}</code>.</li>
        </ol>
        <div className="row" role="group" aria-label="Who does the job?">{DOERS.map(([d, say]) => <button key={d} type="button" className="btn" aria-pressed={pick === d} onClick={() => answer(d)}>{say}</button>)}</div>
        <div aria-live="polite">
          {pick && !right && <p className="lab-says">Not this one. Press another answer. A hint: some commands are so small or so close to the shell that they are part of it, others are separate programs, and some words are neither.</p>}
          {right && <><p className="lab-says">Right. {c.why} The terminal then shows:</p><pre tabIndex={0} className="out">{c.screen}</pre></>}
        </div>
        <Goals items={RELAY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- How Bash cuts a line into words ---------- */
const SPECIAL = "$`\\|&;<>()*?[]{}~!";
export function cutSh(line: string): { words: string[]; problem?: string } {
  const words: string[] = [];
  let word: string | null = null, quote = "";
  for (const ch of line) {
    if (quote) {
      if (ch === quote) quote = "";
      else if (quote === '"' && "$`\\!".includes(ch)) return { words: [], problem: `The sign ${ch} has a special meaning even inside double quotes. This lab does not handle it yet.` };
      else word += ch;
    } else if (ch === '"' || ch === "'") { quote = ch; word ??= ""; }
    else if (ch === " " || ch === "\t") { if (word !== null) words.push(word); word = null; }
    else if (ch === "#" && word === null) break;
    else if (SPECIAL.includes(ch)) return { words: [], problem: `The sign ${ch} has a special meaning for Bash. This lab does not handle it yet.` };
    else word = (word ?? "") + ch;
  }
  if (quote) return { words: [], problem: `A quote ${quote} is open and never closed. Bash would keep looking for its partner.` };
  if (word !== null) words.push(word);
  return { words };
}
export const roleOf = (word: string, i: number) => (i === 0 ? "command" : word.length > 1 && word.startsWith("-") ? "option" : "argument");
/** What echo shows for these words. Only the option -n is handled. */
export function echoSh(words: string[]) {
  let rest = words.slice(1);
  while (rest[0] === "-n") rest = rest.slice(1);
  return rest.join(" ");
}
const WORD_GOALS = [["kept", "Make one argument that has two spaces next to each other."], ["squeeze", "Put many spaces between two words, and see that they change nothing."], ["three", "Write a command with one option and at least two arguments."]] as const;
export function wordGoalsSh(line: string) {
  const { words, problem } = cutSh(line);
  if (problem || !words.length) return [];
  const bare = line.replace(/"[^"]*"|'[^']*'/g, "q").trim().split("#")[0].trim();
  const roles = words.map(roleOf);
  return [words.slice(1).some((w) => w.includes("  ")) && "kept", /\S {3,}\S/.test(bare) && "squeeze", roles.includes("option") && roles.filter((r) => r === "argument").length >= 2 && "three"].filter((x): x is (typeof WORD_GOALS)[number][0] => !!x);
}

export function WordsSh() {
  const [line, setLine] = useState("echo Room 4 is open");
  const [won, setWon] = useState(new Set<string>());
  const r = cutSh(line);
  const type = (text: string) => { setLine(text); const g = wordGoalsSh(text); if (g.length) setWon((w) => new Set([...w, ...g])); };
  return (
    <section className="box turn lab" aria-label="Cut the line into words">
      <div className="head"><span>Cut the line into words</span>{count(won, WORD_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Type a command line. Below you see the pieces that Bash makes of it before anything happens.</p>
        <label className="line">Your line <input className="answer mono sh-wide" value={line} maxLength={60} spellCheck={false} autoCapitalize="off" autoCorrect="off" onChange={(e) => type(e.target.value)} /></label>
        <div aria-live="polite">
          {r.problem ? <p className="lab-says">{r.problem}</p> : (
            <>
              <ul className="sh-words">{r.words.map((w, i) => <li key={i} className={roleOf(w, i)}><code>{w === "" ? "(empty)" : w}</code><small>{roleOf(w, i)}</small></li>)}</ul>
              <p className="lab-says">{r.words.length ? `${r.words.length} ${r.words.length === 1 ? "word" : "words"}: 1 command and ${r.words.length - 1} after it.` : "No words, so Bash does nothing with this line."}</p>
              {r.words[0] === "echo" && <><p className="small">echo shows:</p><pre tabIndex={0} className="out">{echoSh(r.words) || " "}</pre></>}
            </>
          )}
        </div>
        <Goals items={WORD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- A script is a list: order and comments ---------- */
export const LINES_SH = {
  folder: { code: "pwd", shows: "/home/student" },
  hello: { code: 'echo "Good morning"', shows: "Good morning" },
  who: { code: "whoami", shows: "student" },
  label: { code: 'echo "You are working in:"', shows: "You are working in:" },
} as const;
export type LineSh = { id: keyof typeof LINES_SH; off: boolean };
export const scriptSh = (list: LineSh[]) => list.map((l) => (l.off ? "# " : "") + LINES_SH[l.id].code).join("\n");
export const screenSh = (list: LineSh[]) => list.filter((l) => !l.off).map((l) => LINES_SH[l.id].shows);
const WANTED = ["Good morning", "student", "You are working in:", "/home/student"].join("\n");
const SCRIPT_GOALS = [["report", "Make the screen greet first, then say who you are, then the label, then the folder."], ["quiet", "Silence one line without deleting it."], ["silent", "Make a script of four lines that shows nothing at all."]] as const;
export function scriptGoalsSh(list: LineSh[]) {
  const off = list.filter((l) => l.off).length;
  return [screenSh(list).join("\n") === WANTED && "report", off === 1 && "quiet", off === list.length && "silent"].filter((x): x is (typeof SCRIPT_GOALS)[number][0] => !!x);
}
const START: LineSh[] = [{ id: "folder", off: false }, { id: "hello", off: false }, { id: "who", off: false }, { id: "label", off: false }];

export function ScriptLabSh() {
  const [list, setList] = useState(START);
  const [won, setWon] = useState(new Set<string>());
  const change = (l: LineSh[]) => { setList(l); const g = scriptGoalsSh(l); if (g.length) setWon((w) => new Set([...w, ...g])); };
  const move = (i: number, by: number) => { const l = [...list]; [l[i], l[i + by]] = [l[i + by], l[i]]; change(l); };
  const screen = screenSh(list);
  return (
    <section className="box turn lab" aria-label="Arrange the script">
      <div className="head"><span>Arrange the script</span>{count(won, SCRIPT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Four lines of a script. Move them, or put a <code>#</code> in front of one, and watch what the screen shows.</p>
        <ol className="sh-script">{list.map((l, i) => (
          <li key={l.id}>
            <code className={l.off ? "off" : ""}>{l.off ? "# " : ""}{LINES_SH[l.id].code}</code>
            <span className="row">
              <button type="button" className="btn" disabled={i === 0} aria-label={`Move line ${i + 1} up`} onClick={() => move(i, -1)}>↑</button>
              <button type="button" className="btn" disabled={i === list.length - 1} aria-label={`Move line ${i + 1} down`} onClick={() => move(i, 1)}>↓</button>
              <button type="button" className="btn" aria-pressed={l.off} aria-label={`Comment sign on line ${i + 1}`} onClick={() => change(list.map((x, k) => (k === i ? { ...x, off: !x.off } : x)))}>#</button>
            </span>
          </li>
        ))}</ol>
        <p className="small">The screen:</p>
        <pre tabIndex={0} className="out" aria-live="polite">{screen.join("\n") || "(nothing)"}</pre>
        <Goals items={SCRIPT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Read an error message piece by piece ---------- */
export const ERRORS_SH = [
  { id: "word", name: "A wrong word", script: 'echo "Opening"\necoh "Lights on"\necho "Done"', parts: ["main.sh:", "line 2:", "ecoh:", "command not found"],
    asks: [["Which part tells you where to look in your script?", 1], ["Which word did Bash fail to understand?", 2]],
    done: "In main.sh, on line 2, Bash found no command with the name ecoh. It is a typing mistake for echo." },
  { id: "script", name: "A missing script", script: "bash morning.sh", parts: ["bash:", "morning.sh:", "No such file or directory"],
    asks: [["Which part names the thing that could not be found?", 1], ["Which part says who is complaining?", 0]],
    done: "A program called bash was asked to read morning.sh, and there is no file with this name in the folder." },
  { id: "capital", name: "A file that is there?", script: "cat Welcome.txt", parts: ["cat:", "Welcome.txt:", "No such file or directory"],
    asks: [["Which part says who is complaining?", 0], ["The folder has a file welcome.txt. Which part shows the mistake?", 1]],
    done: "cat looked for Welcome.txt with a capital W. To Linux, that is another name than welcome.txt." },
  { id: "bracket", name: "A sign Bash cannot read", script: "echo Doors (main and staff)", parts: ["main.sh:", "line 1:", "syntax error near unexpected token", "`('"],
    asks: [["Which part says what kind of problem it is?", 2], ["Which sign should you look at?", 3]],
    done: "A syntax error: Bash could not even read the line. The bracket ( is special to Bash. Put the whole text into quotes." },
] as const;
export const messageSh = (i: number) => ERRORS_SH[i].parts.join(" ");
const ERROR_GOALS = ERRORS_SH.map((e) => [e.id, `Take apart: ${e.name.toLowerCase()}.`] as const);

export function ErrorReaderSh() {
  const [n, setN] = useState(0);
  const [step, setStep] = useState(0);
  const [miss, setMiss] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const c = ERRORS_SH[n], over = step >= c.asks.length;
  const choose = (i: number) => { setN(i); setStep(0); setMiss(false); };
  const tap = (part: number) => {
    if (over) return;
    if (part !== c.asks[step][1]) return setMiss(true);
    setMiss(false); setStep(step + 1);
    if (step + 1 === c.asks.length) setWon((w) => new Set(w).add(c.id));
  };
  return (
    <section className="box turn lab" aria-label="Take the message apart">
      <div className="head"><span>Take the message apart</span>{count(won, ERROR_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each script below ran and left a message. Answer by choosing a piece of the message itself.</p>
        <div className="row" role="group" aria-label="Choose a case">{ERRORS_SH.map((e, i) => <button key={e.id} type="button" className="btn" aria-pressed={i === n} onClick={() => choose(i)}>{e.name}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{c.script}</code></pre>
        <div className="sh-message" role="group" aria-label="The error message">{c.parts.map((p, i) => <button key={i} type="button" onClick={() => tap(i)}>{p}</button>)}</div>
        <div aria-live="polite">
          {!over && <p className="lab-says">{c.asks[step][0]}{miss && " Not that piece. Read the message once more, from left to right."}</p>}
          {over && <p className="lab-says">Right. {c.done}</p>}
        </div>
        <Goals items={ERROR_GOALS} won={won} />
      </div>
    </section>
  );
}
