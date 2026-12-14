"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Collections". The rules are exported, so they can be tested. */

const without = (xs: (string | false)[]) => xs.filter((x): x is string => !!x);

/** One array, drawn as places next to each other, with the index below each place. */
function Places({ row, first = 0, mark, look }: { row: readonly string[]; first?: number; mark?: number; look?: (i: number) => string }) {
  return <div className="arr-row" aria-hidden>{row.map((t, k) => { const i = k + first; return <span key={i} className={`arr-place ${look?.(i) ?? ""}${i === mark ? " now" : ""}`}><Flap text={t} /><small>{i}</small></span>; })}</div>;
}

/* ---------- Arrays: an index that can step outside ---------- */
export const ROW = [120, 40, 300, 0, 75] as const;
export const USES = [
  { code: 'printf("%d\\n", amounts[i]);', name: "Show it" },
  { code: "amounts[i] = 0;", name: "Store 0 in it" },
  { code: "amounts[i] = amounts[i] + 10;", name: "Add 10 to it" },
] as const;
/** What one statement with amounts[i] does. Outside the array, C promises nothing, so nothing is shown. */
export function useElement(row: readonly number[], i: number, use: number) {
  if (i < 0 || i >= row.length) return { inside: false, row: [...row], shows: "" };
  const next = [...row];
  if (use === 1) next[i] = 0;
  if (use === 2) next[i] = row[i] + 10;
  return { inside: true, row: next, shows: use === 0 ? String(row[i]) : "" };
}
const ROW_GOALS = [["first", "Show the first element."], ["last", "Show the last element."], ["zero", "Store 0 in the element that holds 300, and change no other one."], ["out", "Try to use a place on both sides outside the array."]] as const;
export function RowLab() {
  const [row, setRow] = useState<number[]>([...ROW]);
  const [i, setI] = useState(2);
  const [say, setSay] = useState("");
  const [left, setLeft] = useState(new Set<number>());
  const [won, setWon] = useState(new Set<string>());
  const inside = i >= 0 && i < row.length;
  const go = (by: number) => { setI(i + by); setSay(""); };
  const run = (use: number) => {
    const r = useElement(row, i, use);
    setRow(r.row);
    if (!r.inside) {
      const both = new Set(left).add(i);
      setLeft(both);
      setSay(`There is no element ${i}. C does not check this for you. The result is undefined: a strange number, a damaged variable, or a crash. With the memory checker of this course, the program is stopped here.`);
      if (both.size > 1) setWon((w) => new Set(w).add("out"));
      return;
    }
    setSay(use === 0 ? `The screen shows ${r.shows}. The array has not changed.` : `amounts[${i}] was ${row[i]}, and now it holds ${r.row[i]}. The others did not move.`);
    const goal = without([use === 0 && i === 0 && "first", use === 0 && i === row.length - 1 && "last", ROW.every((v, k) => r.row[k] === (k === 2 ? 0 : v)) && "zero"]);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Walk along the array">
      <div className="head"><span>Walk along the array</span>{count(won, ROW_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>int amounts[5] = {"{120, 40, 300, 0, 75}"};</span></div>
        <Places row={["?", ...row.map(String), "?"]} first={-1} mark={i} look={(k) => (k < 0 || k >= row.length ? "outside" : "")} />
        <div className="row"><button type="button" className="btn mono" disabled={i <= -1} onClick={() => go(-1)}>i--</button><span className="mono">i is {i}</span><button type="button" className="btn mono" disabled={i >= row.length} onClick={() => go(1)}>i++</button></div>
        <p className="lab-says" aria-live="polite">{say || (inside ? `amounts[${i}] holds ${row[i]}. It begins ${i} times 4 bytes after the start of the array, so ${i * 4} bytes.` : `i is ${i}. This place is not a part of the array. Somebody else may be using it.`)}</p>
        <div className="arr-keys" role="group" aria-label="Use this element">{USES.map((u, k) => <button key={u.code} type="button" className="btn" onClick={() => run(k)}>{u.name}<code>{u.code}</code></button>)}</div>
        <button type="button" className="btn quiet" onClick={() => { setRow([...ROW]); setI(2); setSay(""); }}>Start over</button>
        <Goals items={ROW_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Arrays and functions: what does the function receive? ---------- */
export const CALLS = [
  { name: "One amount", code: "void raise(int n) {\n    n = n + 10;\n}", call: () => "raise(amounts[0]);" },
  { name: "The array", code: "void raise_all(int a[], int n) {\n    for (int i = 0; i < n; i++) {\n        a[i] = a[i] + 10;\n    }\n}", call: (n: number) => `raise_all(amounts, ${n});` },
  { name: "The array, const", code: "void raise_all(const int a[], int n) {\n    for (int i = 0; i < n; i++) {\n        a[i] = a[i] + 10;\n    }\n}", call: (n: number) => `raise_all(amounts, ${n});` },
] as const;
export type CallEnd = "done" | "refused" | "outside";
/** The amounts in main after the call, and how it ended. */
export function afterCall(row: readonly number[], kind: number, n: number): { row: number[]; end: CallEnd } {
  if (kind === 0) return { row: [...row], end: "done" };
  if (kind === 2) return { row: [...row], end: "refused" };
  return { row: row.map((v, i) => (i < n ? v + 10 : v)), end: n > row.length ? "outside" : "done" };
}
const CALL_GOALS = [["one", "Hand over a single amount. Does the array in main change?"], ["two", "Raise only the first two amounts, with one call."], ["const", "Let the compiler stop a function that wants to change the array."], ["lie", "Tell the function a length that is not true."]] as const;
export function CallLab() {
  const first = [120, 40, 300];
  const [row, setRow] = useState(first);
  const [kind, setKind] = useState(0);
  const [n, setN] = useState(3);
  const [say, setSay] = useState("Choose a function. Before you run the call, say what main will hold afterwards.");
  const [won, setWon] = useState(new Set<string>());
  const f = CALLS[kind];
  const choose = (k: number) => { setKind(k); setSay("Before you run the call, say what main will hold afterwards."); };
  const run = () => {
    const r = afterCall(row, kind, n);
    setRow(r.row);
    setSay(kind === 0 ? `The function received a copy of the ${row[0]}. It made ${row[0] + 10} of its own copy, and then the copy disappeared. main has not changed.`
      : r.end === "refused" ? "This does not compile. The function promised with const not to change the elements, and a[i] = ... breaks the promise. Nothing runs."
      : r.end === "outside" ? "The function changed all three amounts, and then it went on to a[3], which does not exist. It cannot see that, because it only knows the address and the 4 that you gave it. The memory checker stops the program."
      : n === 0 ? "The length is 0, so the loop makes no round, and nothing changes."
      : `The function received the address of amounts[0], and it changed ${n === 1 ? "the first amount" : `the first ${n} amounts`} at that address. main sees the new values.`);
    const goal = without([kind === 0 && "one", kind === 1 && n === 2 && "two", r.end === "refused" && "const", r.end === "outside" && "lie"]);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="What does the function receive?">
      <div className="head"><span>What does the function receive?</span>{count(won, CALL_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a function">{CALLS.map((c, k) => <button key={c.name} type="button" aria-pressed={k === kind} onClick={() => choose(k)}>{c.name}</button>)}</div>
        <CodeView code={f.code} language="c" numbers={false} />
        <div className="arr-frames">
          <div><b>main</b><Places row={row.map(String)} /></div>
          <div><b>{kind ? "raise_all" : "raise"} receives</b>{kind ? <dl><dt className="mono">a</dt><dd>the address of amounts[0]</dd><dt className="mono">n</dt><dd>{n}</dd></dl> : <dl><dt className="mono">n</dt><dd>{row[0]}, a copy of amounts[0]</dd></dl>}</div>
        </div>
        {kind > 0 && <div className="row"><span>The length that you hand over</span><button type="button" className="btn" aria-label="One less" disabled={n <= 0} onClick={() => setN(n - 1)}>-</button><span className="mono" aria-live="polite">{n}</span><button type="button" className="btn" aria-label="One more" disabled={n >= 4} onClick={() => setN(n + 1)}>+</button></div>}
        <p className="lab-says" aria-live="polite">{say} {`The array in main holds ${row.join(", ")}.`}</p>
        <div className="row"><button type="button" className="btn main mono" disabled={row[0] > 900} onClick={run}>{f.call(n)}</button><button type="button" className="btn quiet" onClick={() => { setRow(first); choose(kind); }}>Start over</button></div>
        <Goals items={CALL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Searching: two ways through the same sorted numbers ---------- */
export const SORTED = [104, 117, 123, 138, 145, 152, 166, 171, 189, 194, 203, 218, 226, 240, 255, 261] as const;
/** The indexes that a linear search looks at, one after the other. */
export function linearLooks(a: readonly number[], wanted: number) {
  const at = a.indexOf(wanted);
  return Array.from({ length: at < 0 ? a.length : at + 1 }, (_, i) => i);
}
/** The same for binary search, with the part that is still possible before each look. */
export function binaryLooks(a: readonly number[], wanted: number) {
  const looks: { low: number; high: number; middle: number }[] = [];
  let low = 0, high = a.length - 1;
  while (low <= high) {
    const middle = low + Math.floor((high - low) / 2);
    looks.push({ low, high, middle });
    if (a[middle] === wanted) break;
    if (a[middle] < wanted) low = middle + 1; else high = middle - 1;
  }
  return looks;
}
const RACE_GOALS = [["single", "Find a number that binary search hits with its very first look."], ["linear", "Find a number where the simple linear search wins."], ["all", "Make the linear search look at all 16 places, and find the number."], ["missing", "Search for a number that is not there, until both are sure."]] as const;
export function SearchRace() {
  const [wanted, setWanted] = useState<number>(203);
  const [n, setN] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const line = linearLooks(SORTED, wanted), half = binaryLooks(SORTED, wanted);
  const there = SORTED.includes(wanted as (typeof SORTED)[number]);
  const longest = Math.max(line.length, half.length);
  const go = (to: number) => {
    const m = Math.min(to, longest);
    setN(m);
    const goal = without([there && half.length === 1 && "single", there && line.length < half.length && m >= half.length && "linear", there && line.length === SORTED.length && m >= line.length && "all", !there && m >= longest && "missing"]);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const a = Math.min(n, line.length), b = Math.min(n, half.length);
  const now = half[b - 1];
  // What is still possible after the last look.
  const next = !now ? { low: 0, high: SORTED.length - 1 } : SORTED[now.middle] === wanted ? { low: now.middle, high: now.middle } : SORTED[now.middle] < wanted ? { low: now.middle + 1, high: now.high } : { low: now.low, high: now.middle - 1 };
  const said = (looks: number, all: number) => (looks < all ? `${looks} ${looks === 1 ? "look" : "looks"}, still searching` : `${there ? "found" : "sure that it is not there"} after ${all} ${all === 1 ? "look" : "looks"}`);
  const seen = (opened: Set<number>) => SORTED.map((v, i) => (opened.has(i) ? String(v) : "?"));
  return (
    <section className="box turn lab wide" aria-label="Search race">
      <div className="head"><span>Search race</span>{count(won, RACE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Sixteen card numbers, sorted. A program cannot see them all at once. It must open one place after the other.</p>
        <div className="row"><label>Search for <select className="word" value={wanted} onChange={(e) => { setWanted(Number(e.target.value)); setN(0); }}>{SORTED.map((v) => <option key={v}>{v}</option>)}<option value={150}>150 (missing)</option><option value={300}>300 (missing)</option></select></label></div>
        <p className="arr-title"><b>Linear:</b> from the left, one by one. {n > 0 && <>Result: {said(a, line.length)}.</>}</p>
        <Places row={seen(new Set(line.slice(0, a)))} mark={a ? line[a - 1] : undefined} look={(i) => (i < a ? "seen" : "")} />
        <p className="arr-title"><b>Binary:</b> always the middle of what is left. {n > 0 && <>Result: {said(b, half.length)}.</>}</p>
        <Places row={seen(new Set(half.slice(0, b).map((h) => h.middle)))} mark={now?.middle} look={(i) => (i < next.low || i > next.high ? "gone" : "")} />
        <p className="lab-says" aria-live="polite">{!now ? "Both are ready. Who will be first?"
          : n > half.length ? `Binary search is finished. Linear search: ${said(a, line.length)}.`
          : SORTED[now.middle] === wanted ? `Binary search opens place ${now.middle} and finds ${wanted}.`
          : `Binary search opens place ${now.middle}: ${SORTED[now.middle]} is ${SORTED[now.middle] < wanted ? "too small, so everything to the left is out" : "too large, so everything to the right is out"}. ${next.low > next.high ? "Nothing is left, so the number is not there." : `${next.high - next.low + 1} ${next.high === next.low ? "place is" : "places are"} left.`}`}</p>
        <div className="row"><button type="button" className="btn main" disabled={n >= longest} onClick={() => go(n + 1)}>One look each</button><button type="button" className="btn" disabled={n >= longest} onClick={() => go(longest)}>To the end</button><button type="button" className="btn" disabled={!n} onClick={() => setN(0)}>Start again</button></div>
        <Goals items={RACE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Tables: rows and columns on the desk, one long row in memory ---------- */
export const TABLE = [[120, 40, 300, 0], [75, 60, 10, 90], [20, 5, 50, 80]] as const;
const ROWS = TABLE.length, COLS = TABLE[0].length;
/** Where amounts[row][col] would lie in memory, and whether C allows it. */
export function cellAt(row: number, col: number) {
  const place = row * COLS + col;
  const kind = row >= 0 && row < ROWS && col >= 0 && col < COLS ? "inside" : row < ROWS && place < ROWS * COLS ? "neighbour" : "outside";
  return { place, kind } as const;
}
const TABLE_GOALS = [["behind", "Choose the element that stands directly behind amounts[0][3] in memory."], ["eleven", "Choose the element that lies 11 places after the beginning."], ["edge", "Choose a column that does not exist, although the place still belongs to the table."], ["out", "Leave the table completely."]] as const;
export function TableLab() {
  const [at, setAt] = useState({ row: 0, col: 1 });
  const [won, setWon] = useState(new Set<string>());
  const { place, kind } = cellAt(at.row, at.col);
  const go = (row: number, col: number) => {
    const c = cellAt(row, col);
    setAt({ row, col });
    const goal = without([row === 1 && col === 0 && "behind", c.kind === "inside" && c.place === 11 && "eleven", c.kind === "neighbour" && "edge", c.kind === "outside" && "out"]);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const flat = TABLE.flat();
  return (
    <section className="box turn lab" aria-label="One table, two pictures">
      <div className="head"><span>One table, two pictures</span>{count(won, TABLE_GOALS)}</div>
      <div className="pad">
        <div className="line"><span>amounts[</span><select aria-label="Row" value={at.row} onChange={(e) => go(Number(e.target.value), at.col)}>{[0, 1, 2, 3].map((i) => <option key={i}>{i}</option>)}</select><span>][</span><select aria-label="Column" value={at.col} onChange={(e) => go(at.row, Number(e.target.value))}>{[0, 1, 2, 3, 4].map((i) => <option key={i}>{i}</option>)}</select><span>]</span></div>
        <p className="arr-title"><b>How you think of it:</b> rows and columns</p>
        <div className="arr-table">{TABLE.map((r, i) => <div key={i} role="group" aria-label={`Row ${i}`}><small aria-hidden>{i}</small>{r.map((v, k) => <button key={k} type="button" className={`r${i}`} aria-pressed={at.row === i && at.col === k} aria-label={`Row ${i}, column ${k}, holds ${v}`} onClick={() => go(i, k)}>{v}</button>)}</div>)}<div aria-hidden><small />{TABLE[0].map((_, k) => <small key={k}>{k}</small>)}</div></div>
        <p className="arr-title"><b>How it lies in memory:</b> one row after the other</p>
        <div className="arr-row flat" aria-hidden>{flat.map((v, i) => <span key={i} className={`arr-place r${Math.floor(i / COLS)}${i === place ? (kind === "inside" ? " now" : " trouble") : ""}`}><Flap text={String(v)} /><small>{i}</small></span>)}</div>
        <p className="lab-says" aria-live="polite">{kind === "inside" ? `amounts[${at.row}][${at.col}] holds ${flat[place]}. Its place is ${at.row} * 4 + ${at.col}, so ${place} places after the beginning.`
          : kind === "neighbour" ? `Row ${at.row} has no column ${at.col}. The calculation ${at.row} * 4 + ${at.col} is ${place}, and there lies amounts[${at.row + 1}][0]. Still, C does not allow this step over the end of a row. It is undefined behaviour.`
          : `The calculation ${at.row} * 4 + ${at.col} is ${place}, but the last place of the table is 11. This memory does not belong to the table.`}</p>
        <Goals items={TABLE_GOALS} won={won} />
      </div>
    </section>
  );
}
