"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash Intermediate module "Changing text". The rules are exported, so they can be tested against the real tools. */

const useWon = () => {
  const [won, setWon] = useState(new Set<string>());
  return [won, (...ids: (string | false)[]) => { const n = ids.filter((x): x is string => !!x && !won.has(x)); if (n.length) setWon(new Set([...won, ...n])); }] as const;
};
const screen = (lines: readonly string[]) => <pre className="out" aria-live="polite">{lines.length ? lines.join("\n") : <span className="none">Nothing on the screen.</span>}</pre>;

/* ---------- sed s: old text, new text, g ---------- */
export const HARBOUR = ["Nadia,harbour,14.03.2021", "Owen,harbour,02.11.2022", "Luis,harbour,30.06.2023"] as const;
export const OLDS = [",", ".", "\\.", "[0-9]+", "([0-9]+)\\.([0-9]+)\\.([0-9]+)"] as const;
export const NEWS = [";", "-", "", "<&>", "\\3-\\2-\\1"] as const;
/** `sed -E 's/old/new/g'` for the patterns above. */
export function replaceSh(lines: readonly string[], old: string, put: string, g: boolean): { out: string[]; error?: string } {
  const groups = (old.match(/\(/g) ?? []).length;
  const wanted = Math.max(0, ...[...put.matchAll(/\\(\d)/g)].map((m) => Number(m[1])));
  if (wanted > groups) {
    const at = `s/${old}/${put}/${g ? "g" : ""}`.length;
    return { out: [], error: `sed: -e expression #1, char ${at}: invalid reference \\${wanted} on \`s' command's RHS` };
  }
  return { out: lines.map((l) => l.replace(new RegExp(old, g ? "g" : ""), (...m) => put.replace(/&|\\(\d)/g, (_, n) => m[n ? Number(n) : 0]))) };
}
const REPLACE_GOALS = [["commas", "Turn every comma into a semicolon."], ["wipe", "Replace every sign of every line."], ["date", "Turn the dates around, year first."], ["marks", "Put < and > around every number."], ["refuse", "Make sed refuse the instruction."]] as const;
export function ReplaceLabSh() {
  const [s, setS] = useState({ old: "," as string, put: "-" as string, g: false });
  const [won, win] = useWon();
  const r = replaceSh(HARBOUR, s.old, s.put, s.g);
  const set = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = replaceSh(HARBOUR, n.old, n.put, n.g);
    setS(n);
    win(n.old === "," && n.put === ";" && n.g && "commas", n.old === "." && n.g && !x.error && n.put !== "<&>" && "wipe", x.out[0] === "Nadia,harbour,2021-03-14" && "date", x.out[0] === "Nadia,harbour,<14>.<03>.<2021>" && "marks", !!x.error && "refuse");
  };
  return (
    <section className="box turn lab" aria-label="Replace with sed">
      <div className="head"><span>Replace with sed</span>{count(won, REPLACE_GOALS)}</div>
      <div className="pad">
        <pre className="codeview sht-cmd"><code>{HARBOUR.join("\n")}</code></pre>
        <div className="sht-picks">
          <label>Old text (a pattern) <select value={s.old} onChange={(e) => set({ old: e.target.value })}>{OLDS.map((o) => <option key={o}>{o}</option>)}</select></label>
          <label>New text <select value={s.put} onChange={(e) => set({ put: e.target.value })}>{NEWS.map((o) => <option key={o} value={o}>{o || "(nothing)"}</option>)}</select></label>
          <button type="button" className="btn" aria-pressed={s.g} onClick={() => set({ g: !s.g })}>g, every match</button>
        </div>
        <pre className="codeview sht-cmd"><code>{`sed -E 's/${s.old}/${s.put}/${s.g ? "g" : ""}' harbour.txt`}</code></pre>
        {screen(r.error ? [r.error] : r.out)}
        <Goals items={REPLACE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- sed addresses: which lines, and what happens to them ---------- */
export const HILL = ["# Hill branch, list of members", "name;branch;joined", "", "Rosa;hill;2020-05-02", "Chen;hill;2022-08-19", "# Ilse has moved to Harbour", "Samir;hill;2023-02-11", "", "total;3"] as const;
export const ADDRESSES = ["2", "$", "4,7", "/^#/", "/^$/", "/;hill;/", "/^Rosa/,/^$/", "/^total/,/^name/"] as const;
export const ACTIONS = ["d", "p", "-n p"] as const;
export type Action = (typeof ACTIONS)[number];
/** Which lines does the address choose? One boolean for each line. */
export function chosenSh(lines: readonly string[], address: string): boolean[] {
  const hit = (a: string, i: number) => (a === "$" ? i === lines.length - 1 : a.startsWith("/") ? new RegExp(a.slice(1, -1)).test(lines[i]) : i + 1 === Number(a));
  const [from, to] = address.split(",");
  if (!to) return lines.map((_, i) => hit(from, i));
  let open = false;
  return lines.map((_, i) => {
    if (open) { if (hit(to, i)) open = false; return true; }
    return (open = hit(from, i));
  });
}
export const fateSh = (lines: readonly string[], address: string, not: boolean, action: Action) =>
  chosenSh(lines, address).map((c) => { const on = c !== not; return action === "d" ? (on ? 0 : 1) : action === "p" ? (on ? 2 : 1) : on ? 1 : 0; });
export const sedLineSh = (address: string, not: boolean, action: Action) => `sed ${action === "-n p" ? "-n " : ""}'${address}${not ? "!" : ""}${action === "d" ? "d" : "p"}'`;
const LINE_GOALS = [["members", "Show the three members and nothing else."], ["comments", "Remove the two comments and keep all the rest."], ["double", "Let some lines appear twice."], ["range", "Use a range of two patterns whose end is never found."]] as const;
export function LinePickLabSh() {
  const [s, setS] = useState({ address: "2" as string, not: false, action: "d" as Action });
  const [won, win] = useWon();
  const fate = fateSh(HILL, s.address, s.not, s.action);
  const set = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, f = fateSh(HILL, n.address, n.not, n.action).join("");
    setS(n);
    win(f === "000110100" && "members", f === "011110111" && "comments", f.includes("2") && "double", n.address === "/^total/,/^name/" && "range");
  };
  return (
    <section className="box turn lab" aria-label="Choose lines with sed">
      <div className="head"><span>Choose lines with sed</span>{count(won, LINE_GOALS)}</div>
      <div className="pad">
        <div className="sht-picks">
          <label>Address <select value={s.address} onChange={(e) => set({ address: e.target.value })}>{ADDRESSES.map((a) => <option key={a}>{a}</option>)}</select></label>
          <label>Instruction <select value={s.action} onChange={(e) => set({ action: e.target.value as Action })}><option value="d">d, delete</option><option value="p">p, print</option><option value="-n p">p, with the option -n</option></select></label>
          <button type="button" className="btn" aria-pressed={s.not} onClick={() => set({ not: !s.not })}>!, the other lines</button>
        </div>
        <pre className="codeview sht-cmd"><code>{sedLineSh(s.address, s.not, s.action)} hill.txt</code></pre>
        <ol className="sht-lines">{HILL.map((l, i) => <li key={i} className={fate[i] ? "" : "gone"}><code>{l || "(empty line)"}</code><small>{["not shown", "shown", "shown twice"][fate[i]]}</small></li>)}</ol>
        <p className="lab-says" aria-live="polite">{fate.reduce<number>((a, b) => a + b, 0)} lines appear on the screen.</p>
        <Goals items={LINE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- comm: three columns ---------- */
export const FIRST = ["Amara", "Luis", "Nadia", "Owen"] as const;
export const SECOND = ["Amara", "Chen", "Dana", "Emil", "Farah", "Luis"] as const;
export type Column = 1 | 2 | 3;
/** What the two fingers find next. null: both lists are over. */
export const nextSh = (a: string | undefined, b: string | undefined): Column | null => (a === undefined ? (b === undefined ? null : 2) : b === undefined || a < b ? 1 : a === b ? 3 : 2);
export function mergeSh(a: readonly string[], b: readonly string[]) {
  const all: [Column, string][] = [];
  for (let i = 0, k = 0; ;) {
    const c = nextSh(a[i], b[k]);
    if (!c) return all;
    all.push([c, c === 2 ? b[k] : a[i]]);
    if (c !== 2) i++;
    if (c !== 1) k++;
  }
}
/** The lines of `comm`, with the columns in `off` left out. */
export const commSh = (a: readonly string[], b: readonly string[], off: readonly Column[]) =>
  mergeSh(a, b).filter(([c]) => !off.includes(c)).map(([c, t]) => "\t".repeat(([1, 2] as const).filter((x) => x < c && !off.includes(x)).length) + t);
const COMM_GOALS = [["both", "Show only the people who are in both lists."], ["first", "Show only those who are at Harbour alone."], ["none", "Switch off so much that nothing is left."]] as const;
export function CommLabSh() {
  const [off, setOff] = useState<Column[]>([]);
  const [won, win] = useWon();
  const flip = (c: Column) => {
    const n = (off.includes(c) ? off.filter((x) => x !== c) : [...off, c]).sort();
    setOff(n);
    win(n.join("") === "12" && "both", n.join("") === "23" && "first", n.length === 3 && "none");
  };
  return (
    <section className="box turn lab" aria-label="The columns of comm">
      <div className="head"><span>The columns of comm</span>{count(won, COMM_GOALS)}</div>
      <div className="pad">
        <p className="lead-in"><code>a.txt</code> (Harbour): {FIRST.join(", ")}. <code>b.txt</code> (main library): {SECOND.join(", ")}.</p>
        <div className="row" role="group" aria-label="Columns to switch off">{([1, 2, 3] as const).map((c) => <button key={c} type="button" className="btn" aria-pressed={off.includes(c)} onClick={() => flip(c)}>-{c}: hide {["only in a.txt", "only in b.txt", "in both"][c - 1]}</button>)}</div>
        <pre className="codeview sht-cmd"><code>comm {off.length ? `-${off.join("")} ` : ""}a.txt b.txt</code></pre>
        {screen(commSh(FIRST, SECOND, off))}
        <Goals items={COMM_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- two fingers: the student is comm ---------- */
export const PAIRS = [["Sorted lists", FIRST, SECOND], ["Not sorted", ["Nadia", "Owen", "Luis", "Amara"], ["Amara", "Luis", "Chen", "Dana", "Emil", "Farah"]]] as const;
export function FingersLabSh() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(0);
  const [say, setSay] = useState("Look at the two marked names. What do you know about the one that comes first?");
  const [, a, b] = PAIRS[n];
  const steps = mergeSh(a, b), past = steps.slice(0, done), over = done === steps.length;
  const i = past.filter(([c]) => c !== 2).length, k = past.filter(([c]) => c !== 1).length;
  const start = (m: number) => { setN(m); setDone(0); setSay(m ? "The same rule, but the lists are not sorted. Apply it strictly, even if you can see that it goes wrong." : "Look at the two marked names. What do you know about the one that comes first?"); };
  const answer = (c: Column) => {
    const [right, name] = steps[done];
    if (c !== right) return setSay(a[i] === undefined || b[k] === undefined ? "One list is over. Where do the names that are left belong?" : a[i] === b[k] ? "Compare the two marked names once more." : `Which of the two comes first in the alphabet, ${a[i]} or ${b[k]}? Only this one is decided now. In which list is it?`);
    setDone(done + 1);
    if (done + 1 < steps.length) setSay(right === 3 ? `Right. ${name} is in both. Both fingers move on.` : `Right. ${name} is noted as only in list ${right}, and only this finger moves on.`);
    else setSay(n ? "Finished. Amara and Luis are in both lists, but they were noted twice, once for each list. The rule is only right for sorted lists." : "Finished. Every name was looked at once, and nothing was missed.");
  };
  const list = (title: string, l: readonly string[], at: number) => <div><b>{title}</b><ul className="sht-list">{l.map((x, q) => <li key={x} className={q === at ? "now" : q < at ? "past" : ""} aria-current={q === at || undefined}>{x}</li>)}</ul></div>;
  return (
    <section className="box turn lab" aria-label="Two fingers">
      <div className="head"><span>Two fingers</span><small className="muted">{done} of {steps.length} steps</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose the lists">{PAIRS.map(([t], m) => <button key={t} type="button" aria-pressed={m === n} onClick={() => start(m)}>{t}</button>)}</div>
        <div className="sht-two">{list("List 1", a, i)}{list("List 2", b, k)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        {over ? <button type="button" className="btn" onClick={() => start(n)}>Play it again</button>
          : <div className="row" role="group" aria-label="Your decision">{(["Only in list 1", "Only in list 2", "In both"] as const).map((t, c) => <button key={t} type="button" className="btn" onClick={() => answer((c + 1) as Column)}>{t}</button>)}</div>}
        {done > 0 && <p className="small">{([1, 2, 3] as const).map((c) => <span key={c} className="sht-note"><b>{["Only in 1", "Only in 2", "In both"][c - 1]}:</b> {past.filter(([x]) => x === c).map(([, t]) => t).join(", ") || "nobody"}</span>)}</p>}
      </div>
    </section>
  );
}

/* ---------- diff -u: change the new file, read the difference ---------- */
export const OLD_LIST = ["Amara;main", "Chen;main", "Dana;main", "Emil;main", "Farah;main", "Luis;main"] as const;
export const EDITS = [["change", "Dana moves to Hill"], ["remove", "Chen leaves"], ["add", "Zoe joins"], ["move", "Amara goes to the end"]] as const;
export type Edit = (typeof EDITS)[number][0];
export function newListSh(edits: readonly Edit[]) {
  let l: string[] = [...OLD_LIST];
  if (edits.includes("change")) l = l.map((x) => (x === "Dana;main" ? "Dana;hill" : x));
  if (edits.includes("remove")) l = l.filter((x) => x !== "Chen;main");
  if (edits.includes("move")) l = [...l.slice(1), l[0]];
  if (edits.includes("add")) l.push("Zoe;main");
  return l;
}
/** `diff -u` with the labels old and new, for lists so short that there is only one piece. */
export function diffSh(a: readonly string[], b: readonly string[]) {
  const len = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let k = b.length - 1; k >= 0; k--) len[i][k] = a[i] === b[k] ? len[i + 1][k + 1] + 1 : Math.max(len[i + 1][k], len[i][k + 1]);
  const ops: string[] = [];
  for (let i = 0, k = 0; i < a.length || k < b.length;) {
    if (i < a.length && k < b.length && a[i] === b[k]) { ops.push(` ${a[i]}`); i++; k++; }
    else if (i < a.length && (k === b.length || len[i + 1][k] >= len[i][k + 1])) ops.push(`-${a[i++]}`);
    else ops.push(`+${b[k++]}`);
  }
  const changed = ops.flatMap((o, i) => (o[0] === " " ? [] : [i]));
  if (!changed.length) return [];
  const from = Math.max(0, changed[0] - 3), part = ops.slice(from, changed.at(-1)! + 4);
  const size = (not: string) => part.filter((o) => o[0] !== not).length;
  return ["--- old", "+++ new", `@@ -${from + 1},${size("+")} +${from + 1},${size("-")} @@`, ...part];
}
const DIFF_GOALS = [["pair", "Get exactly one - line and one + line for the same person, with different text."], ["moved", "Get the same line once with - and once with +."], ["short", "Make the second number after + smaller than the one after -."], ["back", "Go back to equal files after a change. What does diff print?"]] as const;
export function DiffLabSh() {
  const [edits, setEdits] = useState<Edit[]>([]);
  const [won, win] = useWon();
  const out = diffSh(OLD_LIST, newListSh(edits));
  const flip = (e: Edit) => {
    const n = edits.includes(e) ? edits.filter((x) => x !== e) : [...edits, e];
    setEdits(n);
    win(n.join() === "change" && "pair", n.includes("move") && "moved", n.includes("remove") && !n.includes("add") && "short", !n.length && "back");
  };
  return (
    <section className="box turn lab" aria-label="Make a difference">
      <div className="head"><span>Make a difference</span>{count(won, DIFF_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Both files begin with the same six members. Edit the new one:</p>
        <div className="row" role="group" aria-label="Edits">{EDITS.map(([e, t]) => <button key={e} type="button" className="btn" aria-pressed={edits.includes(e)} onClick={() => flip(e)}>{t}</button>)}</div>
        <pre className="codeview sht-cmd"><code>diff -u --label old --label new old.txt new.txt</code></pre>
        {screen(out)}
        <p className="lab-says" aria-live="polite">Exit status: {out.length ? "1, the files are different." : "0, no difference."}</p>
        <Goals items={DIFF_GOALS} won={won} />
      </div>
    </section>
  );
}
