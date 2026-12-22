"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "Repetition". The rules are exported, so they can be tested. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, ids: (string | false)[]) => set((w) => new Set([...w, ...ids.filter((x): x is string => !!x)]));
function Pick<T extends string | number>({ label, items, value, set, name = String }: { label: string; items: readonly T[]; value: T; set: (v: T) => void; name?: (v: T) => string }) {
  return <div className="row sh-choices" role="group" aria-label={label}>{items.map((i) => <button key={i} type="button" className="btn mono" aria-pressed={i === value} onClick={() => set(i)}><code>{name(i)}</code></button>)}</div>;
}

/* ---------- for: which words does the loop get? ---------- */
export const WORD_LISTS: Record<string, string[]> = {
  'Amara Luis Chen': ["Amara", "Luis", "Chen"],
  '"Bread and Salt" Water': ["Bread and Salt", "Water"],
  'Bread and Salt': ["Bread", "and", "Salt"],
  '{1..4}': ["1", "2", "3", "4"],
  'books/*.txt': ["books/history.txt", "books/novels.txt", "books/science.txt"],
  'old/*.tmp': ["old/my notes.tmp", "old/notes.tmp"],
  'photos/*.gif': ["photos/*.gif"],
};
export const USES = ["$f", '"$f"'] as const;
export type Use = (typeof USES)[number];
/** One entry for each round: the value of f, and the words that the command in the body receives. */
export function rounds(list: string, use: Use) {
  return (WORD_LISTS[list] ?? []).map((value) => ({ value, words: use === "$f" ? value.split(" ").filter(Boolean) : [value] }));
}
const LOOP_GOALS = [["four", "Make the loop run exactly four times."], ["split", "Make one value fall apart into several words in the body."], ["pattern", "Give the loop a round in which f is not the name of any file."]] as const;

export function LoopLabSh() {
  const [list, setList] = useState("Amara Luis Chen");
  const [use, setUse] = useState<Use>('"$f"');
  const [won, setWon] = useState(new Set<string>());
  const all = rounds(list, use);
  const change = (l: string, u: Use) => {
    setList(l); setUse(u);
    const r = rounds(l, u);
    add(setWon, [r.length === 4 && "four", r.some((x) => x.words.length > 1) && "split", r.some((x) => x.value.includes("*")) && "pattern"]);
  };
  const split = all.some((x) => x.words.length > 1);
  return (
    <section className="box turn lab" aria-label="Which words does the loop get?">
      <div className="head"><span>Which words does the loop get?</span>{count(won, LOOP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The loop runs in the practice folder. Choose what stands after <code>in</code>:</p>
        <Pick label="List after in" items={Object.keys(WORD_LISTS)} value={list} set={(l) => change(l, use)} />
        <p>Choose how the body writes the name:</p>
        <Pick label="Name in the body" items={USES} value={use} set={(u) => change(list, u)} />
        <p><code>{`for f in ${list}; do touch ${use}; done`}</code></p>
        <ol className="sh-script">{all.map((r, i) => (
          <li key={i}>f is <code>{r.value}</code><br />touch gets: <ul className="sh-words">{r.words.map((w, k) => <li key={k}><code>{w}</code></li>)}</ul></li>
        ))}</ol>
        <p className="lab-says" aria-live="polite">{`${all.length} ${all.length === 1 ? "round" : "rounds"}.`} {list === "photos/*.gif" ? "No file fits the pattern, so the pattern itself is the one word of the list." : split ? "Without quotes, a value with spaces is cut into pieces, and touch would make a file for each piece." : "Each command gets the value as one word."}</p>
        <Goals items={LOOP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- while: the student is the test ---------- */
export const LOOPS = [
  { start: 1, op: "-le", limit: 3, step: 1 },
  { start: 5, op: "-le", limit: 3, step: 1 },
  { start: 10, op: "-gt", limit: 0, step: -3 },
  { start: 1, op: "-le", limit: 3, step: 0 },
] as const;
export type Loop = (typeof LOOPS)[number];
export type Answer = "body" | "leave" | "never";
export const holds = (l: Loop, n: number) => (l.op === "-le" ? n <= l.limit : n > l.limit);
export const change = (l: Loop) => (l.step === 0 ? "n=$n" : `n=$((n ${l.step > 0 ? "+" : "-"} ${Math.abs(l.step)}))`);
/** Judges one answer at the test, when n has the given value. */
export function atGate(l: Loop, n: number, answer: Answer): { right: boolean; over: boolean; n: number } {
  const go = holds(l, n), endless = go && l.step === 0;
  if (answer === "never") return { right: endless, over: endless, n };
  if ((answer === "body") !== go) return { right: false, over: false, n };
  return go ? { right: true, over: false, n: n + l.step } : { right: true, over: true, n };
}
const FIRST = "You stand at the test for the first time. What happens now?";

export function GateSh() {
  const [k, setK] = useState(0);
  const [s, setS] = useState({ n: LOOPS[0].start as number, rounds: 0, over: false });
  const [say, setSay] = useState(FIRST);
  const [done, setDone] = useState(new Set<number>());
  const l = LOOPS[k];
  const choose = (i: number) => { setK(i); setS({ n: LOOPS[i].start, rounds: 0, over: false }); setSay(FIRST); };
  const answer = (a: Answer) => {
    const r = atGate(l, s.n, a);
    if (!r.right) return setSay(a === "never" ? "Look at the line that changes n. Can the test become false?" : `Put the number in: [[ ${s.n} ${l.op} ${l.limit} ]]. Is that true?`);
    const count = s.rounds + (r.over ? 0 : 1);
    setS({ n: r.n, rounds: count, over: r.over });
    if (r.over) {
      setDone((x) => new Set(x).add(k));
      setSay(a === "never" ? "Right. n=$n changes nothing, so the test stays true for ever."
        : count === 0 ? "Right. The first test is already false, so the body never runs."
        : `Right. The body ran ${count} times, and the test was asked ${count + 1} times.`);
    } else setSay(l.step === 0 && count > 2 ? `${count} rounds, and n is still ${r.n}. What does one round change?` : `Right. The body runs, and n is now ${r.n}. Back to the test.`);
  };
  return (
    <section className="box turn lab" aria-label="You are the test">
      <div className="head"><span>You are the test</span><small className="muted">{done.size} of {LOOPS.length} loops done</small></div>
      <div className="pad">
        <Pick label="Loop" items={[0, 1, 2, 3]} value={k} set={choose} name={(i) => `loop ${i + 1}`} />
        <pre><code>{`n=${l.start}\nwhile [[ $n ${l.op} ${l.limit} ]]; do\n    echo "$n"\n    ${change(l)}\ndone`}</code></pre>
        <p>Now <b>n is {s.n}</b>. Rounds so far: {s.rounds}.</p>
        <div className="row">
          <button type="button" className="btn" disabled={s.over} onClick={() => answer("body")}>True: run the body</button>
          <button type="button" className="btn" disabled={s.over} onClick={() => answer("leave")}>False: go past done</button>
          <button type="button" className="btn" disabled={s.over} onClick={() => answer("never")}>This never ends</button>
          <button type="button" className="btn" onClick={() => choose(k)}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">{say}</p>
      </div>
    </section>
  );
}

/* ---------- read: which name gets which piece? ---------- */
export const SAMPLES = ["Amara;Water;12", "  Luis;Blue Hour;31", "Chen;The Night Sky;science;5", "desk\\tray;new books;3"];
export const SEPARATORS = ["IFS=", "IFS=';'", "(IFS not set)"] as const;
export const NAMES = ["line", "member rest", "member title days"] as const;
export type Separator = (typeof SEPARATORS)[number];
/** What `read` puts into each name, for one line of a file. */
export function readInto(line: string, sep: Separator, names: (typeof NAMES)[number], raw: boolean) {
  const keys = names.split(" "), text = raw ? line : line.replace(/\\(.)/g, "$1");
  let rest = sep === "(IFS not set)" ? text.replace(/^[ \t]+|[ \t]+$/g, "") : text;
  return keys.map((name, i) => {
    let value = rest;
    const cut = i === keys.length - 1 || sep === "IFS=" ? null : (sep === "IFS=';'" ? /;/ : /[ \t]+/).exec(rest);
    if (cut) { value = rest.slice(0, cut.index); rest = rest.slice(cut.index + cut[0].length); } else rest = "";
    return { name, value };
  });
}
export const readCommand = (sep: Separator, names: string, raw: boolean) => `${sep === "(IFS not set)" ? "" : `${sep} `}read ${raw ? "-r " : ""}${names}`;
const READ_GOALS = [["fields", "Get a member, a title and the days, each into its own name."], ["spaces", "Keep the two spaces at the start of the Luis line."], ["lost", "Make a backslash disappear."]] as const;

export function SplitLabSh() {
  const [line, setLine] = useState(SAMPLES[0]);
  const [sep, setSep] = useState<Separator>("(IFS not set)");
  const [names, setNames] = useState<(typeof NAMES)[number]>("line");
  const [raw, setRaw] = useState(true);
  const [won, setWon] = useState(new Set<string>());
  const change = (l: string, s: Separator, n: (typeof NAMES)[number], r: boolean) => {
    setLine(l); setSep(s); setNames(n); setRaw(r);
    const got = readInto(l, s, n, r);
    add(setWon, [n === "member title days" && s === "IFS=';'" && l.split(";").length === 3 && "fields", l.startsWith("  ") && got[0].value.startsWith("  ") && "spaces", l.includes("\\") && !r && "lost"]);
  };
  return (
    <section className="box turn lab" aria-label="Who gets which piece?">
      <div className="head"><span>Who gets which piece?</span>{count(won, READ_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The line in the file:</p>
        <Pick label="Line" items={SAMPLES} value={line} set={(l) => change(l, sep, names, raw)} />
        <p>What cuts the line:</p>
        <Pick label="IFS" items={SEPARATORS} value={sep} set={(s) => change(line, s, names, raw)} />
        <p>The names after read:</p>
        <Pick label="Names" items={NAMES} value={names} set={(n) => change(line, sep, n, raw)} />
        <div className="row"><button type="button" className="btn" aria-pressed={raw} onClick={() => change(line, sep, names, !raw)}>{raw ? "-r is on" : "-r is off"}</button></div>
        <p><code>{readCommand(sep, names, raw)}</code></p>
        <ul className="sh-files" aria-live="polite">{readInto(line, sep, names, raw).map((p) => <li key={p.name}><b>{p.name}</b><code style={{ whiteSpace: "pre-wrap" }}>[{p.value}]</code></li>)}</ul>
        <p className="muted">The square brackets only show where each value begins and ends.</p>
        <Goals items={READ_GOALS} won={won} />
      </div>
    </section>
  );
}
