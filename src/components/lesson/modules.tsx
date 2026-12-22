"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Programs with many files". The rules are exported and tested against real gcc and make. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};
/** Many files as one text, the way the lessons write them: a line // file: name starts each file. */
const asText = (files: [string, string[]][]) => files.map(([name, lines]) => [`// file: ${name}`, ...lines].join("\n")).join("\n") + "\n";

/* ---------- Headers: #include pastes text ---------- */
export interface Paste { guard: boolean; bodyInHeader: boolean }
const BODY = ["int fee(const struct fee_rule *rule, int amount) {", "    int f = amount * rule->percent / 100;", "    return f < rule->minimum ? rule->minimum : f;", "}"];
export const feesH = (s: Paste) => [...(s.guard ? ["#ifndef FEES_H", "#define FEES_H"] : []), "struct fee_rule { int percent; int minimum; };",
  ...(s.bodyInHeader ? BODY : ["int fee(const struct fee_rule *rule, int amount);"]), ...(s.guard ? ["#endif"] : [])];
export const ACCOUNT_H = ["#ifndef ACCOUNT_H", "#define ACCOUNT_H", "#include \"fees.h\"", "struct account { int balance; struct fee_rule rule; };", "#endif"];
export const PASTE_MAIN = ["#include <stdio.h>", "#include \"fees.h\"", "#include \"account.h\"", "", "int main(void) {", "    struct account a = { 2000, { 2, 25 } };",
  "    printf(\"Fee: %d cents\\n\", fee(&a.rule, a.balance));", "    return 0;", "}"];
const feesC = (s: Paste) => ["#include \"fees.h\"", ...(s.bodyInHeader ? [] : ["", ...BODY])];
export const pasteProgram = (s: Paste) => asText([["fees.h", feesH(s)], ["account.h", ACCOUNT_H], ["fees.c", feesC(s)], ["main.c", PASTE_MAIN]]);

/** What the compiler gets for main.c: a tiny preprocessor for exactly these files. stdio.h stands for itself in one line. */
export function expand(s: Paste, lines = PASTE_MAIN, from = "main.c", defined = new Set<string>()): { text: string; from: string }[] {
  const out: { text: string; from: string }[] = [];
  let skipping = false;
  for (const line of lines) {
    if (line === "#endif") { skipping = false; continue; }
    if (skipping) continue;
    const name = line.match(/^#(ifndef|define) (\w+)$/);
    if (name?.[1] === "ifndef") { skipping = defined.has(name[2]); continue; }
    if (name) { defined.add(name[2]); continue; }
    const inc = line.match(/^#include "(\w+\.h)"$/);
    if (inc) out.push(...expand(s, inc[1] === "fees.h" ? feesH(s) : ACCOUNT_H, inc[1], defined));
    else if (line === "#include <stdio.h>") out.push({ text: "(the declarations of printf, scanf and the rest)", from: "stdio.h" });
    else if (line.trim()) out.push({ text: line, from });
  }
  return out;
}
export function pasteVerdict(s: Paste) {
  if (!s.guard) return { kind: "compile", say: "main.c: error: redefinition of 'struct fee_rule'" } as const;
  if (s.bodyInHeader) return { kind: "link", say: "ld: multiple definition of 'fee'" } as const;
  return { kind: "ok", say: "Fee: 40 cents" } as const;
}
const PASTE_GOALS = [["link", "Turn the compiler's error into an error of the linker."], ["ok", "Build the program, so that it prints the fee."], ["twice", "Break it with the compiler alone, while the body of fee is in fees.c."]] as const;

export function IncludeLab() {
  const [s, setS] = useState<Paste>({ guard: false, bodyInHeader: true });
  const [won, setWon] = useState(new Set<string>());
  const change = (n: Paste) => {
    setS(n);
    const v = pasteVerdict(n).kind;
    add(setWon, [v === "link" && "link", v === "ok" && "ok", v === "compile" && !n.bodyInHeader && "twice"]);
  };
  const v = pasteVerdict(s), seen = expand(s);
  const twice = seen.filter((l) => l.text.startsWith("struct fee_rule")).length;
  return (
    <section className="box turn lab" aria-label="Include lab">
      <div className="head"><span>Include lab</span>{count(won, PASTE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">main.c includes fees.h, and account.h includes fees.h as well. Change fees.h, and watch what reaches the compiler.</p>
        <div className="row">
          <button type="button" className="btn" aria-pressed={s.guard} onClick={() => change({ ...s, guard: !s.guard })}>Include guard: {s.guard ? "on" : "off"}</button>
          <button type="button" className="btn" aria-pressed={s.bodyInHeader} onClick={() => change({ ...s, bodyInHeader: !s.bodyInHeader })}>Body of fee: in {s.bodyInHeader ? "fees.h" : "fees.c"}</button>
        </div>
        <p className="mono small">fees.h</p>
        <pre tabIndex={0} className="mf-code">{feesH(s).join("\n")}</pre>
        <p className="mono small">What the compiler gets for main.c</p>
        <ul className="mf-lines" aria-label="main.c after the preprocessor">
          {seen.map((l, i) => <li key={i} className={l.text.startsWith("struct fee_rule") && twice > 1 ? "bad" : ""}><span className="mono">{l.text}</span><small>{l.from}</small></li>)}
        </ul>
        <pre tabIndex={0} className="out" role="group" aria-label="What gcc says">{v.say}</pre>
        <p className="lab-says" aria-live="polite">
          {v.kind === "compile" ? `Without the guard, fees.h is pasted twice into main.c: once directly and once through account.h. So the compiler meets struct fee_rule ${twice} times in one file, and stops.`
            : v.kind === "link" ? "Each .c file is fine on its own now. But the body of fee was pasted into main.c and into fees.c, so there are two machine-code versions of fee. The linker refuses to choose."
            : "The guard lets fees.h in once per .c file, and the body of fee exists only in fees.c. main.c gets the declaration, the linker finds one body, and the program runs."}
        </p>
        <Goals items={PASTE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Linkage: one name, two files ---------- */
export const KINDS = ["int count = 0;", "static int count = 0;", "extern int count;"] as const;
export type Kind = 0 | 1 | 2;
export type Linked = { kind: "ok"; main: number; fees: number; shared: boolean } | { kind: "twice" } | { kind: "none" };
/** fees.c counts every fee in its count, and main.c adds 10 to its count. */
export function link(fees: Kind, main: Kind): Linked {
  if (fees === 0 && main === 0) return { kind: "twice" };
  if ((fees === 2 && main !== 0) || (main === 2 && fees !== 0)) return { kind: "none" };
  const shared = fees + main === 2 && fees !== 1; // one definition, and one extern that finds it
  return shared ? { kind: "ok", main: 12, fees: 12, shared } : { kind: "ok", main: 10, fees: 2, shared };
}
export const linkProgram = (fees: Kind, main: Kind) => asText([
  ["fees.h", ["void fee_charged(void);", "int fee_count(void);"]],
  ["fees.c", ["#include \"fees.h\"", KINDS[fees], "void fee_charged(void) { count = count + 1; }", "int fee_count(void) { return count; }"]],
  ["main.c", ["#include <stdio.h>", "#include \"fees.h\"", KINDS[main], "int main(void) {", "    fee_charged();", "    fee_charged();", "    count = count + 10;",
    "    printf(\"main.c sees %d, fees.c sees %d\\n\", count, fee_count());", "    return 0;", "}"]],
]);
const LINK_GOALS = [["shared", "Let both files share one count."], ["own", "Give each file a count of its own."], ["twice", "Make the linker find two definitions."], ["none", "Make the linker find no definition at all."]] as const;

export function LinkLab() {
  const [k, setK] = useState<[Kind, Kind]>([0, 0]);
  const [won, setWon] = useState(new Set<string>());
  const r = link(...k);
  const pick = (side: 0 | 1, v: Kind) => {
    const n: [Kind, Kind] = side === 0 ? [v, k[1]] : [k[0], v];
    setK(n);
    const x = link(...n);
    add(setWon, [x.kind === "ok" ? (x.shared ? "shared" : "own") : x.kind]);
  };
  const side = (i: 0 | 1, file: string) => (
    <label>{file} <select className="mono" value={k[i]} onChange={(e) => pick(i, Number(e.target.value) as Kind)}>{KINDS.map((x, n) => <option key={x} value={n}>{x}</option>)}</select></label>
  );
  return (
    <section className="box turn lab" aria-label="Linker lab">
      <div className="head"><span>Linker lab</span>{count(won, LINK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">fees.c adds 1 to its count for every fee, twice. main.c adds 10 to its count. Choose the line at the top of each file.</p>
        <div className="settings">{side(0, "fees.c")}{side(1, "main.c")}</div>
        <pre tabIndex={0} className="out" role="group" aria-label="What happens">{r.kind === "twice" ? "ld: multiple definition of 'count'" : r.kind === "none" ? "ld: undefined reference to 'count'" : `main.c sees ${r.main}, fees.c sees ${r.fees}`}</pre>
        <p className="lab-says" aria-live="polite">
          {r.kind === "twice" ? "Both lines define a count that every file may reach. Each file compiles, but the linker finds two places with the same name, and a program may have only one."
            : r.kind === "none" ? `extern promises that a count is defined in another file. The linker looks for it and finds none${k.includes(1) ? ", because a static count is hidden in its own file" : ""}.`
            : r.shared ? "One file defines count, and extern in the other file says: it is over there. There is one place, and both files change it: 2 from the fees, 10 from main."
            : "static keeps a name inside its file. So there are two places called count, and neither file can see the other one. Both programs work, and they count different things."}
        </p>
        <Goals items={LINK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- make: build only what is out of date ---------- */
export interface Rule { target: string; deps: string[]; cmd: string }
export const SOURCES = ["main.c", "fees.c", "report.c", "fees.h", "report.h"] as const;
export const makeRules = (forget = false): Rule[] => [
  { target: "atm", deps: ["main.o", "fees.o", "report.o"], cmd: "gcc main.o fees.o report.o -o atm" },
  { target: "main.o", deps: ["main.c", ...(forget ? [] : ["fees.h"]), "report.h"], cmd: "gcc -c main.c" },
  { target: "fees.o", deps: ["fees.c", "fees.h"], cmd: "gcc -c fees.c" },
  { target: "report.o", deps: ["report.c", "report.h"], cmd: "gcc -c report.c" },
];
export const makefile = (rules: Rule[]) => rules.map((r) => `${r.target}: ${r.deps.join(" ")}\n\t${r.cmd}`).join("\n\n") + "\n";
export type Times = Record<string, number>;
/** Like make: first bring every prerequisite up to date, then rebuild the target if it is missing or older than one of them. */
export function runMake(times: Times, rules: Rule[], target = rules[0].target) {
  const t = { ...times }, ran: string[] = [];
  let clock = Math.max(0, ...Object.values(t));
  const visit = (name: string) => {
    const r = rules.find((x) => x.target === name);
    if (!r) return;
    r.deps.forEach(visit);
    if (t[name] === undefined || r.deps.some((d) => t[d] > t[name])) { ran.push(r.cmd); t[name] = ++clock; }
  };
  visit(target);
  return { times: t, ran };
}
const fresh = (): Times => Object.fromEntries(SOURCES.map((f, i) => [f, i + 1]));
const MAKE_GOALS = [["none", "Run make when nothing has changed."], ["two", "Change one file, so that make runs exactly two commands."], ["header", "Change a header that two .c files include."], ["stale", "Remove fees.h from the rule for main.o, and find the change that make now misses."]] as const;

export function MakeLab() {
  const [forget, setForget] = useState(false);
  const [times, setTimes] = useState<Times>(fresh);
  const [ran, setRan] = useState<string[] | null>(null);
  const [changed, setChanged] = useState<string[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const rules = makeRules(forget);
  const stale = forget && times["main.o"] !== undefined && times["fees.h"] > times["main.o"];
  const touch = (f: string) => { setTimes({ ...times, [f]: Math.max(...Object.values(times)) + 1 }); setChanged([...new Set([...changed, f])]); setRan(null); };
  const make = () => {
    const r = runMake(times, rules);
    setTimes(r.times); setRan(r.ran);
    const first = Object.keys(times).length === SOURCES.length;
    const late = forget && r.times["fees.h"] > r.times["main.o"];
    add(setWon, [!first && r.ran.length === 0 && !late && "none", !first && r.ran.length === 2 && changed.length === 1 && "two",
      changed.some((c) => c === "fees.h") && r.ran.includes("gcc -c main.c") && r.ran.includes("gcc -c fees.c") && "header", late && changed.includes("fees.h") && "stale"]);
    setChanged([]);
  };
  return (
    <section className="box turn lab" aria-label="make lab">
      <div className="head"><span>make lab</span>{count(won, MAKE_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="mf-code" aria-label="Makefile">{makefile(rules).replaceAll("\t", "    ")}</pre>
        <label className="row small"><input type="checkbox" checked={forget} onChange={(e) => { setForget(e.target.checked); setRan(null); }} /> Forget fees.h in the rule for main.o</label>
        <div className="moves" role="group" aria-label="Change a file">
          {SOURCES.map((f) => <button key={f} type="button" className="btn" aria-pressed={changed.includes(f)} onClick={() => touch(f)}>Change {f}</button>)}
          <button type="button" className="btn main" onClick={make}>Run make</button>
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="What make prints">{ran === null ? "$ make" : `$ make\n${ran.length ? ran.join("\n") : "make: 'atm' is up to date."}`}</pre>
        <p className="lab-says" aria-live="polite">
          {ran === null ? (changed.length ? `Changed since the last build: ${changed.join(", ")}. Which commands will make run?` : "Nothing is built yet. Run make once, then change one file at a time.")
            : stale ? "make did not rebuild main.o, because the Makefile does not say that main.o depends on fees.h. main.o still holds machine code made from the old fees.h. Such a program can work wrongly in strange ways."
            : ran.length === 0 ? "Every target is newer than all its prerequisites. There is nothing to do."
            : `make compared the times of the files. It ran ${ran.length} of 4 commands and skipped the rest.`}
        </p>
        <button type="button" className="btn quiet" onClick={() => { setTimes(fresh()); setRan(null); setChanged([]); }}>Delete all built files</button>
        <Goals items={MAKE_GOALS} won={won} />
      </div>
    </section>
  );
}
