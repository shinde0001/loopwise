"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash Intermediate module "Arrays". The rules are exported, so they can be tested against real Bash. */

const useWon = () => {
  const [won, setWon] = useState(new Set<string>());
  return [won, (...ids: (string | false)[]) => { const n = ids.filter((x): x is string => !!x && !won.has(x)); if (n.length) setWon(new Set([...won, ...n])); }] as const;
};
const Words = ({ words }: { words: readonly string[] }) => (
  <ol className="shia-words">{words.map((w, i) => <li key={i} className="mono">{w}</li>)}</ol>
);

/* ---------- arrays: which words does an expansion give? ---------- */
export const CALLERS = ["Mary Ann", "Luis", "Chen", "Jean Paul Roux"] as const;
export const FORMS = ['"${a[@]}"', '"${a[*]}"', "${a[@]}", "${a[*]}"] as const;
export type FormSh = (typeof FORMS)[number];
export function expandSh(items: readonly string[], form: FormSh): string[] {
  if (form === '"${a[@]}"') return [...items];
  if (form === '"${a[*]}"') return [items.join(" ")];
  return items.flatMap((x) => x.split(" "));
}
const EXPAND_GOALS = [["each", "Give exactly one word for each name, with at least one name that has a space."], ["one", "Turn two or more names into one single word."], ["more", "Get more words than there are names."]] as const;
export function ExpandLabSh() {
  const [items, setItems] = useState<string[]>(["Luis"]);
  const [form, setForm] = useState<FormSh>("${a[@]}");
  const [won, win] = useWon();
  const set = (l: string[], f: FormSh) => {
    setItems(l); setForm(f);
    const w = expandSh(l, f);
    win(f === FORMS[0] && l.some((x) => x.includes(" ")) && "each", l.length > 1 && w.length === 1 && "one", w.length > l.length && l.length > 0 && "more");
  };
  const words = expandSh(items, form);
  return (
    <section className="box turn lab" aria-label="How many words">
      <div className="head"><span>How many words?</span>{count(won, EXPAND_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the names in the array, then the way you write it. The boxes show what the command receives.</p>
        <div className="row" role="group" aria-label="Names in the array">{CALLERS.map((c) => <button key={c} type="button" className="btn" aria-pressed={items.includes(c)} onClick={() => set(items.includes(c) ? items.filter((x) => x !== c) : [...items, c], form)}>{c}</button>)}</div>
        <div className="row" role="group" aria-label="How you write it">{FORMS.map((f) => <button key={f} type="button" className="btn mono" aria-pressed={f === form} onClick={() => set(items, f)}>{f}</button>)}</div>
        <p className="mono shia-line">a=({items.map((x) => `'${x}'`).join(" ")})<br />some_command {form}</p>
        <div aria-live="polite"><p className="lab-says">{`${items.length} ${items.length === 1 ? "name" : "names"} in the array, ${words.length} ${words.length === 1 ? "word" : "words"} for the command.`}</p><Words words={words} /></div>
        <Goals items={EXPAND_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- finding by name: counting with and without declare -A ---------- */
export const LOANS = ["Amara", "Luis", "Amara", "Chen", "Luis", "Amara"] as const;
/** The array after the first n loans. Without declare -A, every name in [ ] is worked out as the number 0. */
export function tallySh(n: number, declared: boolean): [string, number][] {
  const t = new Map<string, number>();
  for (const name of LOANS.slice(0, n)) {
    const key = declared ? name : "0";
    t.set(key, (t.get(key) ?? 0) + 1);
  }
  return [...t];
}
const TALLY_GOALS = [["all", "Count all six loans, with declare -A."], ["pair", "Stop at a moment when two members have 2 loans each."], ["lost", "Count at least three loans without declare -A."]] as const;
export function TallyLabSh() {
  const [n, setN] = useState(0);
  const [declared, setDeclared] = useState(true);
  const [won, win] = useWon();
  const set = (m: number, d: boolean) => {
    setN(m); setDeclared(d);
    win(d && m === LOANS.length && "all", d && tallySh(m, d).filter(([, c]) => c === 2).length === 2 && "pair", !d && m >= 3 && "lost");
  };
  const rows = tallySh(n, declared);
  return (
    <section className="box turn lab" aria-label="Count the loans">
      <div className="head"><span>Count the loans</span>{count(won, TALLY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The loop reads one name after another and adds 1 under that name.</p>
        <p className="mono shia-line">{declared ? "declare -A count" : "# no declare -A"}<br />count[$name]=$(( ${"{"}count[$name]:-0{"}"} + 1 ))</p>
        <ol className="shia-words" aria-label="Loans">{LOANS.map((x, i) => <li key={i} className={`mono${i < n ? "" : " shia-wait"}`}>{x}<span className="sr">{i < n ? ", counted" : ", waiting"}</span></li>)}</ol>
        <div className="row"><button type="button" className="btn" disabled={n === LOANS.length} onClick={() => set(n + 1, declared)}>Read the next name</button><button type="button" className="btn" aria-pressed={declared} onClick={() => set(n, !declared)}>declare -A</button><button type="button" className="btn quiet" disabled={!n} onClick={() => set(0, declared)}>Start over</button></div>
        <div aria-live="polite">
          <table className="shia-table"><thead><tr><th scope="col">Key</th><th scope="col">Value</th></tr></thead><tbody>{rows.map(([k, c]) => <tr key={k}><td className="mono">{k}</td><td className="mono">{c}</td></tr>)}</tbody></table>
          <p className="lab-says">{!n ? "The array is empty." : declared ? `${rows.length} ${rows.length === 1 ? "key" : "keys"}: one for each different name.` : "One key, 0. Every name was taken as a calculation, and an unknown word counts as 0."}</p>
        </div>
        <Goals items={TALLY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- building a command: an array against one long text ---------- */
export const FLAGS = ["-i", "-n", "-w"] as const;
export const WANTED = ["Water", "Blue Hour"] as const;
export const STYLES = { array: "An array", text: "One text", quoted: "One text with quotes inside" } as const;
export type StyleSh = keyof typeof STYLES;
export function wordsSh(flags: readonly string[], wanted: string, style: StyleSh) {
  if (style === "array") return ["grep", ...flags, wanted, "loans.csv"];
  const q = style === "quoted" ? "'" : "";
  return ["grep", ...flags, `${q}${wanted}${q}`, "loans.csv"].join(" ").split(" ");
}
export function codeSh(flags: readonly string[], wanted: string, style: StyleSh) {
  const opts = flags.length ? `cmd+=(${flags.join(" ")})\n` : "";
  if (style === "array") return `cmd=(grep)\n${opts}cmd+=('${wanted}' loans.csv)\n"\${cmd[@]}"`;
  const inner = style === "quoted" ? `'${wanted}'` : wanted;
  return `cmd="${["grep", ...flags, inner, "loans.csv"].join(" ")}"\n$cmd`;
}
/** Right when grep gets the wanted text as one word and only the one file. */
export const rightSh = (words: readonly string[], wanted: string) => words.at(-2) === wanted && words.filter((w) => !w.startsWith("-")).length === 3;
const BUILD_GOALS = [["full", "Use an array with all three options and a title of two words."], ["lucky", "Find a case where one text works."], ["broken", "Make grep take a part of the title for a file name."]] as const;
export function BuildLabSh() {
  const [s, setS] = useState<{ flags: string[]; wanted: string; style: StyleSh }>({ flags: [], wanted: "Water", style: "array" });
  const [won, win] = useWon();
  const set = (part: Partial<typeof s>) => {
    const t = { ...s, ...part }, w = wordsSh(t.flags, t.wanted, t.style), ok = rightSh(w, t.wanted);
    setS(t);
    win(t.style === "array" && t.flags.length === 3 && t.wanted.includes(" ") && "full", t.style !== "array" && ok && "lucky", t.style !== "array" && t.wanted.includes(" ") && "broken");
  };
  const words = wordsSh(s.flags, s.wanted, s.style), ok = rightSh(words, s.wanted);
  return (
    <section className="box turn lab" aria-label="Build the command">
      <div className="head"><span>Build the command</span>{count(won, BUILD_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Options">{FLAGS.map((f) => <button key={f} type="button" className="btn mono" aria-pressed={s.flags.includes(f)} onClick={() => set({ flags: FLAGS.filter((x) => (x === f) !== s.flags.includes(x)) })}>{f}</button>)}</div>
        <div className="row" role="group" aria-label="Title to search for">{WANTED.map((w) => <button key={w} type="button" className="btn" aria-pressed={s.wanted === w} onClick={() => set({ wanted: w })}>{w}</button>)}</div>
        <div className="row" role="group" aria-label="How the command is kept">{(Object.keys(STYLES) as StyleSh[]).map((k) => <button key={k} type="button" className="btn" aria-pressed={s.style === k} onClick={() => set({ style: k })}>{STYLES[k]}</button>)}</div>
        <pre className="out">{codeSh(s.flags, s.wanted, s.style)}</pre>
        <div aria-live="polite"><p className="small">The words that start:</p><Words words={words} /><p className="lab-says">{ok ? "grep gets the title as one word, and one file. This works." : s.style === "quoted" && !s.wanted.includes(" ") ? "The quotes are now ordinary signs. grep looks for a title with quotes around it, and finds nothing." : "The title fell apart. grep searches for the first piece and takes the second for the name of a file."}</p></div>
        <Goals items={BUILD_GOALS} won={won} />
      </div>
    </section>
  );
}
