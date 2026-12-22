"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Your own types". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Structs: = copies every member, but a pointer member is copied as an address ---------- */
export interface Card { name: string; balance: number; note: 0 | 1 }
export interface Cards { a: Card; b: Card; texts: [string, string] }
export const CARDS_START: Cards = { a: { name: "Nora", balance: 240, note: 0 }, b: { name: "Ben", balance: 900, note: 1 }, texts: ["gold", "new"] };
export const CARD_ORDERS = ["b = a;", "b.balance = 0;", 'strcpy(b.name, "Max");', 'strcpy(b.note, "late");', "a = b;"] as const;
/** Carries out one order, as C would. The two texts live outside both structs: text 0 and text 1. */
export function doCard(m: Cards, order: (typeof CARD_ORDERS)[number]): Cards {
  const texts: [string, string] = [...m.texts];
  if (order === "b = a;") return { ...m, b: { ...m.a } };
  if (order === "a = b;") return { ...m, a: { ...m.b } };
  if (order === "b.balance = 0;") return { ...m, b: { ...m.b, balance: 0 } };
  if (order === 'strcpy(b.name, "Max");') return { ...m, b: { ...m.b, name: "Max" } };
  texts[m.b.note] = "late";
  return { ...m, texts };
}
const CARD_GOALS = [["copy", "Make b an exact copy of a."], ["apart", "After a copy, change the name in b, and check that a keeps its own name."], ["shared", "Change the note of a with an order that names only b."]] as const;

export function StructCopyLab() {
  const [m, setM] = useState<Cards>(CARDS_START);
  const [say, setSay] = useState("a and b are two separate structs. Each note is only an address: it points to a text outside the struct.");
  const [won, setWon] = useState(new Set<string>());
  const run = (o: (typeof CARD_ORDERS)[number]) => {
    const n = doCard(m, o);
    setM(n);
    const shared = n.a.note === n.b.note;
    setSay(o === "b = a;" || o === "a = b;" ? `Every member was copied: the ${o === "b = a;" ? `name ${n.b.name}` : `name ${n.a.name}`} letter by letter, because the array lies inside the struct, and the balance. The note was copied too, but a note is an address. Now both notes point to text ${n.a.note}.`
      : o === 'strcpy(b.name, "Max");' ? `The letters of Max went into the array inside b. ${n.a.name === "Max" ? "a holds Max as well, from an earlier copy." : `a still holds ${n.a.name}: its array is a place of its own.`}`
      : o === "b.balance = 0;" ? `Only b changed. a still has ${n.a.balance}.`
      : shared ? `strcpy went to the address in b.note, which is text ${m.b.note}. a.note points to the same text, so a shows late too, although no order named a.` : `strcpy changed text ${m.b.note}, which only b points to. a is not touched.`);
    add(setWon, [n.b.name === n.a.name && n.b.balance === n.a.balance && n.b.note === n.a.note && "copy", o === 'strcpy(b.name, "Max");' && shared && n.a.name !== "Max" && "apart", o === 'strcpy(b.note, "late");' && shared && m.texts[m.b.note] !== "late" && "shared"]);
  };
  const card = (k: "a" | "b") => (
    <div className="record" key={k}>
      <span className="mono">struct card {k}</span>
      <dl>
        <dt>name</dt><dd className="mono">{m[k].name}</dd>
        <dt>balance</dt><dd className="mono">{m[k].balance}</dd>
        <dt>note</dt><dd className="mono">address of text {m[k].note}</dd>
      </dl>
    </div>
  );
  return (
    <section className="box turn lab" aria-label="Copy lab for structs">
      <div className="head"><span>Copy lab</span>{count(won, CARD_GOALS)}</div>
      <div className="pad">
        <div className="records">{card("a")}{card("b")}</div>
        <p className="texts mono" aria-label="Texts outside the structs">{m.texts.map((t, i) => <span key={i}>text {i}: &quot;{t}&quot;{[m.a.note === i && " ← a.note", m.b.note === i && " ← b.note"].filter(Boolean).join("")}</span>)}</p>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="moves" role="group" aria-label="Orders">{CARD_ORDERS.map((o) => <button key={o} type="button" className="btn mono" onClick={() => run(o)}>{o}</button>)}</div>
        <button type="button" className="btn quiet" onClick={() => { setM(CARDS_START); setSay("Back to the start: a points to text 0, b to text 1."); }}>Start over</button>
        <Goals items={CARD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Structs and functions: a copy, an address, or a read-only address ---------- */
export const PARAMS = ["struct customer c", "struct customer *c", "const struct customer *c"] as const;
export const BODIES = ["c.balance = c.balance - 40;", "c->balance = c->balance - 40;"] as const;
export const CALLS = ["pay(nora);", "pay(&nora);"] as const;
export type ParamResult = { ok: true; balance: number } | { ok: false; mistake: "dot-needed" | "arrow-needed" | "const-changed" | "argument-type" };
/** What gcc says about the program, with the first error first, as the lesson shows it. */
export function payResult(param: number, body: number, call: number): ParamResult {
  const pointer = param > 0;
  if (!pointer && body === 1) return { ok: false, mistake: "dot-needed" };
  if (pointer && body === 0) return { ok: false, mistake: "arrow-needed" };
  if (param === 2) return { ok: false, mistake: "const-changed" };
  if (pointer !== (call === 1)) return { ok: false, mistake: "argument-type" };
  return { ok: true, balance: pointer ? 200 : 240 };
}
const PARAM_SAYS = {
  "dot-needed": "Error: c is a struct here, not an address. The arrow first follows an address, and there is none. A struct takes the dot.",
  "arrow-needed": "Error: c is a pointer. It holds only the address of a struct, so the dot has nothing to work on. The compiler asks: did you mean ->?",
  "const-changed": "Error: the parameter promises with const that the function only reads the struct. The compiler holds it to this promise. For a function such as show, this is exactly what you want.",
  "argument-type": "Error: the function and the call do not match. One side speaks of a struct, the other of an address.",
} as const;
const PARAM_GOALS = [["copy", "Write a version that compiles, but leaves nora unchanged."], ["change", "Write a version that really takes 40 cents from nora."], ["guard", "Let the compiler stop a function that should only read."], ["arrow", "Find the two errors about the dot and the arrow."]] as const;

export function ParamLab() {
  const [pick, setPick] = useState([0, 0, 0]);
  const [won, setWon] = useState(new Set<string>());
  const [seen, setSeen] = useState(new Set<string>());
  const r = payResult(pick[0], pick[1], pick[2]);
  const choose = (k: number, v: number) => {
    const next = pick.map((x, i) => (i === k ? v : x)), n = payResult(next[0], next[1], next[2]);
    setPick(next);
    const s = n.ok ? seen : new Set([...seen, n.mistake]);
    setSeen(s);
    add(setWon, [n.ok && n.balance === 240 && "copy", n.ok && n.balance === 200 && "change", !n.ok && n.mistake === "const-changed" && "guard", s.has("dot-needed") && s.has("arrow-needed") && "arrow"]);
  };
  const lists = [["The parameter", PARAMS], ["The line inside", BODIES], ["The call in main", CALLS]] as const;
  return (
    <section className="box turn lab" aria-label="Parameter lab">
      <div className="head"><span>Parameter lab</span>{count(won, PARAM_GOALS)}</div>
      <div className="pad">
        <div className="settings">{lists.map(([title, list], k) => <label key={title}>{title}<select className="mono" value={pick[k]} onChange={(e) => choose(k, Number(e.target.value))}>{list.map((x, i) => <option key={x} value={i}>{x}</option>)}</select></label>)}</div>
        <pre tabIndex={0} className="out" role="group" aria-label="The program">{`void pay(${PARAMS[pick[0]]}) {\n    ${BODIES[pick[1]]}\n}\n\n// in main, nora has 240 cents\n${CALLS[pick[2]]}\nprintf("%d\\n", nora.balance);`}</pre>
        <p className="lab-says" aria-live="polite">{r.ok ? (r.balance === 240 ? "It compiles, and prints 240. The function received a copy of all members, took 40 from the copy, and the copy was thrown away at the closing brace." : "It compiles, and prints 200. The function received the address of nora, and -> went there. Only 8 bytes were copied: the address.") : PARAM_SAYS[r.mistake]}</p>
        <Goals items={PARAM_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Enums: a switch that covers every name, or hides the gaps with default ---------- */
export const STATES = ["CARD_ACTIVE", "CARD_BLOCKED", "CARD_CLOSED", "CARD_FROZEN"] as const;
/** The values the lab tries: the four names, and a number that no name stands for. */
export const TRIES = [0, 1, 2, 3, 7] as const;
/** What gcc -Wall reports, and what the switch does for each value. null: no case runs at all. */
export function cover(cases: ReadonlySet<number>, hasDefault: boolean) {
  const missing = hasDefault ? [] : STATES.filter((_, i) => !cases.has(i));
  const runs = TRIES.map((v): string | null => (v < STATES.length && cases.has(v) ? (STATES as readonly string[])[v] : hasDefault ? "default" : null));
  return { missing, runs };
}
const COVER_GOALS = [["warn", "Make the compiler name two forgotten states."], ["all", "Handle every state, so that the compiler is silent."], ["seven", "Find a value that no case handles, although the compiler is silent."], ["hide", "Silence the compiler without handling every state. Is that good?"]] as const;

export function SwitchCoverLab() {
  const [cases, setCases] = useState<ReadonlySet<number>>(new Set([0, 1, 2]));
  const [hasDefault, setDefault] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const r = cover(cases, hasDefault);
  const check = (c: ReadonlySet<number>, d: boolean) => {
    const n = cover(c, d);
    add(setWon, [n.missing.length === 2 && "warn", c.size === 4 && "all", n.missing.length === 0 && n.runs[4] === null && "seven", d && c.size < 4 && "hide"]);
  };
  const toggle = (i: number) => { const c = new Set(cases); if (!c.delete(i)) c.add(i); setCases(c); check(c, hasDefault); };
  return (
    <section className="box turn lab" aria-label="Switch lab">
      <div className="head"><span>Switch lab</span>{count(won, COVER_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose which cases the switch has.</p>
        <div className="moves" role="group" aria-label="Cases">
          {STATES.map((s, i) => <button key={s} type="button" className="btn mono" aria-pressed={cases.has(i)} onClick={() => toggle(i)}>case {s}:</button>)}
          <button type="button" className="btn mono" aria-pressed={hasDefault} onClick={() => { setDefault(!hasDefault); check(cases, !hasDefault); }}>default:</button>
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="What the compiler says">{r.missing.length ? r.missing.map((m) => `warning: enumeration value '${m}' not handled in switch`).join("\n") : "No warning."}</pre>
        <ul className="cover-runs" aria-label="What happens for each value">
          {TRIES.map((v, i) => <li key={v}><span className="mono">s = {v < STATES.length ? (STATES as readonly string[])[v] : v}</span><b className={r.runs[i] ? "" : "none"}>{r.runs[i] ? (r.runs[i] === "default" ? "default runs" : `case ${r.runs[i]} runs`) : "nothing runs"}</b></li>)}
        </ul>
        <p className="lab-says" aria-live="polite">
          {hasDefault && cases.size < 4 ? "default catches the forgotten states, and the compiler stays silent. If someone adds a fifth state next year, it also lands in default, and nobody is told."
            : r.missing.length ? `The compiler knows every name of the enum, and sees that ${r.missing.join(" and ")} ${r.missing.length > 1 ? "have" : "has"} no case. Without the warning, these customers would be served by nothing at all.`
            : hasDefault ? "Every state has its case, and default catches only values that are not a state at all, such as 7. This is the safest version, but a new state would still be silent."
            : "Every state has its case. If someone adds a state to the enum, this switch warns at once. But 7 is not a state, so nothing runs for it: check such values where they enter the program."}
        </p>
        <Goals items={COVER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Layout: padding between and after members, decided by alignment ---------- */
export const FIELDS = [{ name: "kind", type: "char", size: 1 }, { name: "fee", type: "double", size: 8 }, { name: "done", type: "char", size: 1 }, { name: "amount", type: "int", size: 4 }] as const;
type Field = (typeof FIELDS)[number];
/** Offsets and size as gcc on x86-64 lays them out: each member at a multiple of its own size, the whole struct a multiple of the largest. */
export function layout(order: readonly Field[]) {
  let at = 0;
  const offsets = order.map((f) => { at = Math.ceil(at / f.size) * f.size; const o = at; at += f.size; return o; });
  const align = Math.max(...order.map((f) => f.size));
  return { offsets, size: Math.ceil(at / align) * align, inside: offsets.some((o, i) => o > (i ? offsets[i - 1] + order[i - 1].size : 0)) };
}
const LAYOUT_GOALS = [["24", "Find an order that wastes 10 bytes: sizeof 24."], ["16", "Find an order with sizeof 16."], ["end", "Find an order whose only gap lies at the very end."]] as const;

export function LayoutLab() {
  const [order, setOrder] = useState<readonly Field[]>(FIELDS);
  const [won, setWon] = useState(new Set<string>());
  const l = layout(order);
  const up = (i: number) => {
    const next = [...order];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    setOrder(next);
    const n = layout(next);
    add(setWon, [n.size === 24 && "24", n.size === 16 && "16", n.size === 16 && !n.inside && "end"]);
  };
  const owner = Array.from({ length: l.size }, (_, b) => order.findIndex((f, i) => b >= l.offsets[i] && b < l.offsets[i] + f.size));
  return (
    <section className="box turn lab" aria-label="Layout lab">
      <div className="head"><span>Layout lab</span>{count(won, LAYOUT_GOALS)}</div>
      <div className="pad">
        <ol className="fields" aria-label="The members, in order">
          {order.map((f, i) => <li key={f.name}><span className="mono">{f.type} {f.name};</span><small>at {l.offsets[i]}, {f.size} byte{f.size > 1 ? "s" : ""}</small><button type="button" className="btn" disabled={i === 0} aria-label={`Move ${f.name} up`} onClick={() => up(i)}>Up</button></li>)}
        </ol>
        <div className="bytes" role="img" aria-label={`${l.size} bytes: ${order.map((f, i) => `${f.name} from byte ${l.offsets[i]}`).join(", ")}. The other ${l.size - 14} bytes are padding.`}>
          {owner.map((o, b) => <span key={b} className={o < 0 ? "gap" : `f${FIELDS.indexOf(order[o])}`}>{o < 0 ? "" : order[o].name[0]}</span>)}
        </div>
        <p className="lab-says" aria-live="polite">sizeof is {l.size}. The members need 14 bytes, so {l.size - 14} bytes are padding{l.inside ? ", and some of them lie between members" : ", all of them at the end, so that the next struct in an array begins at a multiple of 8"}.</p>
        <Goals items={LAYOUT_GOALS} won={won} />
      </div>
    </section>
  );
}
