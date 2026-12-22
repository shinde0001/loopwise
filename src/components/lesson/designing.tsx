"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Software design". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Lesson 1: reach into the account ---------- */
export type View = "open" | "opaque";
export interface Statement { id: string; code: string; open: string | null; opaque: string | null; openNote: string }
/** `open` and `opaque` hold the compiler message, or null when the line compiles. */
export const STATEMENTS: readonly Statement[] = [
  { id: "write", code: "acc->balance = 999;", open: null, opaque: "invalid use of incomplete typedef 'Account'", openNote: "It compiles. And it skips the rule of account_withdraw: the balance is now whatever the writer wants." },
  { id: "read", code: 'printf("%d", acc->balance);', open: null, opaque: "invalid use of incomplete typedef 'Account'", openNote: "It compiles. From now on, this file depends on the name and the type of the member." },
  { id: "size", code: "int n = (int)sizeof(Account);", open: null, opaque: "invalid application of 'sizeof' to incomplete type 'Account'", openNote: "It compiles. This file now depends on the size of the struct." },
  { id: "stack", code: "Account copy;", open: null, opaque: "storage size of 'copy' isn't known", openNote: "It compiles. Now anybody can make accounts without create, with any values." },
  { id: "call", code: "account_withdraw(acc, 50);", open: null, opaque: null, openNote: "It compiles. The rule of the module is applied." },
  { id: "balance", code: "int b = account_balance(acc);", open: null, opaque: null, openNote: "It compiles. This is the way that works in both designs." },
];
export const compiles = (s: Statement, v: View) => s[v] === null;
const HIDE_GOALS = [
  ["bypass", "Write to the balance from outside, in the open version."],
  ["blocked", "Try the same line in the hidden version, and read the compiler message."],
  ["both", "Find the two lines that compile in both versions."],
  ["all", "Try every line in both versions."],
] as const;

export function HideLab() {
  const [view, setView] = useState<View>("open");
  const [tried, setTried] = useState(new Set<string>());
  const [last, setLast] = useState<{ s: Statement; v: View } | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const press = (s: Statement) => {
    const t = new Set(tried).add(`${view}:${s.id}`);
    setTried(t); setLast({ s, v: view });
    add(setWon, [
      s.id === "write" && view === "open" && "bypass",
      s.id === "write" && view === "opaque" && "blocked",
      ["call", "balance"].every((id) => t.has(`opaque:${id}`) && t.has(`open:${id}`)) && "both",
      STATEMENTS.every((x) => t.has(`open:${x.id}`) && t.has(`opaque:${x.id}`)) && "all",
    ]);
  };
  return (
    <section className="box turn lab" aria-label="Reach into the account">
      <div className="head"><span>Try a line in main.c</span>{count(won, HIDE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what the header shows. Then press a line that main.c could write, and see what the compiler does.</p>
        <div className="row">
          <button type="button" className={`btn ${view === "open" ? "main" : ""}`} aria-pressed={view === "open"} onClick={() => { setView("open"); setLast(null); }}>The header shows the struct</button>
          <button type="button" className={`btn ${view === "opaque" ? "main" : ""}`} aria-pressed={view === "opaque"} onClick={() => { setView("opaque"); setLast(null); }}>The header shows only the name</button>
        </div>
        <div className="row">
          {STATEMENTS.map((s) => (
            <button key={s.id} type="button" className="btn mono" onClick={() => press(s)}>{s.code}</button>
          ))}
        </div>
        <p className="lab-says" aria-live="polite">
          {!last ? "Nothing tried yet."
            : last.s[last.v] === null ? <><code>{last.s.code}</code>: {last.v === "open" ? last.s.openNote : "It compiles. It uses only the functions of the module."}</>
            : <><code>{last.s.code}</code>: the compiler stops. <code>error: {last.s[last.v]}</code></>}
        </p>
        <Goals items={HIDE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 2: three steps, one of them fails ---------- */
export const STEPS = ["session record", "journal buffer", "work buffer"] as const;
export type Style = "return" | "goto";
/** What is still reserved when the function has returned. `fail` is the step that fails (1 to 3), or 0 when nothing fails (then the caller owns all three). */
export function stillOpen(fail: number, style: Style): string[] {
  if (fail === 0) return [...STEPS];
  if (style === "goto") return [];
  return STEPS.slice(0, fail - 1);
}
/** The lines that run, in order. */
export function linesRun(fail: number, style: Style): string[] {
  const out: string[] = [];
  const failed = (k: number) => (style === "goto" ? `goto ${k === 1 ? "done" : k === 2 ? "free_record" : "free_journal"};` : "return NULL;");
  for (let k = 1; k <= 3; k++) {
    out.push(`reserve the ${STEPS[k - 1]}`);
    if (k === fail) { out.push(`it fails: ${failed(k)}`); break; }
  }
  if (style === "goto" && fail >= 2) {
    if (fail === 3) out.push("free the journal buffer");
    out.push("free the session record");
  }
  if (fail === 0) out.push("return the session");
  return out;
}
const CLEAN_GOALS = [
  ["leak", "Make the early returns leave a block reserved."],
  ["clean", "Make the same failure with goto, and see nothing left reserved."],
  ["each", "Let each of the three steps fail, with goto."],
  ["ok", "Run it with no failure, and see who owns the three blocks then."],
] as const;

export function CleanupLab() {
  const [fail, setFail] = useState(-1);
  const [style, setStyle] = useState<Style>("return");
  const [seen, setSeen] = useState(new Set<number>());
  const [won, setWon] = useState(new Set<string>());
  const run = (f: number, st: Style) => {
    setFail(f); setStyle(st);
    const s = st === "goto" ? new Set(seen).add(f) : seen;
    setSeen(s);
    add(setWon, [f > 0 && st === "return" && stillOpen(f, st).length > 0 && "leak", f > 0 && st === "goto" && "clean", [1, 2, 3].every((k) => s.has(k)) && "each", f === 0 && "ok"]);
  };
  const open = fail < 0 ? [] : stillOpen(fail, style);
  return (
    <section className="box turn lab" aria-label="Cleanup after a failure">
      <div className="head"><span>Reserve three blocks, and one fails</span>{count(won, CLEAN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The function reserves three blocks of memory, one after the other. Choose the style, then choose which step fails.</p>
        <div className="row">
          <button type="button" className={`btn ${style === "return" ? "main" : ""}`} aria-pressed={style === "return"} onClick={() => run(fail < 0 ? -1 : fail, "return")}>Return at once</button>
          <button type="button" className={`btn ${style === "goto" ? "main" : ""}`} aria-pressed={style === "goto"} onClick={() => run(fail < 0 ? -1 : fail, "goto")}>goto cleanup</button>
        </div>
        <div className="row">
          <button type="button" className="btn" onClick={() => run(0, style)}>Nothing fails</button>
          {STEPS.map((s, i) => <button key={s} type="button" className="btn" onClick={() => run(i + 1, style)}>The {s} fails</button>)}
        </div>
        {fail >= 0 && (
          <ol className="dz-lines mono" aria-label="Lines that ran">
            {linesRun(fail, style).map((l, i) => <li key={i}>{l}</li>)}
          </ol>
        )}
        <p className="lab-says" aria-live="polite">
          {fail < 0 ? "Choose which step fails."
            : fail === 0 ? "All three worked. The function returns the session, and the caller owns the three blocks now. The caller must free them."
            : open.length ? `The function has returned NULL, and these blocks are still reserved: ${open.join(" and ")}. Nobody has a pointer to them, so nobody can free them. That is a leak.`
            : "The function has returned NULL, and nothing is left reserved."}
        </p>
        <Goals items={CLEAN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 3: how far does a change reach? ---------- */
export type Design = "shared" | "hidden";
export type Change = "rename" | "type" | "rule";
export const FILES = ["account.c", "receipt.c", "screen.c", "audit.c", "atm.c", "report.c"] as const;
/** What each file does with the balance member in the shared design. */
export const TOUCH: Record<(typeof FILES)[number], "owner" | "reads" | "writes" | "none"> = {
  "account.c": "owner", "receipt.c": "reads", "screen.c": "reads", "audit.c": "writes", "atm.c": "writes", "report.c": "none",
};
/** The files that must be looked at for a change. */
export function affected(design: Design, change: Change): string[] {
  if (design === "hidden") return ["account.c"];
  return FILES.filter((f) => {
    const t = TOUCH[f];
    if (change === "rule") return t === "owner" || t === "writes";
    return t !== "none";
  });
}
export const CHANGES: Record<Change, string> = {
  rename: "Rename the member balance to balance_cents",
  type: "Change the member from int to long",
  rule: "New rule: the balance may never go below 100",
};
const COUPLE_GOALS = [
  ["many", "See a change that reaches five files."],
  ["one", "See the same change reach one file."],
  ["rule", "Find the change where files that write directly can silently break the new rule."],
  ["every", "Try all three changes in both designs."],
] as const;

export function CouplingLab() {
  const [design, setDesign] = useState<Design>("shared");
  const [change, setChange] = useState<Change | null>(null);
  const [tried, setTried] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const pick = (d: Design, c: Change | null) => {
    setDesign(d); setChange(c);
    if (!c) return;
    const t = new Set(tried).add(`${d}:${c}`);
    setTried(t);
    const n = affected(d, c).length;
    add(setWon, [n >= 5 && "many", d === "hidden" && "one", d === "shared" && c === "rule" && "rule", (["shared", "hidden"] as const).every((x) => (Object.keys(CHANGES) as Change[]).every((y) => t.has(`${x}:${y}`))) && "every"]);
  };
  const hit = change ? affected(design, change) : [];
  return (
    <section className="box turn lab" aria-label="How far a change reaches">
      <div className="head"><span>Change the account, and count the files</span>{count(won, COUPLE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Six files belong to the cash machine. Choose how the account is built, and then choose a change.</p>
        <div className="row">
          <button type="button" className={`btn ${design === "shared" ? "main" : ""}`} aria-pressed={design === "shared"} onClick={() => pick("shared", change)}>Everybody uses the member</button>
          <button type="button" className={`btn ${design === "hidden" ? "main" : ""}`} aria-pressed={design === "hidden"} onClick={() => pick("hidden", change)}>Only functions, struct hidden</button>
        </div>
        <div className="row">
          {(Object.keys(CHANGES) as Change[]).map((c) => <button key={c} type="button" className="btn" aria-pressed={change === c} onClick={() => pick(design, c)}>{CHANGES[c]}</button>)}
        </div>
        <ul className="dz-files mono" aria-label="Files">
          {FILES.map((f) => <li key={f} className={hit.includes(f) ? "hit" : ""}>{f}{hit.includes(f) && <span className="sr"> must be looked at</span>}</li>)}
        </ul>
        <p className="lab-says" aria-live="polite">
          {!change ? "Choose a change."
            : `${hit.length} of ${FILES.length} files must be looked at.${change === "rule" && design === "shared" ? " The rule lives in account.c, but atm.c and audit.c write the balance themselves, so they can skip it. Somebody has to find them all." : ""}${design === "hidden" ? " Every other file asks a function, so they cannot notice." : ""}`}
        </p>
        <Goals items={COUPLE_GOALS} won={won} />
      </div>
    </section>
  );
}
