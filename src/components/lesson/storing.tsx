"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { bits, count, Goals } from "./start";

/* Interactive parts for the module "Storing data". The rules are exported, so they can be tested. */

/* ---------- Variables: every order first reads the right side, then replaces the left side ---------- */
type Places = { balance: number; amount: number };
export const MOVES = [
  { code: "balance = balance - amount;", to: "balance", value: (p: Places) => p.balance - p.amount, sum: (p: Places) => `${p.balance} - ${p.amount} is ${p.balance - p.amount}` },
  { code: "balance = balance + amount;", to: "balance", value: (p: Places) => p.balance + p.amount, sum: (p: Places) => `${p.balance} + ${p.amount} is ${p.balance + p.amount}` },
  { code: "amount = balance;", to: "amount", value: (p: Places) => p.balance, sum: (p: Places) => `balance holds ${p.balance}` },
  { code: "balance = amount;", to: "balance", value: (p: Places) => p.amount, sum: (p: Places) => `amount holds ${p.amount}` },
] as const;
export const move = (p: Places, i: number): Places => ({ ...p, [MOVES[i].to]: MOVES[i].value(p) });
const MEMORY_GOALS = [["140", "Take 50 out twice, so that balance holds 140."], ["same", "Make both places hold the same number."], ["0", "A small puzzle: make balance hold exactly 0."]] as const;

export function MemoryLab() {
  const first = { balance: 240, amount: 50 };
  const [p, setP] = useState<Places>(first);
  const [say, setSay] = useState("Choose an order. Guess the new value before you do it.");
  const [won, setWon] = useState(new Set<string>());
  const full = Math.abs(p.balance) > 1e6 || Math.abs(p.amount) > 1e6;
  const run = (i: number) => {
    const m = MOVES[i], next = move(p, i), old = p[m.to];
    setP(next);
    setSay(`First the right side: ${m.sum(p)}. Then ${next[m.to]} goes into ${m.to}. ${old === next[m.to] ? "It was the same number before." : `The old ${old} is gone.`}`);
    const goal = [next.balance === 140 && "140", next.balance === next.amount && "same", next.balance === 0 && "0"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn" aria-label="Memory lab">
      <div className="head"><span>Memory lab</span>{count(won, MEMORY_GOALS)}</div>
      <div className="pad">
        <div className="two-places">{(["balance", "amount"] as const).map((n) => <div key={n}><span className="mono">{n}</span><Flap text={String(p[n])} /></div>)}</div>
        <div className="moves" role="group" aria-label="Orders">{MOVES.map((m, i) => <button key={m.code} type="button" className="btn mono" disabled={full} onClick={() => run(i)}>{m.code}</button>)}</div>
        <p className="lab-says" aria-live="polite">{full ? "No account needs more than that. Start over." : say}</p>
        <button type="button" className="btn quiet" onClick={() => { setP(first); setSay("balance holds 240 and amount holds 50 again."); }}>Start over</button>
        <Goals items={MEMORY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Types: what is left when a number goes into a place of this type ---------- */
export const TYPES = ["int", "double", "float", "char"] as const;
export type CType = (typeof TYPES)[number];
const short = (n: number) => n.toFixed(12).replace(/\.?0+$/, "");
export function stored(text: string, type: CType): { shows: string; say: string; goals: string[] } {
  if (!/^-?\d{1,12}(\.\d{1,9})?$/.test(text)) return { shows: "", say: "Type a number with digits and at most one point, such as 19.99.", goals: [] };
  const n = Number(text), whole = Math.trunc(n) + 0;
  const cut = whole !== n;
  if (type === "double") return { shows: short(n), say: "A double keeps about 15 digits. For nearly everything, that is close enough.", goals: [] };
  if (type === "float") {
    const f = Math.fround(n);
    return f === n
      ? { shows: short(f), say: "This float is exact. It was lucky: only some numbers can be built from halves, quarters, eighths and so on.", goals: cut ? ["exact"] : [] }
      : { shows: short(f), say: `A float keeps only about 6 digits. ${text} became a neighbour that is close, but not the same.`, goals: ["off"] };
  }
  if (type === "int") {
    if (Math.abs(whole) > 2147483647) return { shows: "", say: "This number is too big for an int. The next lesson is about exactly this problem.", goals: [] };
    return { shows: String(whole), say: cut ? "An int holds whole numbers only. Everything after the point is cut off, not rounded." : "A whole number fits perfectly into an int.", goals: cut ? ["cut"] : [] };
  }
  if (whole < 32 || whole > 126) return { shows: "", say: "Try a number from 32 to 126. Those are the signs on a normal keyboard.", goals: [] };
  const c = String.fromCharCode(whole);
  return { shows: c === " " ? "space" : c, say: `A char holds one character, as a small number. Number ${whole} is ${c === " " ? "the space" : `the character ${c}`}.`, goals: /[A-Z]/.test(c) ? ["letter"] : [] };
}
const STORE_GOALS = [["cut", "Lose the cents: store a number with decimals in an int."], ["letter", "Make a number appear as a capital letter."], ["off", "Find a number that a float cannot keep exactly."], ["exact", "Find a number with decimals that a float keeps exactly."]] as const;

export function StoreLab() {
  const [text, setText] = useState("240");
  const [type, setType] = useState<CType>("int");
  const [won, setWon] = useState(new Set<string>());
  const r = stored(text, type);
  const change = (t: string, k: CType) => { setText(t); setType(k); const g = stored(t, k).goals; if (g.length) setWon((w) => new Set([...w, ...g])); };
  return (
    <section className="box turn lab" aria-label="Type lab">
      <div className="head"><span>Type lab</span>{count(won, STORE_GOALS)}</div>
      <div className="pad">
        <div className="row"><label>The type <select className="mono" value={type} onChange={(e) => change(text, e.target.value as CType)}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label><label>The number <input type="text" inputMode="decimal" className="mono long" value={text} maxLength={22} autoComplete="off" onChange={(e) => change(e.target.value.trim(), type)} /></label></div>
        <div className="kept"><span>In memory</span><Flap text={r.shows || "?"} /></div>
        <p className="lab-says" aria-live="polite">{r.say}</p>
        <Goals items={STORE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Limits: eight switches that run over ---------- */
export const wrap = (value: number, by: number) => (((value + by) % 256) + 256) % 256;
const BYTE_GOALS = [["full", "Switch on all eight lights."], ["over", "Add 1 when all lights are on."], ["under", "Take 1 away from 0."]] as const;
export function ByteCounter() {
  const [v, setV] = useState(250);
  const [say, setSay] = useState("The counter stands at 250. How many steps are left?");
  const [won, setWon] = useState(new Set<string>());
  const step = (by: number) => {
    const n = wrap(v, by), over = v + by > 255, under = v + by < 0;
    setV(n);
    setSay(over ? `${v} + ${by} would be ${v + by}, and that needs a ninth light. There is none, so ${n} is left.` : under ? `There is nothing below 0 here. The counter jumps to ${n}.` : n === 255 ? "All eight lights are on. This is the largest number." : `${v} ${by < 0 ? "-" : "+"} ${Math.abs(by)} is ${n}.`);
    const goal = [n === 255 && !under && "full", over && "over", under && "under"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="A counter with eight lights">
      <div className="head"><span>A counter with eight lights</span>{count(won, BYTE_GOALS)}</div>
      <div className="pad">
        <div className="bits" aria-hidden><Flap text={String(v)} /><span>is</span><span className="eight">{[...bits(String.fromCharCode(v))].map((b, i) => <Flap key={i} text={b} className={b === "1" ? "lit" : ""} />)}</span></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row">{[-1, 1, 10].map((by) => <button key={by} type="button" className={`btn${by === 1 ? " main" : ""}`} onClick={() => step(by)}>{by < 0 ? "Take 1 away" : `Add ${by}`}</button>)}</div>
        <Goals items={BYTE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Constants: change the fee from 2 to 3 everywhere, and nowhere else ---------- */
const FEE_LINES = [
  { a: 'printf("Fee: ', b: '\\n");', fee: true, name: "the fee on the screen" },
  { a: "balance = balance - ", b: ";", fee: true, name: "the fee that is taken from the balance" },
  { a: "minutes_to_wait = ", b: ";", fee: false, name: "the minutes to wait" },
  { a: "bank_income = bank_income + ", b: ";", fee: true, name: "the fee in the books of the bank" },
  { a: 'printf("Page 1 of ', b: '\\n");', fee: false, name: "the number of pages" },
] as const;
export function feeResult(changed: Set<number>) {
  const missed = FEE_LINES.filter((l, i) => l.fee && !changed.has(i)).map((l) => l.name);
  const wrong = FEE_LINES.filter((l, i) => !l.fee && changed.has(i)).map((l) => l.name);
  return { missed, wrong, good: !missed.length && !wrong.length };
}
export function FeeChange() {
  const [changed, setChanged] = useState(new Set<number>());
  const [r, setR] = useState<ReturnType<typeof feeResult> | null>(null);
  const flip = (i: number) => { setR(null); setChanged((c) => { const n = new Set(c); if (!n.delete(i)) n.add(i); return n; }); };
  return (
    <section className="box turn lab" aria-label="Change the fee">
      <div className="head"><span>The fee goes up from 2 to 3</span></div>
      <div className="pad">
        <p className="lead-in">Choose every 2 that must become a 3. Be careful: not every 2 is the fee.</p>
        {FEE_LINES.map((l, i) => <div key={l.a} className="line newline"><span>{l.a}</span><button type="button" className="btn digit" aria-pressed={changed.has(i)} aria-label={`The number in line ${i + 1}`} onClick={() => flip(i)}>{changed.has(i) ? 3 : 2}</button><span>{l.b}</span></div>)}
        <div className="row" style={{ marginTop: "0.9rem" }}><button type="button" className="btn main" onClick={() => setR(feeResult(changed))}>Install it in 400 machines</button></div>
        <div aria-live="polite">{r && <div className={`result${r.good ? " good" : ""}`}><b>{r.good ? "Correct. But it was dangerous." : "The phone is ringing."}</b>{r.good ? <p>You had to understand five lines to change one number. A real program has fifty thousand lines.</p> : <><p>{r.missed.length > 0 && `You forgot ${r.missed.join(", and ")}. `}{r.wrong.length > 0 && `You changed ${r.wrong.join(", and ")} by mistake.`}</p></>}</div>}</div>
      </div>
    </section>
  );
}

/* ---------- Names: does C accept it, and would a colleague like it? ---------- */
const KEYWORDS = "auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while".split(" ");
const VAGUE = ["a", "b", "c", "x", "y", "z", "n", "x1", "x2", "tmp", "temp", "data", "value", "number", "num", "thing", "stuff", "var", "foo", "test"];
export function nameVerdict(name: string): { kind: "empty" | "refused" | "poor" | "good"; why: string; goal?: string } {
  if (!name) return { kind: "empty", why: "Type a name for the variable that holds the number of cards." };
  if (/\s/.test(name)) return { kind: "refused", why: "A name is one word. Use _ in place of the space.", goal: "space" };
  if (/^\d/.test(name)) return { kind: "refused", why: "A name must not begin with a digit. Later digits are fine.", goal: "digit" };
  if (/[^A-Za-z0-9_]/.test(name)) return { kind: "refused", why: "Only letters from A to Z, digits and _ are allowed. A minus would mean: calculate." };
  if (KEYWORDS.includes(name)) return { kind: "refused", why: `${name} already has a fixed meaning in C.`, goal: "keyword" };
  if (/^_/.test(name)) return { kind: "poor", why: "C accepts it here, but many names that begin with _ are reserved for the compiler and the library. Begin with a letter." };
  if (VAGUE.includes(name.toLowerCase())) return { kind: "poor", why: "C accepts it. But in three weeks, nobody will know what it means." };
  if (name.length < 4) return { kind: "poor", why: "C accepts it. Would a colleague understand it without asking you?" };
  if (name.length > 30) return { kind: "poor", why: "C accepts it. But who wants to read this ten times on one page?" };
  return /card/i.test(name) ? { kind: "good", why: "C accepts it, and a colleague can see what it is about.", goal: "good" } : { kind: "poor", why: "C accepts it. But does it say that this is about cards?" };
}
const NAME_GOALS = [["space", "A name that C refuses because of a space."], ["digit", "A name that C refuses because of its first sign."], ["keyword", "A name that C refuses because the word is already taken."], ["good", "A name that C accepts and a colleague understands."]] as const;
export function NameCheck() {
  const [name, setName] = useState("");
  const [won, setWon] = useState(new Set<string>());
  const v = nameVerdict(name);
  const type = (t: string) => { setName(t); const g = nameVerdict(t).goal; if (g) setWon((w) => new Set(w).add(g)); };
  return (
    <section className="box turn lab" aria-label="Name check">
      <div className="head"><span>Name check</span>{count(won, NAME_GOALS)}</div>
      <div className="pad">
        <label>int <input type="text" className="mono long" aria-label="A name for the number of cards" value={name} maxLength={50} autoComplete="off" autoCapitalize="off" spellCheck={false} onChange={(e) => type(e.target.value)} /> = 3;</label>
        <p className="lab-says" aria-live="polite">{v.kind !== "empty" && <b>{v.kind === "refused" ? "C refuses it. " : v.kind === "poor" ? "Not good yet. " : "Good. "}</b>}{v.why}</p>
        <Goals items={NAME_GOALS} won={won} />
      </div>
    </section>
  );
}
