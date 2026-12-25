"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Advanced module "Databases with SQL". The rules are exported, so they can be tested against real SQLite. */

const add = (won: Set<string>, ids: readonly (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);
const Out = ({ lines, empty, label = "Screen" }: { lines: readonly string[]; empty: string; label?: string }) => (
  <pre className="out" tabIndex={0} aria-label={label}>{lines.length ? lines.join("\n") : <em>{empty}</em>}</pre>
);

/* ---------- How Python writes values ---------- */
export interface Float { f: number }
export type Value = string | number | null | Float;
export const pyStr = (s: string) => (s.includes("'") && !s.includes('"') ? `"${s}"` : `'${s.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`);
export function pyVal(v: Value): string {
  if (v === null) return "None";
  if (typeof v === "string") return pyStr(v);
  if (typeof v === "number") return String(v);
  return Number.isInteger(v.f) ? `${v.f}.0` : String(v.f);
}
export const pyTuple = (row: readonly Value[]) => `(${row.map(pyVal).join(", ")}${row.length === 1 ? "," : ""})`;
export const pyList = (rows: readonly (readonly Value[])[]) => `[${rows.map(pyTuple).join(", ")}]`;

/* ---------- first-sql: SELECT, WHERE, ORDER BY, LIMIT ---------- */
export interface Trip { bike: number; station: string; minutes: number }
export const TRIPS: readonly Trip[] = [
  { bike: 4, station: "Harbour", minutes: 12 }, { bike: 7, station: "Park", minutes: 25 }, { bike: 9, station: "Harbour", minutes: 31 },
  { bike: 4, station: "Market", minutes: 8 }, { bike: 12, station: "Park", minutes: 40 }, { bike: 7, station: "Harbour", minutes: 19 },
];
export const SEL_COLS = ["*", "bike, minutes", "station, minutes"] as const;
export const SEL_WHERE = ["", "station = 'Harbour'", "minutes > 20", "minutes > 45", "station = 'Park' AND minutes > 30", "station = 'Park' OR minutes > 30"] as const;
export const SEL_ORDER = ["", "minutes", "minutes DESC", "station, minutes", "bike, minutes"] as const;
export const SEL_LIMIT = ["", "1", "3"] as const;
const WHERE_TEST: readonly ((t: Trip) => boolean)[] = [
  () => true, (t) => t.station === "Harbour", (t) => t.minutes > 20, (t) => t.minutes > 45,
  (t) => t.station === "Park" && t.minutes > 30, (t) => t.station === "Park" || t.minutes > 30,
];
const ORDER_KEY: readonly ((a: Trip, b: Trip) => number)[] = [
  () => 0, (a, b) => a.minutes - b.minutes, (a, b) => b.minutes - a.minutes,
  (a, b) => (a.station < b.station ? -1 : a.station > b.station ? 1 : a.minutes - b.minutes),
  (a, b) => a.bike - b.bike || a.minutes - b.minutes,
];
export interface SelectQuery { cols: number; where: number; order: number; limit: number }
export const selectSql = (q: SelectQuery) =>
  [`SELECT ${SEL_COLS[q.cols]} FROM trips`, SEL_WHERE[q.where] && `WHERE ${SEL_WHERE[q.where]}`, SEL_ORDER[q.order] && `ORDER BY ${SEL_ORDER[q.order]}`, SEL_LIMIT[q.limit] && `LIMIT ${SEL_LIMIT[q.limit]}`].filter(Boolean).join("\n");
/** What Python prints, one tuple per line. Without ORDER BY, this shows the table order, which SQL does not promise. */
export function selectRows(q: SelectQuery): string[] {
  const kept = TRIPS.filter(WHERE_TEST[q.where]).sort(ORDER_KEY[q.order]).slice(0, SEL_LIMIT[q.limit] ? Number(SEL_LIMIT[q.limit]) : undefined);
  return kept.map((t) => pyTuple(q.cols === 0 ? [t.bike, t.station, t.minutes] : q.cols === 1 ? [t.bike, t.minutes] : [t.station, t.minutes]));
}
const SEL_GOALS = [["harbour", "Get only the trips that started at Harbour."], ["longest", "Get the single longest trip of all."], ["none", "Ask a question that finds no row."], ["andor", "Try both Park questions, and see how AND and OR differ."]] as const;
export function SelectLabPy() {
  const [q, setQ] = useState<SelectQuery>({ cols: 0, where: 0, order: 1, limit: 0 });
  const [seen, setSeen] = useState(new Set<number>());
  const [won, setWon] = useState(new Set<string>());
  const rows = selectRows(q);
  const change = (part: Partial<SelectQuery>) => {
    const n = { ...q, ...part }, r = selectRows(n), s = new Set([...seen, n.where]);
    setQ(n); setSeen(s);
    setWon((w) => add(w, [n.where === 1 && "harbour", n.order === 2 && n.limit === 1 && n.where !== 3 && "longest", r.length === 0 && "none", s.has(4) && s.has(5) && "andor"]));
  };
  const pick = (label: string, list: readonly string[], value: number, key: keyof SelectQuery) => (
    <label>{label} <select className="pya-pick" value={value} onChange={(e) => change({ [key]: Number(e.target.value) })}>{list.map((x, i) => <option key={x} value={i}>{x || "(none)"}</option>)}</select></label>
  );
  return (
    <section className="box turn lab" aria-label="Build a SELECT">
      <div className="head"><span>Build a SELECT</span>{count(won, SEL_GOALS)}</div>
      <div className="pad">
        <div className="row pya-picks">
          {pick("SELECT", SEL_COLS, q.cols, "cols")}
          {pick("WHERE", SEL_WHERE, q.where, "where")}
          {pick("ORDER BY", SEL_ORDER, q.order, "order")}
          {pick("LIMIT", SEL_LIMIT, q.limit, "limit")}
        </div>
        <Out lines={[selectSql(q)]} empty="" label="The SQL" />
        <Out lines={rows} empty="No row: the loop prints nothing." />
        <p className="lab-says" aria-live="polite">
          {rows.length} {rows.length === 1 ? "row" : "rows"}.{" "}
          {q.order === 0 ? "No ORDER BY: SQLite may hand the rows out in any order. Here you see the order of the table, but nothing promises it." : `Sorted by ${SEL_ORDER[q.order]}.`}
        </p>
        <Goals items={SEL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- sqlite-from-python: a cursor and its rows ---------- */
export const CURSOR_ROWS: readonly (readonly Value[])[] = [[4, 12], [7, 19], [9, 31]];
export const CURSOR_QUESTION = "SELECT bike, minutes FROM trips WHERE station = 'Harbour' ORDER BY minutes";
export const CURSOR_ACTS = ["cursor = db.execute(question)", "print(cursor.fetchone())", "print(cursor.fetchall())", "for row in cursor: print(row)"] as const;
export type CursorAct = (typeof CURSOR_ACTS)[number];
/** at: -1 no cursor yet, else the number of rows already read. */
export function cursorStep(at: number, act: CursorAct): { at: number; shows: string[] } {
  if (act === CURSOR_ACTS[0]) return { at: 0, shows: [] };
  if (at < 0) return { at, shows: ["NameError: name 'cursor' is not defined"] };
  const rest = CURSOR_ROWS.slice(at), end = CURSOR_ROWS.length;
  if (act === CURSOR_ACTS[1]) return at < end ? { at: at + 1, shows: [pyTuple(CURSOR_ROWS[at])] } : { at, shows: ["None"] };
  if (act === CURSOR_ACTS[2]) return { at: end, shows: [pyList(rest)] };
  return { at: end, shows: rest.map(pyTuple) };
}
const CURSOR_GOALS = [["one", "Get one row with fetchone."], ["none", "Make fetchone give None."], ["rest", "Read one row, then get the rest as a list."], ["again", "Use a cursor up, then make a new one and read again."]] as const;
export function CursorLabPy() {
  const [at, setAt] = useState(-1);
  const [log, setLog] = useState<string[]>([]);
  const [used, setUsed] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const press = (act: CursorAct) => {
    const r = cursorStep(at, act), end = CURSOR_ROWS.length;
    const readRow = act !== CURSOR_ACTS[0] && at >= 0 && at < end;
    setAt(r.at);
    setLog((l) => [...l, `>>> ${act}`, ...r.shows].slice(-10));
    setWon((w) => add(w, [act === CURSOR_ACTS[1] && readRow && "one", r.shows[0] === "None" && "none", act === CURSOR_ACTS[2] && at > 0 && at < end && "rest", readRow && fresh && "again"]));
    if (act === CURSOR_ACTS[0]) setFresh(used);
    if (at >= 0 && r.at === end) setUsed(true);
  };
  const where = at < 0 ? "There is no cursor yet." : at < CURSOR_ROWS.length ? `The cursor stands before row ${at + 1} of ${CURSOR_ROWS.length}.` : "The cursor is used up. Every call now finds nothing.";
  return (
    <section className="box turn lab" aria-label="Read with a cursor">
      <div className="head"><span>Read with a cursor</span>{count(won, CURSOR_GOALS)}</div>
      <div className="pad">
        <Out lines={[`question = "${CURSOR_QUESTION}"`, "# the answer has 3 rows"]} empty="" label="The question" />
        <div className="row">
          {CURSOR_ACTS.map((act) => <button key={act} type="button" className="btn mono" onClick={() => press(act)}>{act}</button>)}
          <button type="button" className="btn" onClick={() => { setAt(-1); setLog([]); setUsed(false); setFresh(false); }}>Start again</button>
        </div>
        <Out lines={log} empty="Press a button." />
        <p className="lab-says" aria-live="polite">{where}</p>
        <Goals items={CURSOR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- joins: which pairs ON keeps ---------- */
export const STATIONS: readonly { id: number; name: string }[] = [{ id: 1, name: "Harbour" }, { id: 2, name: "Park" }, { id: 3, name: "Market" }, { id: 4, name: "Museum" }];
export const JOIN_TRIPS: readonly { bike: number; station_id: number; minutes: number }[] = [
  { bike: 4, station_id: 1, minutes: 12 }, { bike: 7, station_id: 2, minutes: 25 }, { bike: 9, station_id: 1, minutes: 31 },
  { bike: 4, station_id: 3, minutes: 8 }, { bike: 12, station_id: 2, minutes: 40 }, { bike: 7, station_id: 1, minutes: 19 },
];
export const JOIN_KINDS = ["JOIN", "LEFT JOIN", "JOIN without ON"] as const;
export type JoinKind = (typeof JOIN_KINDS)[number];
export const joinSql = (kind: JoinKind) => `SELECT stations.name, trips.bike, trips.minutes\nFROM stations ${kind === "LEFT JOIN" ? "LEFT JOIN" : "JOIN"} trips${kind === "JOIN without ON" ? "" : " ON trips.station_id = stations.id"}\nORDER BY stations.name, trips.minutes`;
/** The rows of the answer, as Python prints them. NULL sorts first in SQLite, but each station without a partner has only one row. */
export function joinRows(kind: JoinKind): string[] {
  const rows: Value[][] = [];
  for (const s of STATIONS) {
    const mates = JOIN_TRIPS.filter((t) => kind === "JOIN without ON" || t.station_id === s.id);
    for (const t of mates) rows.push([s.name, t.bike, t.minutes]);
    if (!mates.length && kind === "LEFT JOIN") rows.push([s.name, null, null]);
  }
  rows.sort((a, b) => (a[0]! < b[0]! ? -1 : a[0]! > b[0]! ? 1 : ((a[2] as number) ?? -1) - ((b[2] as number) ?? -1)));
  return rows.map(pyTuple);
}
export function joinPair(kind: JoinKind, p: number) {
  const s = STATIONS[Math.floor(p / JOIN_TRIPS.length)], t = JOIN_TRIPS[p % JOIN_TRIPS.length];
  const keep = kind === "JOIN without ON" || t.station_id === s.id;
  return { s, t, keep };
}
const JOIN_GOALS = [["match", "Step to a pair that ON keeps."], ["drop", "Step to a pair that ON throws away."], ["museum", "Make Museum appear, with None."], ["cross", "See how many rows come back without ON."]] as const;
export function JoinViewLabPy() {
  const [kind, setKind] = useState<JoinKind>("JOIN");
  const [p, setP] = useState(-1);
  const [won, setWon] = useState(new Set<string>());
  const pairs = STATIONS.length * JOIN_TRIPS.length;
  const rows = joinRows(kind);
  const choose = (k: JoinKind) => { setKind(k); setP(-1); setWon((w) => add(w, [k === "LEFT JOIN" && "museum", k === "JOIN without ON" && "cross"])); };
  const step = () => {
    const n = (p + 1) % pairs, r = joinPair(kind, n);
    setP(n);
    setWon((w) => add(w, [r.keep && kind !== "JOIN without ON" && "match", !r.keep && "drop"]));
  };
  let says = "Press Next pair. SQLite puts each station next to each trip and tests ON.";
  if (p >= 0) {
    const { s, t, keep } = joinPair(kind, p);
    says = kind === "JOIN without ON"
      ? `${s.name} (id ${s.id}) and the trip of bike ${t.bike} (station_id ${t.station_id}): there is no ON, so every pair is kept.`
      : `${s.name} (id ${s.id}) and the trip of bike ${t.bike} (station_id ${t.station_id}): ${keep ? `${t.station_id} = ${s.id}, kept.` : `${t.station_id} is not ${s.id}, thrown away.`}`;
    if (kind === "LEFT JOIN" && s.name === "Museum" && p % JOIN_TRIPS.length === JOIN_TRIPS.length - 1) says += " Museum found no partner at all, so LEFT JOIN keeps one row for it, with None.";
  }
  return (
    <section className="box turn lab" aria-label="Walk through a join">
      <div className="head"><span>Walk through a join</span>{count(won, JOIN_GOALS)}</div>
      <div className="pad">
        <div className="row">
          {JOIN_KINDS.map((k) => <button key={k} type="button" className="btn" aria-pressed={kind === k} onClick={() => choose(k)}>{k}</button>)}
          <button type="button" className="btn" onClick={step}>Next pair</button>
        </div>
        <Out lines={[joinSql(kind)]} empty="" label="The SQL" />
        <p className="lab-says" aria-live="polite">{p >= 0 && <b>Pair {p + 1} of {pairs}. </b>}{says}</p>
        <Out lines={rows} empty="No row." label={`The answer: ${rows.length} rows`} />
        <Goals items={JOIN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- grouping: piles and the line each pile gives ---------- */
export const GROUP_COLS = ["station", "bike"] as const;
export const GROUP_FNS = ["COUNT(*)", "SUM(minutes)", "MAX(minutes)", "AVG(minutes)"] as const;
export const GROUP_HAVING = ["", "COUNT(*) >= 2", "SUM(minutes) > 50"] as const;
export interface GroupQuery { col: number; fn: number; having: number }
export const groupSql = (q: GroupQuery) =>
  [`SELECT ${GROUP_COLS[q.col]}, ${GROUP_FNS[q.fn]} FROM trips`, `GROUP BY ${GROUP_COLS[q.col]}`, GROUP_HAVING[q.having] && `HAVING ${GROUP_HAVING[q.having]}`, `ORDER BY ${GROUP_COLS[q.col]}`].filter(Boolean).join("\n");
export function groupPiles(q: GroupQuery) {
  const piles = new Map<string | number, number[]>();
  for (const t of TRIPS) {
    const k = q.col === 0 ? t.station : t.bike;
    piles.set(k, [...(piles.get(k) ?? []), t.minutes]);
  }
  const keys = [...piles.keys()].sort((a, b) => (typeof a === "number" ? a - (b as number) : a < b ? -1 : a > b ? 1 : 0));
  return keys.map((k) => {
    const m = piles.get(k)!, sum = m.reduce((a, b) => a + b, 0);
    const value: Value = [m.length, sum, Math.max(...m), { f: sum / m.length }][q.fn];
    const stays = [true, m.length >= 2, sum > 50][q.having];
    return { key: k, minutes: m, value, stays, line: pyTuple([k, value]) };
  });
}
const GROUP_GOALS = [["count", "Count the trips of each station."], ["float", "Get a result with a point: a float."], ["having", "Let HAVING throw away a pile."], ["bike", "Make the piles by bike."]] as const;
export function GroupByLabPy() {
  const [q, setQ] = useState<GroupQuery>({ col: 0, fn: 1, having: 0 });
  const [won, setWon] = useState(new Set<string>());
  const piles = groupPiles(q);
  const change = (part: Partial<GroupQuery>) => {
    const n = { ...q, ...part }, ps = groupPiles(n);
    setQ(n);
    setWon((w) => add(w, [n.col === 0 && n.fn === 0 && "count", n.fn === 3 && "float", ps.some((x) => !x.stays) && "having", n.col === 1 && "bike"]));
  };
  const pick = (label: string, list: readonly string[], value: number, key: keyof GroupQuery) => (
    <label>{label} <select className="pya-pick" value={value} onChange={(e) => change({ [key]: Number(e.target.value) })}>{list.map((x, i) => <option key={x} value={i}>{x || "(none)"}</option>)}</select></label>
  );
  return (
    <section className="box turn lab" aria-label="Piles and lines">
      <div className="head"><span>Piles and lines</span>{count(won, GROUP_GOALS)}</div>
      <div className="pad">
        <div className="row pya-picks">
          {pick("GROUP BY", GROUP_COLS, q.col, "col")}
          {pick("result", GROUP_FNS, q.fn, "fn")}
          {pick("HAVING", GROUP_HAVING, q.having, "having")}
        </div>
        <Out lines={[groupSql(q)]} empty="" label="The SQL" />
        <ul className="pya-piles" aria-label="The piles">
          {piles.map((x) => <li key={x.key} className={x.stays ? "" : "pya-gone"}><b>{String(x.key)}</b>: minutes {x.minutes.join(", ")} → {GROUP_FNS[q.fn]} = {pyVal(x.value)}{x.stays ? "" : " (thrown away by HAVING)"}</li>)}
        </ul>
        <Out lines={piles.filter((x) => x.stays).map((x) => x.line)} empty="No pile is left." />
        <p className="lab-says" aria-live="polite">{piles.length} piles, {piles.filter((x) => x.stays).length} lines on the screen.</p>
        <Goals items={GROUP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- transactions: what each connection sees ---------- */
export interface Books { credit: number; trips: number }
export interface TxState { file: Books; open: Books | null }
export const TX_ACTS = ["UPDATE credit - 60", "INSERT a trip", "db.commit()", "db.rollback()", "program stops, starts again"] as const;
export type TxAct = (typeof TX_ACTS)[number];
export const TX_START: TxState = { file: { credit: 300, trips: 0 }, open: null };
/** The credit has CHECK (credit >= 0). A refused statement changes nothing, and the transaction stays open. */
export function txStep(s: TxState, act: TxAct): { state: TxState; says: string } {
  const now = s.open ?? s.file;
  if (act === "UPDATE credit - 60") {
    if (now.credit < 60) return { state: s, says: "IntegrityError: CHECK constraint failed. This statement changed nothing." };
    return { state: { ...s, open: { ...now, credit: now.credit - 60 } }, says: s.open ? "One more change in the open transaction." : "Python began a transaction. The change is not final yet." };
  }
  if (act === "INSERT a trip") return { state: { ...s, open: { ...now, trips: now.trips + 1 } }, says: s.open ? "One more change in the open transaction." : "Python began a transaction. The change is not final yet." };
  if (act === "db.commit()") return { state: { file: now, open: null }, says: s.open ? "Every change of the transaction is final now." : "Nothing was open, so there was nothing to commit." };
  if (act === "db.rollback()") return { state: { ...s, open: null }, says: s.open ? "Every change since the last commit is undone." : "Nothing was open, so there was nothing to undo." };
  return { state: { ...s, open: null }, says: s.open ? "The open changes were lost. The file has the state of the last commit." : "Nothing was lost: everything had been committed." };
}
const TX_GOALS = [["see", "Make the desk see a change that the office does not see."], ["undo", "Undo two changes with one rollback."], ["lost", "Lose a change by stopping the program."], ["check", "Meet the CHECK rule."]] as const;
export function CommitLabPy() {
  const [s, setS] = useState<TxState>(TX_START);
  const [says, setSays] = useState("Press a button. The desk program has the connection db; the office has a second connection to the same file.");
  const [won, setWon] = useState(new Set<string>());
  const press = (act: TxAct) => {
    const r = txStep(s, act), open = s.open;
    setS(r.state); setSays(r.says);
    const changes = open ? Math.abs(open.trips - s.file.trips) + Math.abs(open.credit - s.file.credit) / 60 : 0;
    setWon((w) => add(w, [!!r.state.open && "see", act === "db.rollback()" && changes >= 2 && "undo", act === "program stops, starts again" && !!open && "lost", r.says.startsWith("IntegrityError") && "check"]));
  };
  const show = (b: Books) => `credit ${b.credit}, trips ${b.trips}`;
  return (
    <section className="box turn lab" aria-label="Commit and rollback">
      <div className="head"><span>Commit and rollback</span>{count(won, TX_GOALS)}</div>
      <div className="pad">
        <div className="row">
          {TX_ACTS.map((act) => <button key={act} type="button" className="btn mono" onClick={() => press(act)}>{act}</button>)}
          <button type="button" className="btn" onClick={() => { setS(TX_START); setSays("Back to the start."); }}>Start again</button>
        </div>
        <Out lines={[`desk (db) sees:  ${show(s.open ?? s.file)}`, `office sees:     ${show(s.file)}`, `final in file:   ${show(s.file)}`, s.open ? "transaction:     open" : "transaction:     none"]} empty="" label="What each one sees" />
        <p className="lab-says" aria-live="polite">{says}</p>
        <Goals items={TX_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- safe-queries: pasted or passed ---------- */
export const CUSTOMERS: readonly (readonly [string, number])[] = [["Noor", 300], ["O'Neill", 80], ["Sam", 50]];
export const TYPED = ["Noor", "O'Neill", "x' OR '1'='1", "Sam'; DELETE FROM customers; --"] as const;
export const PASTE_MODES = ["f-string", "placeholder ?"] as const;
export type PasteMode = (typeof PASTE_MODES)[number];
export const pasteSql = (typed: string, mode: PasteMode) =>
  `SELECT name, credit FROM customers WHERE name = ${mode === "f-string" ? `'${typed}'` : "?"} ORDER BY name`;
/** What the program prints for db.execute(...).fetchall(), or the error. Checked against real SQLite in the tests. */
export function pasteResult(typed: string, mode: PasteMode): string {
  if (mode === "placeholder ?") return pyList(CUSTOMERS.filter(([n]) => n === typed).map((c) => [...c]));
  if (typed === "O'Neill") return 'sqlite3.OperationalError: near "Neill": syntax error';
  if (typed === "x' OR '1'='1") return pyList(CUSTOMERS.map((c) => [...c]));
  if (typed.includes(";")) return "sqlite3.Warning: You can only execute one statement at a time.";
  return pyList(CUSTOMERS.filter(([n]) => n === typed).map((c) => [...c]));
}
const PASTE_GOALS = [["quote", "Break the pasted question with a quote."], ["all", "Get every customer with one search."], ["safe", "Send an attack that finds nobody."], ["oneill", "Find O'Neill."]] as const;
export function PasteLabPy() {
  const [typed, setTyped] = useState(0);
  const [mode, setMode] = useState<PasteMode>("f-string");
  const [won, setWon] = useState(new Set<string>());
  const change = (t: number, m: PasteMode) => {
    setTyped(t); setMode(m);
    const r = pasteResult(TYPED[t], m);
    setWon((w) => add(w, [r.includes("syntax error") && "quote", m === "f-string" && t === 2 && "all", m === "placeholder ?" && t >= 2 && "safe", m === "placeholder ?" && t === 1 && "oneill"]));
  };
  const result = pasteResult(TYPED[typed], mode);
  return (
    <section className="box turn lab" aria-label="Pasted or passed">
      <div className="head"><span>Pasted or passed</span>{count(won, PASTE_GOALS)}</div>
      <div className="pad">
        <p>What is typed into the search box:</p>
        <div className="row">
          {TYPED.map((t, i) => <button key={t} type="button" className="btn mono" aria-pressed={typed === i} onClick={() => change(i, mode)}>{t}</button>)}
        </div>
        <div className="row">
          {PASTE_MODES.map((m) => <button key={m} type="button" className="btn" aria-pressed={mode === m} onClick={() => change(typed, m)}>{m}</button>)}
        </div>
        <Out lines={[pasteSql(TYPED[typed], mode), mode === "f-string" ? "values: none, the name is inside the text" : `values: (${pyStr(TYPED[typed])},)`]} empty="" label="What SQLite gets" />
        <Out lines={[result]} empty="" />
        <p className="lab-says" aria-live="polite">
          {mode === "placeholder ?" ? "The SQL text is the same every time. The typed text is only a value, and is compared as a whole." : result.startsWith("sqlite3") ? "The typed text became part of the SQL, and broke it." : TYPED[typed] === "x' OR '1'='1" ? "The typed text became part of the SQL, and changed the question." : "This name happens to contain nothing that SQL would read."}
        </p>
        <Goals items={PASTE_GOALS} won={won} />
      </div>
    </section>
  );
}
