"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Databases with SQLite". The rules are exported, so they can be tested against real SQLite. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Lesson 1: build a question for the ledger ---------- */
export const LEDGER: readonly (readonly [number, string, number])[] = [[1, "Nora", 24000], [2, "Omar", 9050], [3, "Nora", -5000], [4, "Pia", 700], [5, "Omar", -1200], [6, "Nora", 300]];
export const FILTERS = ["", "cents > 1000", "cents < 0", "account = 'Nora'"] as const;
export const ORDERS = ["", "cents ASC", "cents DESC"] as const;
export const SHAPES = ["rows", "count", "sum", "per account"] as const;
export type Filter = (typeof FILTERS)[number];
export type Order = (typeof ORDERS)[number];
export type Shape = (typeof SHAPES)[number];

/** The text of the question. Only a list of rows can be sorted here. */
export function questionSql(filter: Filter, order: Order, shape: Shape) {
  const where = filter ? ` WHERE ${filter}` : "";
  if (shape === "count") return `SELECT COUNT(*) FROM ledger${where};`;
  if (shape === "sum") return `SELECT SUM(cents) FROM ledger${where};`;
  if (shape === "per account") return `SELECT account, SUM(cents) FROM ledger${where} GROUP BY account ORDER BY account;`;
  return `SELECT id, account, cents FROM ledger${where}${order ? ` ORDER BY ${order}` : ""};`;
}
const keep = (filter: Filter) => LEDGER.filter(([, a, c]) => (filter === "" ? true : filter === "cents > 1000" ? c > 1000 : filter === "cents < 0" ? c < 0 : a === "Nora"));
/** The rows that the callback of the lesson prints, with the values joined by a bar. */
export function questionRows(filter: Filter, order: Order, shape: Shape) {
  const rows = keep(filter);
  if (shape === "count") return [`${rows.length}`];
  if (shape === "sum") return [`${rows.reduce((s, r) => s + r[2], 0)}`];
  if (shape === "per account") {
    const sums = new Map<string, number>();
    rows.forEach(([, a, c]) => sums.set(a, (sums.get(a) ?? 0) + c));
    return [...sums].sort(([a], [b]) => (a < b ? -1 : 1)).map(([a, s]) => `${a}|${s}`);
  }
  const sorted = order === "cents ASC" ? [...rows].sort((a, b) => a[2] - b[2]) : order === "cents DESC" ? [...rows].sort((a, b) => b[2] - a[2]) : rows;
  return sorted.map((r) => r.join("|"));
}
const QUERY_GOALS = [["nora", "Find out what Nora has in total."], ["minus", "Count the entries that take money out (less than 0)."], ["big", "List the large entries, the biggest first."], ["per", "Show one total for each customer."]] as const;

export function QueryLab() {
  const [filter, setFilter] = useState<Filter>("");
  const [order, setOrder] = useState<Order>("");
  const [shape, setShape] = useState<Shape>("rows");
  const [won, setWon] = useState(new Set<string>());
  const look = (f: Filter, o: Order, s: Shape) =>
    add(setWon, [s === "sum" && f === "account = 'Nora'" && "nora", s === "count" && f === "cents < 0" && "minus", s === "rows" && f === "cents > 1000" && o === "cents DESC" && "big", s === "per account" && f === "" && "per"]);
  const pick = (f: Filter, o: Order, s: Shape) => { setFilter(f); setOrder(o); setShape(s); look(f, o, s); };
  const rows = questionRows(filter, order, shape);
  return (
    <section className="box turn lab" aria-label="Question lab">
      <div className="head"><span>Question lab</span>{count(won, QUERY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The table <code>ledger</code> has six rows. Build a question, and read the answer that SQLite gives.</p>
        <table className="mono small" aria-label="The table ledger"><thead><tr><th>id</th><th>account</th><th>cents</th></tr></thead><tbody>{LEDGER.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
        <div className="row" role="group" aria-label="What to show">{SHAPES.map((s) => <button key={s} type="button" className="btn" aria-pressed={shape === s} onClick={() => pick(filter, s === "rows" ? order : "", s)}>{s === "rows" ? "the rows" : s === "count" ? "how many" : s === "sum" ? "the total" : "total per account"}</button>)}</div>
        <div className="row" role="group" aria-label="Which rows">{FILTERS.map((f) => <button key={f} type="button" className="btn" aria-pressed={filter === f} onClick={() => pick(f, order, shape)}>{f ? `WHERE ${f}` : "all rows"}</button>)}</div>
        <div className="row" role="group" aria-label="Order">{ORDERS.map((o) => <button key={o} type="button" className="btn" disabled={shape !== "rows"} aria-pressed={order === o && shape === "rows"} onClick={() => pick(filter, o, shape)}>{o ? `ORDER BY ${o}` : "no order given"}</button>)}</div>
        <pre tabIndex={0} className="out" role="group" aria-label="The question">{questionSql(filter, order, shape)}</pre>
        <pre tabIndex={0} className="out" role="group" aria-label="The answer">{rows.length ? rows.join("\n") : "(no rows)"}</pre>
        <p className="lab-says" aria-live="polite">{shape === "rows" && order === "" ? "No ORDER BY: SQLite may give the rows in any order. Here you see the order of the ids, but nobody promises it." : shape !== "rows" ? "An answer with COUNT, SUM or GROUP BY is built from many rows. Sorting single rows has no meaning here, so the order buttons are off." : `The rows come sorted by ${order.split(" ")[0]}.`}</p>
        <Goals items={QUERY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 2: text that becomes SQL ---------- */
export const SQL_START = "SELECT cents FROM ledger WHERE account = '";
export const SQL_END = "';";
/** The question as the customer's name is glued into it. */
export const glue = (name: string) => SQL_START + name + SQL_END;
export type Reading = { kind: "value" } | { kind: "breaks"; data: string; rest: string } | { kind: "unterminated" };
/** How SQLite reads the text after the first quote: a quote ends the value, but two quotes in a row stand for one quote. */
export function readGlued(name: string): Reading {
  const s = name + SQL_END;
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== "'") continue;
    if (s[i + 1] === "'") { i++; continue; }
    return i === name.length ? { kind: "value" } : { kind: "breaks", data: s.slice(0, i), rest: s.slice(i + 1) };
  }
  return { kind: "unterminated" };
}
/** Number of entries that the safe version finds: the name is compared as a whole. */
export const boundCount = (name: string) => LEDGER.filter((r) => r[1] === name).length;
export const NAMES = ["Nora", "O'Brien", "x' OR '1'='1", "Omar'; DELETE FROM ledger; --"];
const INJECT_GOALS = [["plain", "Type an honest name, and see it stay a value."], ["quote", "Type a name with one quote, and watch the question break."], ["order", "Make the customer's text bring an order of its own."], ["safe", "See that the bound version keeps every text as a value."]] as const;

export function InjectionLab() {
  const [name, setName] = useState("Nora");
  const [won, setWon] = useState(new Set<string>());
  const look = (n: string) => {
    const r = readGlued(n);
    add(setWon, [r.kind === "value" && n.length > 0 && "plain", r.kind === "unterminated" && "quote", r.kind === "breaks" && /[a-z]{4,}/i.test(r.rest) && "order", n.includes("'") && "safe"]);
  };
  const change = (n: string) => { setName(n); look(n); };
  const r = readGlued(name);
  return (
    <section className="box turn lab" aria-label="Injection lab">
      <div className="head"><span>Injection lab</span>{count(won, INJECT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A customer types a name. Choose one, or type your own, and see what happens in the two versions of the program.</p>
        <div className="row" role="group" aria-label="Examples">{NAMES.map((n) => <button key={n} type="button" className="btn" aria-pressed={name === n} onClick={() => change(n)}>{n}</button>)}</div>
        <label className="small">The name: <input className="mono" value={name} onChange={(e) => change(e.target.value)} aria-label="The name that the customer types" size={34} /></label>
        <p className="mono small"><strong>Glued with snprintf:</strong></p>
        <pre tabIndex={0} className="out" role="group" aria-label="The glued SQL">{glue(name)}</pre>
        <p className="lab-says" aria-live="polite">
          {r.kind === "value" ? `SQLite reads the whole name as one value: "${name}". Here it works.`
            : r.kind === "unterminated" ? "The quote in the name ends the value early, and then a quote is left over. SQLite stops with an error. An honest name did this."
            : `The quote ends the value after "${r.data}". SQLite reads this as SQL, and not as a value: ${r.rest.trim().replace(/;$/, "") || "(nothing)"}`}
        </p>
        <p className="mono small"><strong>With a parameter:</strong></p>
        <pre tabIndex={0} className="out" role="group" aria-label="The prepared SQL">{`SELECT cents FROM ledger WHERE account = ?;\n?1 = "${name}"`}</pre>
        <p className="lab-says" aria-live="polite">The question is the same for every customer. The name is one value, always: {boundCount(name)} {boundCount(name) === 1 ? "entry matches" : "entries match"}.</p>
        <Goals items={INJECT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 3: a transfer that fails in the middle ---------- */
export const START = { nora: 24000, omar: 9050 } as const;
export const LIMITS = { nora: 100000, omar: 10000 } as const;
export const AMOUNTS = [500, 950, 951, 5000, 30000] as const;
export type Outcome = { steps: string[]; nora: number; omar: number };
/** The transfer of the lesson. With `useTx`, a failed step is followed by ROLLBACK. Without it, the program just stops. */
export function transfer(amount: number, useTx: boolean): Outcome {
  let nora: number = START.nora, omar: number = START.omar;
  const steps: string[] = [];
  if (useTx) steps.push("BEGIN: ok");
  const noraAfter = nora - amount;
  if (noraAfter < 0 || noraAfter > LIMITS.nora) {
    steps.push(`UPDATE Nora - ${amount}: CHECK failed (19)`);
    if (useTx) steps.push("ROLLBACK: ok");
    return { steps, nora, omar };
  }
  nora = noraAfter;
  steps.push(`UPDATE Nora - ${amount}: ok`);
  const omarAfter = omar + amount;
  if (omarAfter < 0 || omarAfter > LIMITS.omar) {
    steps.push(`UPDATE Omar + ${amount}: CHECK failed (19)`);
    if (useTx) { nora = START.nora; steps.push("ROLLBACK: ok"); }
    return { steps, nora, omar };
  }
  omar = omarAfter;
  steps.push(`UPDATE Omar + ${amount}: ok`);
  if (useTx) steps.push("COMMIT: ok");
  return { steps, nora, omar };
}
const MONEY_GOALS = [["ok", "Make a transfer that works."], ["lost", "Make money vanish: the total must change."], ["safe", "Make a transfer fail, and keep both balances as they were."], ["early", "Make a transfer fail at the first step, without a transaction."]] as const;

export function TransferLab() {
  const [amount, setAmount] = useState<number>(500);
  const [useTx, setUseTx] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const look = (a: number, t: boolean) => {
    const o = transfer(a, t), failed = o.steps.some((s) => s.includes("failed")), total = o.nora + o.omar;
    add(setWon, [!failed && "ok", total !== START.nora + START.omar && "lost", failed && t && total === START.nora + START.omar && o.nora === START.nora && "safe", failed && !t && o.nora === START.nora && "early"]);
  };
  const o = transfer(amount, useTx), total = o.nora + o.omar, before = START.nora + START.omar;
  return (
    <section className="box turn lab" aria-label="Transfer lab">
      <div className="head"><span>Transfer lab</span>{count(won, MONEY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Move money from Nora (has {START.nora}, may hold up to {LIMITS.nora}) to Omar (has {START.omar}, may hold up to {LIMITS.omar}). The database refuses any step that breaks a limit.</p>
        <div className="row" role="group" aria-label="Amount">{AMOUNTS.map((a) => <button key={a} type="button" className="btn" aria-pressed={amount === a} onClick={() => { setAmount(a); look(a, useTx); }}>{a}</button>)}</div>
        <div className="row" role="group" aria-label="Transaction">
          <button type="button" className="btn" aria-pressed={!useTx} onClick={() => { setUseTx(false); look(amount, false); }}>Two plain statements</button>
          <button type="button" className="btn" aria-pressed={useTx} onClick={() => { setUseTx(true); look(amount, true); }}>BEGIN ... COMMIT or ROLLBACK</button>
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="What the program did">{o.steps.join("\n")}</pre>
        <p className="mono small" aria-live="polite">Nora {o.nora}, Omar {o.omar}, together {total}</p>
        <p className="lab-says" aria-live="polite">{total !== before ? `${before - total} cents are gone. The debit was kept, and the credit was refused. Nobody has them.` : o.steps.some((s) => s.includes("failed")) ? (useTx ? "A step failed, and ROLLBACK took back everything since BEGIN. It is as if nothing had happened." : "The first step failed, so nothing was changed yet. Without a transaction, this is luck, not safety.") : "Both steps worked, and the total is the same as before."}</p>
        <Goals items={MONEY_GOALS} won={won} />
      </div>
    </section>
  );
}
