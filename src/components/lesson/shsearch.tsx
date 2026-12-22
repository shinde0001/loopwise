"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash module "Searching and combining". The rules are exported, so they can be tested against real Bash. */

export const LOG = ["09:02 OK search Water", "09:05 OK login Amara", "09:07 ERROR login Luis", "09:08 OK login Luis", "09:31 OK search bees", "10:12 ERROR printer offline", "10:15 ERROR printer offline", "10:40 OK printer online", "11:03 OK login Chen", "11:47 ERROR login Dana", "11:48 ERROR login Dana", "11:50 OK login Dana", "12:26 OK search bridges", "13:09 OK login Emil", "15:55 ERROR disk almost full"];
export const LOANS = ["member;title;kind;days", "Amara;Water;science;12", "Luis;Blue Hour;novel;31", "Chen;The Night Sky;science;5", "Amara;Ten Bridges;history;44", "Dana;Glass Harbour;novel;9", "Luis;Water;science;28", "Emil;The Long River;novel;17", "Chen;Blue Hour;novel;3", "Dana;Bread and Salt;history;36", "Amara;The Last Lighthouse;novel;21", "Farah;How Bees Think;science;14", "Emil;A Winter in Oslo;novel;40"];

const screen = (lines: string[], none = "Nothing on the screen.") => <pre tabIndex={0} className="out" aria-live="polite">{lines.length ? lines.join("\n") : <span className="none">{none}</span>}</pre>;
const useWon = () => {
  const [won, setWon] = useState(new Set<string>());
  return [won, (...ids: (string | false)[]) => { const n = ids.filter((x): x is string => !!x && !won.has(x)); if (n.length) setWon(new Set([...won, ...n])); }] as const;
};

/* ---------- grep: choose the word and the options ---------- */
export const WORDS = ["ERROR", "error", "printer", "login", "Dana"] as const;
export const FLAGS = [["i", "-i, ignore case"], ["v", "-v, the other lines"], ["n", "-n, line numbers"], ["c", "-c, only count"]] as const;
export type Flags = Partial<Record<(typeof FLAGS)[number][0], boolean>>;
export function grepSh(lines: readonly string[], word: string, f: Flags) {
  const low = (s: string) => (f.i ? s.toLowerCase() : s);
  const hit = lines.map((l, i) => [l, i + 1] as const).filter(([l]) => low(l).includes(low(word)) !== !!f.v);
  return f.c ? [String(hit.length)] : hit.map(([l, i]) => (f.n ? `${i}:${l}` : l));
}
const GREP_GOALS = [["small", "Find the error lines although you search for error in small letters."], ["rest", "Show the 9 lines without ERROR."], ["count", "Let grep count the printer lines."]] as const;
export function GrepLabSh() {
  const [word, setWord] = useState<string>("printer");
  const [f, setF] = useState<Flags>({});
  const [won, win] = useWon();
  const set = (w: string, flags: Flags) => {
    setWord(w); setF(flags);
    win(w === "error" && !!flags.i && !flags.v && !flags.c && "small", w.toLowerCase() === "error" && !!flags.v && !flags.c && (w === "ERROR" || !!flags.i) && "rest", w === "printer" && !!flags.c && !flags.v && "count");
  };
  const opts = FLAGS.filter(([k]) => f[k]).map(([k]) => `-${k} `).join("");
  return (
    <section className="box turn lab" aria-label="Ask the log">
      <div className="head"><span>Ask the log</span>{count(won, GREP_GOALS)}</div>
      <div className="pad">
        <div className="row"><label>Text to look for <select className="sh-wide" value={word} onChange={(e) => set(e.target.value, f)}>{WORDS.map((w) => <option key={w}>{w}</option>)}</select></label></div>
        <div className="row" role="group" aria-label="Options">{FLAGS.map(([k, say]) => <button key={k} type="button" className="btn" aria-pressed={!!f[k]} onClick={() => set(word, { ...f, [k]: !f[k] })}>{say}</button>)}</div>
        <p className="mono sh-line">grep {opts}{word} logs/access.log</p>
        {screen(grepSh(LOG, word, f))}
        <Goals items={GREP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- cut: choose the delimiter and the fields ---------- */
export const DELIMS = [["';'", ";", "semicolon"], ["' '", " ", "space"], ["','", ",", "comma"]] as const;
export function cutSh(line: string, d: string, fields: readonly number[]) {
  if (!line.includes(d)) return line;
  return line.split(d).filter((_, i) => fields.includes(i + 1)).join(d);
}
const CUT_GOALS = [["titles", "Show only the titles."], ["two", "Show the member and the days together."], ["whole", "Choose a delimiter that makes cut print the whole lines."]] as const;
export function CutLabSh() {
  const [d, setD] = useState(1);
  const [fields, setFields] = useState<number[]>([1]);
  const [won, win] = useWon();
  const set = (di: number, fs: number[]) => {
    setD(di); setFields(fs);
    win(di === 0 && fs.join() === "2" && "titles", di === 0 && fs.join() === "1,4" && "two", di !== 0 && fs.length > 0 && LOANS.slice(0, 4).every((l) => cutSh(l, DELIMS[di][1], fs) === l) && "whole");
  };
  const [shown, char] = DELIMS[d];
  return (
    <section className="box turn lab" aria-label="Cut the loan list">
      <div className="head"><span>Cut the loan list</span>{count(won, CUT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Delimiter">{DELIMS.map(([q, , name], i) => <button key={q} type="button" className="btn" aria-pressed={i === d} onClick={() => set(i, fields)}>{name}</button>)}</div>
        <div className="row" role="group" aria-label="Fields to keep">{[1, 2, 3, 4].map((n) => <button key={n} type="button" className="btn" aria-pressed={fields.includes(n)} onClick={() => set(d, fields.includes(n) ? fields.filter((x) => x !== n) : [...fields, n].sort())}>field {n}</button>)}</div>
        <p className="mono sh-line">{fields.length ? `cut -d ${shown} -f ${fields.join(",")} loans.csv` : "Choose at least one field."}</p>
        <p className="muted small">The first four lines of the file:</p>
        <pre tabIndex={0} className="out">{LOANS.slice(0, 4).join("\n")}</pre>
        <p className="muted small">What cut prints for them:</p>
        {screen(fields.length ? LOANS.slice(0, 4).map((l) => cutSh(l, char, fields)) : [])}
        <Goals items={CUT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- sort and uniq ---------- */
export const PILE = ["9 pens", "10 maps", "tea", "2 keys", "tea", "Tea", "9 pens"];
export interface SortSet { sort: boolean; n: boolean; r: boolean; uniq: boolean }
const bytes = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
const leading = (s: string) => Number(s.match(/^\s*-?\d+/)?.[0] ?? 0);
/** `sort [-n] [-r]` and then `uniq -c`, in the C.UTF-8 order, for plain ASCII lines. */
export function sortSh(lines: readonly string[], s: SortSet) {
  let out = [...lines];
  if (s.sort) {
    out.sort((a, b) => (s.n ? leading(a) - leading(b) : 0) || bytes(a, b));
    if (s.r) out.reverse();
  }
  if (!s.uniq) return out;
  const groups: [number, string][] = [];
  for (const l of out) { const last = groups.at(-1); if (last && last[1] === l) last[0]++; else groups.push([1, l]); }
  return groups.map(([c, l]) => `${String(c).padStart(7)} ${l}`);
}
const SORT_GOALS = [["small", "Put 2 keys before 9 pens and 9 pens before 10 maps."], ["wrong", "Let uniq -c count tea in two places."], ["right", "Count every line correctly: tea only once, with 2 in front."]] as const;
export function SortLabSh() {
  const [s, setS] = useState<SortSet>({ sort: false, n: false, r: false, uniq: false });
  const [won, win] = useWon();
  const flip = (k: keyof SortSet) => {
    const t = { ...s, [k]: !s[k] };
    setS(t);
    win(t.sort && t.n && !t.r && !t.uniq && "small", !t.sort && t.uniq && "wrong", t.sort && t.uniq && "right");
  };
  const flags = (s.n ? " -n" : "") + (s.r ? " -r" : "");
  const line = s.sort ? (s.uniq ? `sort${flags} pile.txt > sorted.txt\nuniq -c sorted.txt` : `sort${flags} pile.txt`) : s.uniq ? "uniq -c pile.txt" : "cat pile.txt";
  const button = (k: keyof SortSet, say: string, off = false) => <button type="button" className="btn" aria-pressed={s[k]} disabled={off} onClick={() => flip(k)}>{say}</button>;
  return (
    <section className="box turn lab" aria-label="Sort and count">
      <div className="head"><span>Sort and count</span>{count(won, SORT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The file <code>pile.txt</code> has seven lines: {PILE.join(", ")}.</p>
        <div className="row" role="group" aria-label="Commands">{button("sort", "sort")}{button("n", "-n, as numbers", !s.sort)}{button("r", "-r, reverse", !s.sort)}{button("uniq", "uniq -c")}</div>
        <pre tabIndex={0} className="codeview sh-cmd"><code>{line}</code></pre>
        {screen(sortSh(PILE, s))}
        <Goals items={SORT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- pipes: grow a pipe one step at a time ---------- */
export const STAGES = ["cut -d ';' -f 1", "tail -n +2", "sort", "uniq -c", "sort -n -r", "head -n 3"] as const;
export type Stage = (typeof STAGES)[number];
const plain = { sort: true, n: false, r: false, uniq: false };
export function pipeSh(stages: readonly Stage[], input: readonly string[] = LOANS) {
  return stages.reduce<string[]>((lines, st) =>
    st === "cut -d ';' -f 1" ? lines.map((l) => cutSh(l, ";", [1]))
    : st === "tail -n +2" ? lines.slice(1)
    : st === "sort" ? sortSh(lines, plain)
    : st === "uniq -c" ? sortSh(lines, { ...plain, sort: false, uniq: true })
    : st === "sort -n -r" ? sortSh(lines, { ...plain, n: true, r: true })
    : lines.slice(0, 3), [...input]);
}
const PIPE_GOALS = [["names", "Get the names without the heading."], ["split", "Count before you sort, and see a name counted in several places."], ["top", "Get the three members with the most loans."]] as const;
export function PipeLabSh() {
  const [list, setList] = useState<Stage[]>([]);
  const [won, win] = useWon();
  const set = (l: Stage[]) => {
    setList(l);
    const out = pipeSh(l).join("\n");
    win(out === pipeSh(["cut -d ';' -f 1", "tail -n +2"]).join("\n") && "names", l.includes("uniq -c") && l.includes("cut -d ';' -f 1") && !l.slice(0, l.indexOf("uniq -c")).includes("sort") && "split", out === pipeSh(STAGES).join("\n") && "top");
  };
  return (
    <section className="box turn lab" aria-label="Build a pipe">
      <div className="head"><span>Build a pipe</span>{count(won, PIPE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Add one step at a time to <code>cat loans.csv</code>, and watch what comes out at the end.</p>
        <div className="row" role="group" aria-label="Add a step">{STAGES.map((s) => <button key={s} type="button" className="btn mono" disabled={list.length >= 7} onClick={() => set([...list, s])}>| {s}</button>)}</div>
        <pre tabIndex={0} className="codeview sh-cmd"><code>{["cat loans.csv", ...list].join(" |\n  ")}</code></pre>
        <div className="row"><button type="button" className="btn quiet" disabled={!list.length} onClick={() => set(list.slice(0, -1))}>Remove the last step</button><button type="button" className="btn quiet" disabled={!list.length} onClick={() => set([])}>Start over</button></div>
        {screen(pipeSh(list))}
        <Goals items={PIPE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- find: walk through the practice folder ---------- */
const file = (p: string) => [p, "f"] as const, dir = (p: string) => [p, "d"] as const;
export const TREE: readonly (readonly [string, "f" | "d"])[] = [
  dir("."), file("./.settings"), dir("./books"), ...["history", "novels", "science"].map((n) => file(`./books/${n}.txt`)), file("./loans.csv"),
  dir("./logs"), ...["access", "backup", "door"].map((n) => file(`./logs/${n}.log`)), file("./members.txt"),
  dir("./old"), ...["my notes.tmp", "notes.tmp", "report-2023.txt", "report-2024.txt"].map((n) => file(`./old/${n}`)),
  dir("./photos"), file("./photos/entrance.png"), ...[1, 2, 3, 4].map((n) => file(`./photos/room-${n}.jpg`)), file("./todo.txt"), file("./welcome.txt"),
];
export const STARTS = [".", "old", "logs", "photos"] as const;
export const PATTERNS = ["", "*.txt", "*.log", "*.tmp", "report*", "report", "*o*"] as const;
export const KINDS = ["", "f", "d"] as const;
/** `find start [-type kind] [-name pattern]`, sorted. The patterns here use only the star. */
export function findSh(start: string, pattern: string, kind: string) {
  const top = start === "." ? "." : `./${start}`;
  const match = new RegExp(`^${pattern.split("*").map((x) => x.replace(/[.?+^$()[\]{}|\\]/g, "\\$&")).join(".*")}$`);
  return TREE.filter(([p, k]) => (p === top || p.startsWith(`${top}/`)) && (!kind || k === kind) && (!pattern || match.test(p.split("/").at(-1)!)))
    .map(([p]) => (start === "." ? p : p.slice(2))).sort(bytes);
}
const FIND_GOALS = [["reports", "Find only the two reports."], ["folders", "List the folders, and nothing else."], ["none", "Search for something that gives no result at all."]] as const;
export function FindLabSh() {
  const [start, setStart] = useState<string>(".");
  const [pattern, setPattern] = useState<string>("");
  const [kind, setKind] = useState<string>("");
  const [won, win] = useWon();
  const set = (s: string, p: string, k: string) => {
    setStart(s); setPattern(p); setKind(k);
    const out = findSh(s, p, k);
    win(out.length === 2 && out.every((x) => x.includes("report")) && "reports", k === "d" && !p && s === "." && "folders", !out.length && "none");
  };
  return (
    <section className="box turn lab" aria-label="Search the folders">
      <div className="head"><span>Search the folders</span>{count(won, FIND_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <label>Start <select className="sh-wide" value={start} onChange={(e) => set(e.target.value, pattern, kind)}>{STARTS.map((s) => <option key={s}>{s}</option>)}</select></label>
          <label>-name <select className="sh-wide" value={pattern} onChange={(e) => set(start, e.target.value, kind)}>{PATTERNS.map((p) => <option key={p} value={p}>{p || "not used"}</option>)}</select></label>
          <label>-type <select className="sh-wide" value={kind} onChange={(e) => set(start, pattern, e.target.value)}>{KINDS.map((k) => <option key={k} value={k}>{k || "not used"}</option>)}</select></label>
        </div>
        <p className="mono sh-line">find {start}{kind && ` -type ${kind}`}{pattern && ` -name '${pattern}'`} | sort</p>
        {screen(findSh(start, pattern, kind))}
        <Goals items={FIND_GOALS} won={won} />
      </div>
    </section>
  );
}
