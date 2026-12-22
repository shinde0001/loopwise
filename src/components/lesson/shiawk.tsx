"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash Intermediate module "Reports with awk". The rules are exported, so they can be tested against real awk. */

export const LOANS = ["member;title;kind;days", "Amara;Water;science;12", "Luis;Blue Hour;novel;31", "Chen;The Night Sky;science;5", "Amara;Ten Bridges;history;44", "Dana;Glass Harbour;novel;9", "Luis;Water;science;28"] as const;
const cells = (l: string) => l.split(";");

const useWon = () => {
  const [won, setWon] = useState(new Set<string>());
  return [won, (...ids: (string | false)[]) => { const n = ids.filter((x): x is string => !!x && !won.has(x)); if (n.length) setWon(new Set([...won, ...n])); }] as const;
};
function Pick<T extends string>({ label, all, value, set, say = (x) => x }: { label: string; all: readonly T[]; value: T; set: (x: T) => void; say?: (x: T) => string }) {
  return <div className="row awk-row" role="group" aria-label={label}><span className="awk-who">{label}</span>{all.map((x) => <button key={x} type="button" className="btn mono" aria-pressed={x === value} onClick={() => set(x)}>{say(x)}</button>)}</div>;
}
const Screen = ({ lines }: { lines: string[] }) => <pre className="out" aria-live="polite">{lines.length ? lines.join("\n") : <span className="none">Nothing on the screen.</span>}</pre>;

/* ---------- pattern { action } ---------- */
export const CONDS = ["", "$4 > 30", "NR > 1 && $4 > 30", '$1 == "Amara"', "/Water/"] as const;
export const ACTS = ["print $0", "print $2", "print $1, $4", "print NR, $1", "print NF"] as const;
export type Cond = (typeof CONDS)[number];
export type Act = (typeof ACTS)[number];
export const awkProgram = (c: Cond, a: Act) => `${c}${c ? " " : ""}{ ${a} }`;
/** What awk -F ';' prints for this condition and action on the lines of LOANS. */
export function awkPickSh(cond: Cond, act: Act): string[] {
  return LOANS.flatMap((line, i) => {
    const f = cells(line), nr = i + 1;
    // A heading has no number in field 4, so awk compares it as text: "days" comes after "30".
    const over = Number.isNaN(Number(f[3])) ? f[3] > "30" : Number(f[3]) > 30;
    const yes = cond === "" || (cond === "$4 > 30" ? over : cond === "NR > 1 && $4 > 30" ? nr > 1 && over : cond === '$1 == "Amara"' ? f[0] === "Amara" : line.includes("Water"));
    if (!yes) return [];
    return [act === "print $0" ? line : act === "print $2" ? f[1] : act === "print $1, $4" ? `${f[0]} ${f[3]}` : act === "print NR, $1" ? `${nr} ${f[0]}` : String(f.length)];
  });
}
const PICK_GOALS = [["late", "Print the whole lines of the loans over 30 days, without the heading."], ["sneak", "Find a condition that lets the heading slip in with the late loans."], ["titles", "Print only the titles of Amara's two books."]] as const;
export function AwkPickLabSh() {
  const [c, setC] = useState<Cond>("");
  const [a, setA] = useState<Act>("print $0");
  const [won, win] = useWon();
  const set = (cond: Cond, act: Act) => {
    setC(cond); setA(act);
    win(cond === "NR > 1 && $4 > 30" && act === "print $0" && "late", cond === "$4 > 30" && "sneak", cond === '$1 == "Amara"' && act === "print $2" && "titles");
  };
  return (
    <section className="box turn lab" aria-label="Choose lines and fields">
      <div className="head"><span>Choose lines, then fields</span>{count(won, PICK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The file holds these lines:</p>
        <pre className="out">{LOANS.join("\n")}</pre>
        <Pick label="Which lines" all={CONDS} value={c} set={(x) => set(x, a)} say={(x) => x || "every line"} />
        <Pick label="Do what" all={ACTS} value={a} set={(x) => set(c, x)} />
        <p className="mono awk-line">{`awk -F ';' '${awkProgram(c, a)}' loans.csv`}</p>
        <Screen lines={awkPickSh(c, a)} />
        <Goals items={PICK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- variables that live from line to line ---------- */
export const SETS = { "days on loan": [12, 31, 5, 44], "cellar degrees": [-4, -9, -2], "empty file": [] } as const;
export const RULES = ["$1 > max { max = $1 }", "NR == 1 || $1 > max { max = $1 }"] as const;
export type SetName = keyof typeof SETS;
export type Rule = (typeof RULES)[number];
export interface Running { n: number; sum: number; max: number | null }
/** The variables after the first `read` lines. null means that max was never set. */
export function runningSh(name: SetName, rule: Rule, read: number): Running {
  return (SETS[name] as readonly number[]).slice(0, read).reduce<Running>((s, x, i) => {
    const take = (rule === RULES[1] && i === 0) || x > (s.max ?? 0);
    return { n: s.n + 1, sum: s.sum + x, max: take ? x : s.max };
  }, { n: 0, sum: 0, max: null });
}
/** What the END block prints. */
export const endSh = (r: Running) => (r.n > 0 ? [`${r.n} lines, sum ${r.sum}, average ${Number((r.sum / r.n).toPrecision(6))}`, `largest [${r.max ?? ""}]`] : ["no data"]);
export const runningProgram = (rule: Rule) => `{ n++; sum += $1 }\n${rule}\nEND {\n  if (n > 0) {\n    print n " lines, sum " sum ", average " sum / n\n    print "largest [" max "]"\n  } else print "no data"\n}`;
const RUN_GOALS = [["average", "Read all the days on loan, and let END print the average."], ["wrong", "Find numbers for which the short rule names no largest one."], ["empty", "Run END for the empty file."]] as const;
export function RunningLabSh() {
  const [name, setName] = useState<SetName>("days on loan");
  const [rule, setRule] = useState<Rule>(RULES[0]);
  const [read, setRead] = useState(0);
  const [ended, setEnded] = useState(false);
  const [won, win] = useWon();
  const all = SETS[name] as readonly number[];
  const r = runningSh(name, rule, read);
  const restart = (n: SetName, q: Rule) => { setName(n); setRule(q); setRead(0); setEnded(false); };
  const end = () => { setEnded(true); win(name === "days on loan" && "average", name === "cellar degrees" && rule === RULES[0] && "wrong", name === "empty file" && "empty"); };
  return (
    <section className="box turn lab" aria-label="Add up line by line">
      <div className="head"><span>Line by line</span>{count(won, RUN_GOALS)}</div>
      <div className="pad">
        <Pick label="The file" all={Object.keys(SETS) as SetName[]} value={name} set={(x) => restart(x, rule)} />
        <Pick label="The rule" all={RULES} value={rule} set={(x) => restart(name, x)} />
        <pre className="out">{runningProgram(rule)}</pre>
        <p className="mono awk-line">Lines of the file: {all.length ? all.map((x, i) => <span key={i} className={i < read ? "awk-read" : ""}>{x} </span>) : "none"}</p>
        <div className="row"><button type="button" className="btn" disabled={read >= all.length} onClick={() => setRead(read + 1)}>Read the next line</button><button type="button" className="btn" disabled={read < all.length || ended} onClick={end}>Run END</button><button type="button" className="btn quiet" onClick={() => restart(name, rule)}>Start over</button></div>
        <p className="mono awk-line" aria-live="polite">n = {r.n}, sum = {r.sum}, max = {r.max ?? "empty"}</p>
        <Screen lines={ended ? endSh(r) : []} />
        <Goals items={RUN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- an array with names as keys ---------- */
export const KEYS = ["$1", "$3", '$1 ";" $3'] as const;
export const ADDS = ["++", " += $4"] as const;
export type Key = (typeof KEYS)[number];
export type Add = (typeof ADDS)[number];
export const groupProgram = (k: Key, a: Add) => `NR > 1 { total[${k}]${a} }\nEND { for (k in total) print k ";" total[k] }`;
/** The array after the first `read` loans (the heading is skipped), in the order in which keys first appear. */
export function groupSh(key: Key, add: Add, read: number): [string, number][] {
  const m = new Map<string, number>();
  for (const line of LOANS.slice(1, 1 + read)) {
    const f = cells(line), k = key === "$1" ? f[0] : key === "$3" ? f[2] : `${f[0]};${f[2]}`;
    m.set(k, (m.get(k) ?? 0) + (add === "++" ? 1 : Number(f[3])));
  }
  return [...m];
}
const GROUP_GOALS = [["count", "Count the loans of each member."], ["days", "Add up the days for each kind of book."], ["two", "Use member and kind together as one key."]] as const;
export function GroupLabSh() {
  const [k, setK] = useState<Key>("$1");
  const [a, setA] = useState<Add>("++");
  const [read, setRead] = useState(0);
  const [won, win] = useWon();
  const rows = LOANS.slice(1), entries = groupSh(k, a, read);
  const step = (n: number) => { setRead(n); if (n === rows.length) win(k === "$1" && a === "++" && "count", k === "$3" && a === " += $4" && "days", k === '$1 ";" $3' && "two"); };
  return (
    <section className="box turn lab" aria-label="Fill an array">
      <div className="head"><span>Fill the array</span>{count(won, GROUP_GOALS)}</div>
      <div className="pad">
        <Pick label="Key" all={KEYS} value={k} set={(x) => { setK(x); setRead(0); }} />
        <Pick label="Change" all={ADDS} value={a} set={(x) => { setA(x); setRead(0); }} say={(x) => x.trim()} />
        <pre className="out">{groupProgram(k, a)}</pre>
        <p className="mono awk-line">{read ? rows[read - 1] : "No line read yet."}</p>
        <div className="row"><button type="button" className="btn" disabled={read >= rows.length} onClick={() => step(read + 1)}>Read the next line</button><button type="button" className="btn" disabled={read >= rows.length} onClick={() => step(rows.length)}>Read the rest</button><button type="button" className="btn quiet" onClick={() => setRead(0)}>Start over</button></div>
        <ul className="awk-array" aria-live="polite">{entries.map(([key, v]) => <li key={key} className="mono">total[&quot;{key}&quot;] = {v}</li>)}</ul>
        <Goals items={GROUP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- printf: widths ---------- */
export const ROWS = [["Amara", 77, 25.67], ["Luis", 59, 29.5], ["Chen", 8, 4], ["Bartholomew", 102, 34]] as const;
export const NAMES = ["%s", "%8s", "%-8s", "%-12s"] as const;
export const NUMS = ["%d", "%4d", "%-4d"] as const;
export const AVGS = ["%s", "%.1f", "%6.1f"] as const;
export interface Formats { name: (typeof NAMES)[number]; num: (typeof NUMS)[number]; avg: (typeof AVGS)[number] }
export const formatText = (f: Formats) => `${f.name}|${f.num}|${f.avg}\\n`;
const pad = (text: string, spec: string) => {
  const [, left, width] = /^%(-?)(\d*)/.exec(spec)!;
  return left ? text.padEnd(+width) : text.padStart(+width);
};
/** What awk prints with printf for the four rows. The bars show where each column ends. */
export const widthSh = (f: Formats) => ROWS.map(([n, days, avg]) => `${pad(n, f.name)}|${pad(String(days), f.num)}|${pad(f.avg === "%s" ? String(avg) : avg.toFixed(1), f.avg)}`);
const WIDTH_GOALS = [["straight", "Make all the bars stand under each other, with the names at the left."], ["broken", "Keep a width of 8 for the names and see which line it cannot hold."], ["right", "Put names and numbers at the right edge of their columns."]] as const;
export function WidthLabSh() {
  const [f, setF] = useState<Formats>({ name: "%s", num: "%d", avg: "%s" });
  const [won, win] = useWon();
  const set = (p: Partial<Formats>) => {
    const t = { ...f, ...p };
    setF(t);
    win(t.name === "%-12s" && t.num !== "%d" && t.avg === "%6.1f" && "straight", (t.name === "%8s" || t.name === "%-8s") && "broken", t.name === "%8s" && t.num === "%4d" && t.avg === "%6.1f" && "right");
  };
  return (
    <section className="box turn lab" aria-label="Set the widths">
      <div className="head"><span>Set the widths</span>{count(won, WIDTH_GOALS)}</div>
      <div className="pad">
        <Pick label="Name" all={NAMES} value={f.name} set={(x) => set({ name: x })} />
        <Pick label="Days" all={NUMS} value={f.num} set={(x) => set({ num: x })} />
        <Pick label="Average" all={AVGS} value={f.avg} set={(x) => set({ avg: x })} />
        <p className="mono awk-line">{`printf "${formatText(f)}", name, days, average`}</p>
        <Screen lines={widthSh(f)} />
        <Goals items={WIDTH_GOALS} won={won} />
      </div>
    </section>
  );
}
