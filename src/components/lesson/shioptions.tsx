"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash Intermediate module "Scripts with options". The rules are exported, so they can be tested against real Bash. */

const useWon = () => {
  const [won, setWon] = useState(new Set<string>());
  return [won, (...ids: (string | false)[]) => { const n = ids.filter((x): x is string => !!x && !won.has(x)); if (n.length) setWon(new Set([...won, ...n])); }] as const;
};
function Pick<T extends string>({ label, all, value, set, say = (x) => x }: { label: string; all: readonly T[]; value: T; set: (x: T) => void; say?: (x: T) => string }) {
  return <div className="row shp-row" role="group" aria-label={label}><span className="shp-who">{label}</span>{all.map((x) => <button key={x} type="button" className="btn mono" aria-pressed={x === value} onClick={() => set(x)}>{say(x)}</button>)}</div>;
}

/* ---------- getopts: build a command line and watch the loop ---------- */
export const WORDS = ["-q", "-n", "3", "-x", "-qn5", "--", "loans.csv"] as const;
/** What the loop `while getopts ':qn:' opt` does with these words, and the words that are left after the shift. */
export function getoptsSh(words: readonly string[]) {
  const rounds: string[] = [];
  let i = 0;
  while (i < words.length) {
    const w = words[i];
    if (w === "--") { i++; break; }
    if (w.length < 2 || w[0] !== "-") break;
    i++;
    for (let j = 1; j < w.length; j++) {
      const c = w[j];
      if (c === "q") rounds.push("opt=q");
      else if (c !== "n") rounds.push(`opt=? OPTARG=${c}`);
      else {
        const value = j + 1 < w.length ? w.slice(j + 1) : words[i++];
        rounds.push(value === undefined ? "opt=: OPTARG=n" : `opt=n OPTARG=${value}`);
        break;
      }
    }
  }
  return { rounds, rest: words.slice(i) };
}
const GETOPTS_GOALS = [["missing", "Make getopts report that -n has no value."], ["dash", "Get a word that starts with - into the words that are left."], ["late", "Show that an option after a file name is not read."]] as const;
export function GetoptsLabSh() {
  const [words, setWords] = useState<string[]>([]);
  const [won, win] = useWon();
  const set = (w: string[]) => {
    setWords(w);
    const { rounds, rest } = getoptsSh(w);
    win(rounds.includes("opt=: OPTARG=n") && "missing", rest.some((x) => x.startsWith("-") && w.indexOf("--") >= 0 && w.indexOf("--") < w.lastIndexOf(x)) && "dash", rest[0] === "loans.csv" && rest.slice(1).some((x) => x.startsWith("-")) && "late");
  };
  const { rounds, rest } = getoptsSh(words);
  return (
    <section className="box turn lab" aria-label="Feed the getopts loop">
      <div className="head"><span>Feed the getopts loop</span>{count(won, GETOPTS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The script knows <code>-q</code> and <code>-n</code> with a value: <code>getopts &apos;:qn:&apos; opt</code>. Add words to the command line.</p>
        <div className="row shp-row" role="group" aria-label="Add a word"><span className="shp-who">Add a word</span>{WORDS.map((w) => <button key={w} type="button" className="btn mono" disabled={words.length >= 6} onClick={() => set([...words, w])}>{w}</button>)}</div>
        <div className="row"><button type="button" className="btn quiet" disabled={!words.length} onClick={() => set(words.slice(0, -1))}>Remove the last word</button><button type="button" className="btn quiet" disabled={!words.length} onClick={() => set([])}>Start over</button></div>
        <p className="mono sh-line">{["report.sh", ...words].join(" ")}</p>
        <pre className="out" aria-live="polite">{rounds.length ? rounds.map((r, i) => `round ${i + 1}: ${r}`).join("\n") : "The loop runs no round."}{`\nleft after shift: ${rest.length ? rest.map((w) => `[${w}]`).join(" ") : "nothing"}`}</pre>
        <Goals items={GETOPTS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- two output channels, quiet and verbose ---------- */
export const MODES = ["plain", "-q", "-v"] as const;
export const SENDS = ["", "> out.txt", "2> err.txt"] as const;
export const INPUTS = ["loans.csv", "gone.csv"] as const;
/** The script that the lab runs. The test runs the same text in real Bash. */
export const COUNT_SCRIPT = `level=1
while getopts ':qv' opt; do
  case $opt in
    q) level=0 ;;
    v) level=2 ;;
    *) echo "usage: count.sh [-q|-v] file" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
file=$1
[[ -f $file ]] || { echo "count.sh: no file $file" >&2; exit 1; }
if (( level == 2 )); then echo "reading $file" >&2; fi
lines=$(wc -l < "$file")
if (( level > 0 )); then echo "lines: $lines"; fi`;
export function streamSh(mode: (typeof MODES)[number], send: (typeof SENDS)[number], input: (typeof INPUTS)[number]) {
  const out: [1 | 2, string][] = [];
  const found = input === "loans.csv";
  if (!found) out.push([2, "count.sh: no file gone.csv"]);
  else {
    if (mode === "-v") out.push([2, "reading loans.csv"]);
    if (mode !== "-q") out.push([1, "lines: 13"]);
  }
  const moved = send === "> out.txt" ? 1 : send === "2> err.txt" ? 2 : 0;
  return { screen: out.filter(([n]) => n !== moved).map(([, t]) => t), file: out.filter(([n]) => n === moved).map(([, t]) => t), status: found ? 0 : 1 };
}
const STREAM_GOALS = [["silent", "A run that works and shows nothing at all, without any redirect."], ["clean", "Put only the result into out.txt, while a progress message still shows."], ["hidden", "Make a failure that shows nothing on the screen. The status still tells."]] as const;
export function StreamLabSh() {
  const [mode, setMode] = useState<(typeof MODES)[number]>("plain");
  const [send, setSend] = useState<(typeof SENDS)[number]>("");
  const [input, setInput] = useState<(typeof INPUTS)[number]>("loans.csv");
  const [won, win] = useWon();
  const set = (m: (typeof MODES)[number], s: (typeof SENDS)[number], i: (typeof INPUTS)[number]) => {
    setMode(m); setSend(s); setInput(i);
    const r = streamSh(m, s, i);
    win(r.status === 0 && !s && !r.screen.length && "silent", s === "> out.txt" && r.file[0] === "lines: 13" && r.screen.length > 0 && "clean", r.status !== 0 && !r.screen.length && "hidden");
  };
  const r = streamSh(mode, send, input);
  return (
    <section className="box turn lab" aria-label="Where does each line go">
      <div className="head"><span>Where does each line go?</span>{count(won, STREAM_GOALS)}</div>
      <div className="pad">
        <Pick label="Option" all={MODES} value={mode} set={(m) => set(m, send, input)} />
        <Pick label="Redirect" all={SENDS} value={send} set={(s) => set(mode, s, input)} say={(s) => s || "none"} />
        <Pick label="File" all={INPUTS} value={input} set={(i) => set(mode, send, i)} />
        <p className="mono sh-line">{["count.sh", mode === "plain" ? "" : mode, input, send].filter(Boolean).join(" ")}</p>
        <div className="two-places" aria-live="polite">
          <div><p>Screen</p><pre className="out">{r.screen.join("\n") || <span className="none">Nothing.</span>}</pre></div>
          <div><p>{send ? send.split(" ")[1] : "No file"}</p><pre className="out">{r.file.join("\n") || <span className="none">{send ? "Empty." : "Nothing is redirected."}</span>}</pre></div>
        </div>
        <p>Exit status: <b className="mono">{r.status}</b></p>
        <Goals items={STREAM_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- precedence: default, file, environment, option ---------- */
export const FILE_LINES = ["none", "days=21", "days="] as const;
export const ENVS = ["unset", "30", "empty"] as const;
export const OPTS = ["none", "-d 7"] as const;
export const SETTING_SCRIPT = `days=14
while IFS='=' read -r key value; do
  if [[ $key == days && -n $value ]]; then days=$value; fi
done < library.conf
days=\${LIB_DAYS:-$days}
while getopts 'd:' opt; do
  case $opt in
    d) days=$OPTARG ;;
    *) exit 2 ;;
  esac
done
echo "$days"`;
export function settingSh(file: (typeof FILE_LINES)[number], env: (typeof ENVS)[number], opt: (typeof OPTS)[number]) {
  if (opt === "-d 7") return { days: "7", from: "the option" };
  if (env === "30") return { days: "30", from: "the environment" };
  if (file === "days=21") return { days: "21", from: "the settings file" };
  return { days: "14", from: "the default in the script" };
}
const SETTING_GOALS = [["file", "Let the settings file decide."], ["env", "Let the environment beat the settings file."], ["empty", "Give an empty value in two places and still get 14."]] as const;
export function SettingLabSh() {
  const [file, setFile] = useState<(typeof FILE_LINES)[number]>("none");
  const [env, setEnv] = useState<(typeof ENVS)[number]>("unset");
  const [opt, setOpt] = useState<(typeof OPTS)[number]>("none");
  const [won, win] = useWon();
  const set = (f: (typeof FILE_LINES)[number], e: (typeof ENVS)[number], o: (typeof OPTS)[number]) => {
    setFile(f); setEnv(e); setOpt(o);
    const r = settingSh(f, e, o);
    win(r.from === "the settings file" && "file", f === "days=21" && r.from === "the environment" && "env", f === "days=" && e === "empty" && r.days === "14" && "empty");
  };
  const r = settingSh(file, env, opt);
  return (
    <section className="box turn lab" aria-label="Who decides the number of days">
      <div className="head"><span>Who decides the number of days?</span>{count(won, SETTING_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The script itself starts with <code>days=14</code>. Three other places may change it.</p>
        <Pick label="library.conf" all={FILE_LINES} value={file} set={(f) => set(f, env, opt)} say={(f) => (f === "none" ? "no line" : f)} />
        <Pick label="LIB_DAYS" all={ENVS} value={env} set={(e) => set(file, e, opt)} />
        <Pick label="Option" all={OPTS} value={opt} set={(o) => set(file, env, o)} />
        <p className="mono sh-line">{`${env === "unset" ? "" : `LIB_DAYS=${env === "empty" ? "" : env} `}report.sh${opt === "none" ? "" : ` ${opt}`}`}</p>
        <p aria-live="polite">days is <b className="mono">{r.days}</b>, from {r.from}.</p>
        <Goals items={SETTING_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- source or run ---------- */
export const WAYS = ["bash tool.sh", "source tool.sh"] as const;
export const LAST = ["nothing more", "return 3", "exit 3"] as const;
export const toolScript = (last: (typeof LAST)[number]) => `branch=Hill\ncd books\necho "in tool"${last === "nothing more" ? "" : `\n${last}`}`;
/** What the screen shows when a script runs tool.sh in one of the two ways, then reports what it can see. */
export function sourceSh(way: (typeof WAYS)[number], last: (typeof LAST)[number]) {
  const sourced = way === "source tool.sh";
  if (sourced && last === "exit 3") return { screen: ["in tool"], status: 3 };
  const wrong = !sourced && last === "return 3";
  const status = last === "nothing more" ? 0 : wrong ? 2 : 3;
  const error = wrong ? ["tool.sh: line 4: return: can only `return' from a function or sourced script"] : [];
  return { screen: ["in tool", ...error, `status=${status}`, `branch=${sourced ? "Hill" : "Harbour"}`, `folder=${sourced ? "books" : "student"}`], status: 0 };
}
export const callerScript = (way: (typeof WAYS)[number]) => `branch=Harbour\n${way}\necho "status=$?"\necho "branch=$branch"\necho "folder=\${PWD##*/}"`;
const SOURCE_GOALS = [["kept", "Let the branch and the folder of the main script change."], ["safe", "Run tool.sh so that exit 3 ends only tool.sh."], ["gone", "Make the main script disappear before it can report."]] as const;
export function SourceLabSh() {
  const [way, setWay] = useState<(typeof WAYS)[number]>("bash tool.sh");
  const [last, setLast] = useState<(typeof LAST)[number]>("nothing more");
  const [won, win] = useWon();
  const set = (w: (typeof WAYS)[number], l: (typeof LAST)[number]) => {
    setWay(w); setLast(l);
    const r = sourceSh(w, l);
    win(r.screen.includes("branch=Hill") && "kept", w === "bash tool.sh" && l === "exit 3" && "safe", r.screen.length === 1 && "gone");
  };
  const r = sourceSh(way, last);
  return (
    <section className="box turn lab" aria-label="Run it or source it">
      <div className="head"><span>Run it or source it?</span>{count(won, SOURCE_GOALS)}</div>
      <div className="pad">
        <Pick label="Main script uses" all={WAYS} value={way} set={(w) => set(w, last)} />
        <Pick label="tool.sh ends with" all={LAST} value={last} set={(l) => set(way, l)} />
        <div className="two-places">
          <div><p>main.sh</p><pre className="out">{callerScript(way)}</pre></div>
          <div><p>tool.sh</p><pre className="out">{toolScript(last)}</pre></div>
        </div>
        <p>Screen:</p>
        <pre className="out" aria-live="polite">{r.screen.join("\n")}</pre>
        <p>Exit status of main.sh: <b className="mono">{r.status}</b></p>
        <Goals items={SOURCE_GOALS} won={won} />
      </div>
    </section>
  );
}
