"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "Scripts you can trust". The rules are exported, so they can be tested against Bash. */

function Choose<T extends string>({ label, all, value, set, say }: { label: string; all: readonly T[]; value: T; set: (v: T) => void; say?: (v: T) => string }) {
  return (
    <div className="row" role="group" aria-label={label}>
      <span className="muted">{label}</span>
      {all.map((v) => <button key={v} type="button" className="btn" aria-pressed={v === value} onClick={() => set(v)}>{say ? say(v) : v}</button>)}
    </div>
  );
}
function useReached() {
  const [won, setWon] = useState(new Set<string>());
  const win = (...ids: (string | false)[]) => setWon((w) => new Set([...w, ...ids.filter((x): x is string => !!x)]));
  return [won, win] as const;
}
const screen = (lines: string[]) => <pre tabIndex={0} className="out">{lines.length ? lines.join("\n") : <span className="none">Nothing.</span>}</pre>;

/* ---------- set -e, -u, pipefail ---------- */
export const STRICT_CASES = {
  plain: { name: "a failure", code: "false\necho next" },
  grep: { name: "nothing found", code: "n=$(grep -c FIRE logs/door.log)\necho \"found $n\"" },
  pipe: { name: "a pipe", code: "cat none.txt | wc -l\necho next" },
  unset: { name: "a typing mistake", code: "name=Bo\necho \"Hello $nmae\"\necho next" },
  asked: { name: "inside if", code: "f() {\n  false\n  echo inside\n}\nif f; then echo ok; fi" },
} as const;
export type StrictCase = keyof typeof STRICT_CASES;
export interface Flags { e: boolean; u: boolean; p: boolean }
export const setLine = ({ e, u, p }: Flags) => [e && "set -e", u && "set -u", p && "set -o pipefail"].filter(Boolean).join("\n");
/** What the screen shows and the status at the end. Messages are shortened to what follows "line N: ". */
export function strictRun(c: StrictCase, { e, u, p }: Flags): { out: string[]; status: number } {
  if (c === "plain") return e ? { out: [], status: 1 } : { out: ["next"], status: 0 };
  if (c === "grep") return e ? { out: [], status: 1 } : { out: ["found 0"], status: 0 };
  if (c === "pipe") {
    const out = ["cat: none.txt: No such file or directory", "0"];
    return e && p ? { out, status: 1 } : { out: [...out, "next"], status: 0 };
  }
  if (c === "unset") return u ? { out: ["nmae: unbound variable"], status: 1 } : { out: ["Hello ", "next"], status: 0 };
  return { out: ["inside", "ok"], status: 0 };
}
const STRICT_GOALS = [["hole", "Switch on all three, and still see a failed command go unnoticed."], ["quiet", "Stop a script although nothing is broken."], ["pipe", "Make a failure inside a pipe stop the script."]] as const;
export function StrictLabSh() {
  const [c, setC] = useState<StrictCase>("plain");
  const [f, setF] = useState<Flags>({ e: false, u: false, p: false });
  const [won, win] = useReached();
  const run = (k: StrictCase, n: Flags) => {
    setC(k); setF(n);
    const r = strictRun(k, n);
    win(k === "asked" && n.e && n.u && n.p && "hole", k === "grep" && r.status !== 0 && "quiet", k === "pipe" && r.status !== 0 && "pipe");
  };
  const r = strictRun(c, f);
  return (
    <section className="box turn lab" aria-label="Which setting stops it">
      <div className="head"><span>Which setting stops it?</span>{count(won, STRICT_GOALS)}</div>
      <div className="pad">
        <Choose label="Script" all={Object.keys(STRICT_CASES) as StrictCase[]} value={c} set={(k) => run(k, f)} say={(k) => STRICT_CASES[k].name} />
        <div className="row" role="group" aria-label="Settings">
          {([["e", "-e"], ["u", "-u"], ["p", "pipefail"]] as const).map(([k, t]) => <label key={k}><input type="checkbox" checked={f[k]} onChange={() => run(c, { ...f, [k]: !f[k] })} /> {t}</label>)}
        </div>
        <pre tabIndex={0} className="codeview"><code>{[setLine(f), STRICT_CASES[c].code].filter(Boolean).join("\n")}</code></pre>
        <div aria-live="polite">{screen(r.out)}<p>Exit status: <b className="mono">{r.status}</b></p></div>
        <Goals items={STRICT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- trap: which lines run on which way out ---------- */
export const WAYS = { end: "echo done", exit: "exit 3", error: "false", INT: "kill -INT $$", TERM: "kill -TERM $$", KILL: "kill -KILL $$" } as const;
export type Way = keyof typeof WAYS;
export const trapScript = (way: Way, signals: boolean) => ["set -e", "trap 'echo \"cleaned, status $?\"' EXIT", ...(signals ? ["trap 'exit 130' INT", "trap 'exit 143' TERM"] : []), "echo working", WAYS[way]].join("\n");
export function trapRun(way: Way, signals: boolean): { out: string[]; status: number } {
  const status = { end: 0, exit: 3, error: 1, INT: 130, TERM: 143, KILL: 137 }[way];
  if (way === "KILL") return { out: ["working"], status };
  // Without its own trap, $? in the EXIT trap is that of the last finished command, here echo.
  const seen = (way === "INT" || way === "TERM") && !signals ? 0 : status;
  return { out: ["working", ...(way === "end" ? ["done"] : []), `cleaned, status ${seen}`], status };
}
const TRAP_GOALS = [["lie", "Find a way out where the trap reports 0, although the script was stopped."], ["true", "Make the trap tell the truth for TERM."], ["none", "Find the way out on which nothing is cleaned."]] as const;
export function TrapLabSh() {
  const [way, setWay] = useState<Way>("end");
  const [signals, setSignals] = useState(false);
  const [won, win] = useReached();
  const run = (w: Way, s: boolean) => {
    setWay(w); setSignals(s);
    win((w === "INT" || w === "TERM") && !s && "lie", w === "TERM" && s && "true", w === "KILL" && "none");
  };
  const r = trapRun(way, signals);
  return (
    <section className="box turn lab" aria-label="Every way out">
      <div className="head"><span>Every way out</span>{count(won, TRAP_GOALS)}</div>
      <div className="pad">
        <Choose label="The script ends by" all={Object.keys(WAYS) as Way[]} value={way} set={(w) => run(w, signals)} say={(w) => (w === "end" ? "its last line" : w === "error" ? "a failure" : w)} />
        <label><input type="checkbox" checked={signals} onChange={() => run(way, !signals)} /> Also trap INT and TERM</label>
        <pre tabIndex={0} className="codeview"><code>{trapScript(way, signals)}</code></pre>
        <div aria-live="polite">{screen(r.out)}<p>The caller sees status <b className="mono">{r.status}</b></p></div>
        <Goals items={TRAP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- replacing a file, with a failure at a chosen moment ---------- */
export const NEW_LIST = ["Amara", "Chen", "Luis"];
export const OLD_LIST = ["Luis", "Amara"];
export type Method = "direct" | "rename";
const STOPS = ["0", "1", "2", "3", "4"] as const;
type Stop = (typeof STOPS)[number];
/** The script stops after `written` new lines. 4 means: it does not stop. Returns what the list holds. */
export function replaceRun(method: Method, written: number) {
  if (method === "direct") return NEW_LIST.slice(0, written);
  return written > NEW_LIST.length ? NEW_LIST : OLD_LIST;
}
const REPLACE_GOALS = [["half", "Leave the list half written."], ["empty", "Leave the list empty."], ["safe", "Let the script die late, and keep the old list whole."]] as const;
export function ReplaceFileLabSh() {
  const [method, setMethod] = useState<Method>("direct");
  const [stop, setStop] = useState<Stop>("4");
  const [won, win] = useReached();
  const run = (m: Method, s: Stop) => {
    setMethod(m); setStop(s);
    const n = Number(s);
    win(m === "direct" && n > 0 && n < 3 && "half", m === "direct" && n === 0 && "empty", m === "rename" && n > 0 && n < 4 && "safe");
  };
  const r = replaceRun(method, Number(stop));
  return (
    <section className="box turn lab" aria-label="The script dies while writing">
      <div className="head"><span>The script dies while writing</span>{count(won, REPLACE_GOALS)}</div>
      <div className="pad">
        <Choose label="Method" all={["direct", "rename"] as const} value={method} set={(m) => run(m, stop)} say={(m) => (m === "direct" ? "write into the list" : "new file, then mv")} />
        <Choose label="It stops" all={STOPS} value={stop} set={(s) => run(method, s)} say={(s) => (s === "4" ? "never" : s === "0" ? "before line 1" : `after line ${s}`)} />
        <div className="two-places" aria-live="polite">
          <div><p>Before</p>{screen(OLD_LIST)}</div>
          <div><p>list.txt after the run</p>{screen(r)}</div>
        </div>
        <Goals items={REPLACE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- running twice ---------- */
export type Step = "mkdir" | "mkdir -p" | "append" | "add once";
export const STEP_CODE: Record<Step, string> = {
  mkdir: "mkdir backup", "mkdir -p": "mkdir -p backup", append: "echo hill >> list.txt", "add once": "grep -qxF hill list.txt || echo hill >> list.txt",
};
export interface Disk { folder: boolean; lines: number }
/** Carries out one step on the little disk of the lab. */
export function runStep(step: Step, d: Disk): { disk: Disk; status: number } {
  if (step === "mkdir") return { disk: { ...d, folder: true }, status: d.folder ? 1 : 0 };
  if (step === "mkdir -p") return { disk: { ...d, folder: true }, status: 0 };
  return { disk: { ...d, lines: step === "append" || !d.lines ? d.lines + 1 : d.lines }, status: 0 };
}
const START: Disk = { folder: false, lines: 0 };
const TWICE_GOALS = [["fail", "Make a second run fail."], ["pile", "Make the list name hill three times."], ["calm", "Run a repeatable line three times, with status 0 and nothing piling up."]] as const;
export function TwiceLabSh() {
  const [step, setStep] = useState<Step>("mkdir");
  const [s, setS] = useState({ disk: START, runs: 0, status: 0 });
  const [won, win] = useReached();
  const choose = (x: Step) => { setStep(x); setS({ disk: START, runs: 0, status: 0 }); };
  const run = () => {
    const r = runStep(step, s.disk), runs = s.runs + 1;
    setS({ disk: r.disk, runs, status: r.status });
    win(r.status !== 0 && "fail", r.disk.lines >= 3 && "pile", runs >= 3 && (step === "mkdir -p" || step === "add once") && "calm");
  };
  return (
    <section className="box turn lab" aria-label="Run it again">
      <div className="head"><span>Run it again</span>{count(won, TWICE_GOALS)}</div>
      <div className="pad">
        <Choose label="Line" all={Object.keys(STEP_CODE) as Step[]} value={step} set={choose} />
        <pre tabIndex={0} className="codeview"><code>{STEP_CODE[step]}</code></pre>
        <div className="row"><button type="button" className="btn" disabled={s.runs >= 5} onClick={run}>Run the script</button><button type="button" className="btn" onClick={() => choose(step)}>Fresh computer</button></div>
        <p className="lab-says" aria-live="polite">{s.runs ? `Run ${s.runs}: status ${s.status}. ` : "Not run yet. "}{`Folder backup: ${s.disk.folder ? "there" : "not there"}. Lines "hill" in list.txt: ${s.disk.lines}.`}</p>
        <Goals items={TWICE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- log levels and two places ---------- */
export const LEVELS = ["DEBUG", "INFO", "WARN", "ERROR"] as const;
export type Level = (typeof LEVELS)[number];
export const MESSAGES: readonly (readonly [Level, string])[] = [["INFO", "start"], ["DEBUG", "6 names in members.txt"], ["WARN", "the list is a week old"], ["ERROR", "cannot copy loans.csv"], ["INFO", "end"]];
export const shownAt = (level: Level) => MESSAGES.filter(([l]) => LEVELS.indexOf(l) >= LEVELS.indexOf(level)).map(([l, t]) => `${l}: ${t}`);
const LEVEL_GOALS = [["one", "Show only the line that says something was not done."], ["all", "Show every line."], ["lost", "Find a level at which nobody can see that the job started."]] as const;
export function LevelLabSh() {
  const [level, setLevel] = useState<Level>("INFO");
  const [won, win] = useReached();
  const lines = shownAt(level);
  const run = (l: Level) => {
    setLevel(l);
    const n = shownAt(l);
    win(n.length === 1 && "one", n.length === MESSAGES.length && "all", !n.includes("INFO: start") && "lost");
  };
  return (
    <section className="box turn lab" aria-label="How loud should the log be">
      <div className="head"><span>How loud should the log be?</span>{count(won, LEVEL_GOALS)}</div>
      <div className="pad">
        <Choose label="LOG_LEVEL" all={LEVELS} value={level} set={run} />
        <div aria-live="polite">{screen(lines)}<p>{lines.length} of {MESSAGES.length} messages written</p></div>
        <Goals items={LEVEL_GOALS} won={won} />
      </div>
    </section>
  );
}
