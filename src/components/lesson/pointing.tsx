"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Pointers in depth". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Pointer arithmetic: one step is one element ---------- */
export const WALK_TYPES = { char: 1, int: 4, double: 8 } as const;
export type WalkType = keyof typeof WALK_TYPES;
export const WALK_VALUES: Record<WalkType, readonly string[]> = { char: ["'N'", "'o'", "'r'", "'a'"], int: ["120", "40", "300", "75"], double: ["1.5", "0.25", "9.0", "7.5"] };
export const WALK_ORDERS = ["p++;", "p--;", "p = p + 2;", "p = a;"] as const;
/** The made-up address of a[0], small so that it is easy to read. */
export const WALK_BASE = 1000;
export const WALK_LENGTH = 4;
/** Where p stands after the order, counted in elements from a[0]. */
export function walk(i: number, order: (typeof WALK_ORDERS)[number]) {
  return order === "p++;" ? i + 1 : order === "p--;" ? i - 1 : order === "p = p + 2;" ? i + 2 : 0;
}
export const walkAddress = (type: WalkType, i: number) => WALK_BASE + i * WALK_TYPES[type];
/** in: *p is allowed. end: one past the end, may be compared but not followed. out: undefined behaviour. */
export const walkPlace = (i: number) => (i >= 0 && i < WALK_LENGTH ? "in" : i === WALK_LENGTH ? "end" : "out");
const WALK_GOALS = [["end", "Make p point one past the end of the array."], ["two", "With one order, make the address grow by exactly 2."], ["eight", "Find the type where p++ adds 8 to the address."], ["out", "Leave the array completely. What does C say?"]] as const;

export function PointerWalk() {
  const [type, setType] = useState<WalkType>("int");
  const [i, setI] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const [said, setSaid] = useState("p = a; p holds the address of a[0]. Choose an order.");
  const place = walkPlace(i), size = WALK_TYPES[type];
  const run = (o: (typeof WALK_ORDERS)[number]) => {
    const n = walk(i, o), grew = walkAddress(type, n) - walkAddress(type, i);
    setI(n);
    const where = walkPlace(n);
    setSaid(o === "p = a;" ? "p holds the address of a[0] again."
      : `${o} moves p by ${Math.abs(n - i)} element${Math.abs(n - i) === 1 ? "" : "s"}. One ${type} has ${size} byte${size === 1 ? "" : "s"}, so the address ${grew < 0 ? "shrinks" : "grows"} by ${Math.abs(grew)}.`
        + (where === "end" ? " Now p points one past the end. You may keep this address and compare it with others, but you may not read *p." : where === "out" ? " p is now outside the array. Even to compute this address is undefined behaviour in C." : ""));
    add(setWon, [where === "end" && "end", grew === 2 && "two", type === "double" && o === "p++;" && "eight", where === "out" && "out"]);
  };
  const cells = [...WALK_VALUES[type], "?"];
  return (
    <section className="box turn lab" aria-label="Pointer walk">
      <div className="head"><span>Pointer walk</span>{count(won, WALK_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The type of the array <select className="mono" value={type} onChange={(e) => { setType(e.target.value as WalkType); setI(0); setSaid("A new array. p = a; points to a[0] again."); }}>{Object.keys(WALK_TYPES).map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <p className="build mono">{type} a[4]; {type} *p = a;</p>
        <div className="chars" role="img" aria-label={`Four elements of type ${type}, ${size} bytes each, at the addresses ${[0, 1, 2, 3].map((k) => walkAddress(type, k)).join(", ")}. The place one past the end is ${walkAddress(type, 4)}. ${place === "out" ? "p is outside the array." : `p points to ${place === "end" ? "one past the end" : `a[${i}]`}.`}`}>
          {cells.map((c, k) => <span key={k} className="char"><small>{k < 4 ? `a[${k}]` : "end"}</small><Flap text={c} className={k === i ? (k < 4 ? "end" : "bad") : ""} /><small>{walkAddress(type, k)}</small></span>)}
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="What p holds">{`p     = ${walkAddress(type, i)}\np - a = ${i}\n*p    = ${place === "in" ? WALK_VALUES[type][i] : place === "end" ? "not allowed: one past the end" : "undefined behaviour"}`}</pre>
        <p className="lab-says" aria-live="polite">{said}</p>
        <div className="moves" role="group" aria-label="Orders">{WALK_ORDERS.map((o) => <button key={o} type="button" className="btn mono" disabled={place === "out" && o !== "p = a;"} onClick={() => run(o)}>{o}</button>)}</div>
        <Goals items={WALK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- const and pointers: which part does the const protect? ---------- */
export const CONST_DECLS = ["int *p", "const int *p", "int *const p", "const int *const p"] as const;
export type ConstDecl = (typeof CONST_DECLS)[number];
export const CONST_ORDERS = ["*p = 5;", "p = &limit;", "printf(\"%d\", *p);"] as const;
export type ConstOrder = (typeof CONST_ORDERS)[number];
/** The same sentence, read from right to left. */
export const CONST_READ: Record<ConstDecl, string> = {
  "int *p": "p is a pointer to an int.",
  "const int *p": "p is a pointer to an int that is const. The int is protected, p is not.",
  "int *const p": "p is a const pointer to an int. p is protected, the int is not.",
  "const int *const p": "p is a const pointer to an int that is const. Both are protected.",
};
/** null: it compiles. Otherwise the start of gcc's error message. */
export function constVerdict(decl: ConstDecl, order: ConstOrder): string | null {
  const valueFixed = decl.startsWith("const"), pointerFixed = decl.includes("*const");
  if (order === "*p = 5;" && valueFixed) return `assignment of read-only location '${pointerFixed ? "*(const int *)p" : "*p"}'`;
  if (order === "p = &limit;" && pointerFixed) return "assignment of read-only variable 'p'";
  return null;
}
const CONST_GOALS = [["value", "Find a declaration where p can move, but *p = 5; is refused."], ["pointer", "Find a declaration where *p = 5; works, but p can never move."], ["read", "Find the declaration that allows only reading."], ["all", "Find the declaration that allows all three orders."]] as const;
/** A goal is reached when every order that tells this declaration apart has been tried with it. */
export function constGoals(tried: ReadonlySet<string>) {
  const has = (d: ConstDecl, ...orders: ConstOrder[]) => orders.every((o) => tried.has(`${d}|${o}`));
  return [has("const int *p", "*p = 5;", "p = &limit;") && "value", has("int *const p", "*p = 5;", "p = &limit;") && "pointer",
    has("const int *const p", ...CONST_ORDERS) && "read", has("int *p", ...CONST_ORDERS) && "all"];
}

export function ConstLab() {
  const [decl, setDecl] = useState<ConstDecl>("const int *p");
  const [last, setLast] = useState<{ order: ConstOrder; error: string | null } | null>(null);
  const [tried, setTried] = useState<ReadonlySet<string>>(new Set());
  const [won, setWon] = useState(new Set<string>());
  const run = (order: ConstOrder) => {
    const next = new Set(tried).add(`${decl}|${order}`);
    setTried(next); setLast({ order, error: constVerdict(decl, order) });
    add(setWon, constGoals(next));
  };
  return (
    <section className="box turn lab" aria-label="const lab">
      <div className="head"><span>const lab</span>{count(won, CONST_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The declaration <select className="mono" value={decl} onChange={(e) => { setDecl(e.target.value as ConstDecl); setLast(null); }}>{CONST_DECLS.map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <p className="build mono">int balance = 240; int limit = 500;<br />{decl} = &amp;balance;</p>
        <p><b>Read from right to left:</b> {CONST_READ[decl]}</p>
        <div className="moves" role="group" aria-label="Orders">{CONST_ORDERS.map((o) => <button key={o} type="button" className="btn mono" onClick={() => run(o)}>{o}</button>)}</div>
        <pre tabIndex={0} className="out" role="group" aria-label="The compiler says">{!last ? "Choose an order. The compiler will answer." : last.error ? `error: ${last.error}` : last.order === "*p = 5;" ? "Compiles. balance is now 5." : last.order === "p = &limit;" ? "Compiles. p now points to limit." : "Compiles. It prints 240."}</pre>
        <p className="lab-says" aria-live="polite">{!last ? "" : last.error ? (last.order === "*p = 5;" ? "The const on the left of * protects the int at the end of the arrow. Nobody may change it through p." : "The const on the right of * protects p itself. It must point to balance for its whole life.") : last.order === "printf(\"%d\", *p);" ? "Reading is always allowed. const only forbids changes." : "Nothing in this declaration forbids it."}</p>
        <Goals items={CONST_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Pointers to pointers: two arrows in a row ---------- */
export interface Chain { a: number; b: number; p: "a" | "b" }
export const CHAIN_START: Chain = { a: 10, b: 99, p: "a" };
/** Small made-up addresses for the drawing. */
export const CHAIN_ADDRESS = { a: 140, b: 144, p: 152, pp: 160 } as const;
export const CHAIN_ORDERS = ["*pp = &a;", "*pp = &b;", "**pp = 5;", "**pp = **pp + 1;", "a = **pp;"] as const;
export function follow(m: Chain, order: (typeof CHAIN_ORDERS)[number]): Chain {
  if (order === "*pp = &a;") return { ...m, p: "a" };
  if (order === "*pp = &b;") return { ...m, p: "b" };
  if (order === "a = **pp;") return { ...m, a: m[m.p] };
  return { ...m, [m.p]: order === "**pp = 5;" ? 5 : m[m.p] + 1 };
}
const CHAIN_GOALS = [["moved", "Make p point to b, with no order that names p."], ["five", "Make both a and b hold 5."], ["copy", "Bring the 99 into a."], ["hundred", "Make b hold 100."]] as const;

export function ChainLab() {
  const [m, setM] = useState<Chain>(CHAIN_START);
  const [say, setSay] = useState("pp holds 152, the address of p. p holds 140, the address of a.");
  const [won, setWon] = useState(new Set<string>());
  const run = (o: (typeof CHAIN_ORDERS)[number]) => {
    const n = follow(m, o);
    setM(n);
    setSay(o.startsWith("*pp =") ? `*pp is p. So p gets a new address: ${CHAIN_ADDRESS[n.p]}, the address of ${n.p}. pp did not change, and neither did a or b.`
      : o === "a = **pp;" ? `**pp: go to p, then on to ${m.p}. Read ${m[m.p]}, and put it into a.`
      : `**pp: first to p, then to ${m.p}. ${m.p} changes from ${m[m.p]} to ${n[m.p]}. Both pointers stay as they are.`);
    add(setWon, [o === "*pp = &b;" && m.p === "a" && "moved", n.a === 5 && n.b === 5 && "five", n.a === 99 && m.a !== 99 && "copy", n.b === 100 && "hundred"]);
  };
  const row = (name: string, type: string, address: number, value: string, hot = false) => (
    <span className="char"><small>{type} {name}</small><Flap text={value} className={hot ? "end" : ""} /><small>at {address}</small></span>
  );
  return (
    <section className="box turn lab" aria-label="Two arrows">
      <div className="head"><span>Two arrows</span>{count(won, CHAIN_GOALS)}</div>
      <div className="pad">
        <p className="build mono">int a = 10; int b = 99;<br />int *p = &amp;a; int **pp = &amp;p;</p>
        <div className="chars" role="img" aria-label={`pp holds ${CHAIN_ADDRESS.p}, the address of p. p holds ${CHAIN_ADDRESS[m.p]}, the address of ${m.p}. a holds ${m.a}, b holds ${m.b}.`}>
          {row("pp", "int **", CHAIN_ADDRESS.pp, String(CHAIN_ADDRESS.p))}
          {row("p", "int *", CHAIN_ADDRESS.p, String(CHAIN_ADDRESS[m.p]))}
          {row("a", "int", CHAIN_ADDRESS.a, String(m.a), m.p === "a")}
          {row("b", "int", CHAIN_ADDRESS.b, String(m.b), m.p === "b")}
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="The chain">{`pp -> p -> ${m.p}\n*pp  is p, it holds ${CHAIN_ADDRESS[m.p]}\n**pp is ${m.p}, it holds ${m[m.p]}`}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="moves" role="group" aria-label="Orders">{CHAIN_ORDERS.map((o) => <button key={o} type="button" className="btn mono" disabled={Math.abs(m.a) > 998 || Math.abs(m.b) > 998} onClick={() => run(o)}>{o}</button>)}</div>
        <button type="button" className="btn quiet" onClick={() => { setM(CHAIN_START); setSay("a holds 10, b holds 99, and p points to a again."); }}>Start over</button>
        <Goals items={CHAIN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Function pointers: qsort with a comparison that you choose ---------- */
export const SORT_LISTS = { day: [120, 45, 300, 7, 88], extreme: [2000000000, -1500000000, -2000000000] } as const;
export type SortList = keyof typeof SORT_LISTS;
export const SORT_RULES = {
  smaller_first: "return (*x > *y) - (*x < *y);",
  larger_first: "return (*x < *y) - (*x > *y);",
  closer_to_100: "return (dist(*x) > dist(*y)) - (dist(*x) < dist(*y));",
  minus: "return *x - *y;",
} as const;
export type SortRule = keyof typeof SORT_RULES;
/** The sign that the C function returns. null: the subtraction overflows, which is undefined behaviour. */
export function compareWith(rule: SortRule, x: number, y: number): number | null {
  const sign = (a: number, b: number) => (a > b ? 1 : 0) - (a < b ? 1 : 0);
  const dist = (v: number) => Math.abs(v - 100);
  if (rule === "minus") { const d = x - y; return d > 2147483647 || d < -2147483648 ? null : Math.sign(d); }
  return rule === "smaller_first" ? sign(x, y) : rule === "larger_first" ? sign(y, x) : sign(dist(x), dist(y));
}
/** What qsort produces. null: a comparison overflows. In the extreme list, -1500000000 and 2000000000 end up side by side, so every correct sort must compare them, and that subtraction overflows. No list has two elements that compare equal, so the order is fully decided. */
export function sortWith(rule: SortRule, list: readonly number[]): number[] | null {
  const out = [...list].sort((x, y) => compareWith(rule, x, y) ?? Math.sign(x - y));
  return out.slice(1).some((y, i) => compareWith(rule, out[i], y) === null) ? null : out;
}
const SORT_GOALS = [["down", "Sort the day from large to small."], ["near", "Put 88 first."], ["broken", "Find the rule that breaks on the extreme list."], ["safe", "Sort the extreme list correctly from small to large."]] as const;

export function SortLab() {
  const [list, setList] = useState<SortList>("day");
  const [rule, setRule] = useState<SortRule>("smaller_first");
  const [done, setDone] = useState<{ list: SortList; rule: SortRule; out: number[] | null } | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const sort = () => {
    const out = sortWith(rule, SORT_LISTS[list]);
    setDone({ list, rule, out });
    add(setWon, [list === "day" && rule === "larger_first" && "down", out?.[0] === 88 && "near", !out && "broken", list === "extreme" && rule === "smaller_first" && "safe"]);
  };
  return (
    <section className="box turn lab" aria-label="Sort lab">
      <div className="head"><span>Sort lab</span>{count(won, SORT_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The list <select value={list} onChange={(e) => setList(e.target.value as SortList)}><option value="day">the day: {SORT_LISTS.day.join(", ")}</option><option value="extreme">extreme: {SORT_LISTS.extreme.join(", ")}</option></select></label>
          <label>The comparison <select className="mono" value={rule} onChange={(e) => setRule(e.target.value as SortRule)}>{Object.keys(SORT_RULES).map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="The comparison function">{`int ${rule}(const void *a, const void *b) {\n    const int *x = a;\n    const int *y = b;\n    ${SORT_RULES[rule]}\n}\n\nqsort(list, ${SORT_LISTS[list].length}, sizeof list[0], ${rule});`}</pre>
        <div className="row"><button type="button" className="btn main" onClick={sort}>Run qsort</button></div>
        <p className="lab-says" aria-live="polite">{!done ? "Choose a list and a comparison, and let qsort call it."
          : done.out ? `qsort called ${done.rule} again and again, each time with the addresses of two elements. The result: ${done.out.join(", ")}.${done.rule === "minus" ? " It worked, because no subtraction left the range of an int. Try the extreme list." : ""}`
          : "To put -1500000000 and 2000000000 in order, qsort must compare them. 2000000000 - (-1500000000) does not fit into an int. That is undefined behaviour: in our runner, the guard stops the program. Without it, the result could have the wrong sign, and the list would be sorted wrongly."}</p>
        <Goals items={SORT_GOALS} won={won} />
      </div>
    </section>
  );
}
