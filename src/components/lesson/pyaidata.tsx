"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for "Working with data" of Python AI & Real Work. The calculations are exported, so they can be tested against real Python. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};
const cell = { padding: "0.3rem 0.6rem", border: "1px solid var(--line)", textAlign: "right" as const };

/* ---------- Lesson 1: the grid ---------- */
export const GRID: number[][] = [[94, 86, 92, 103], [132, 107, 138, 143], [51, 49, 51, 51]];
export const STATIONS = ["Harbour", "Station Square", "Hill Park"] as const;
export type Op = "sum" | "mean" | "min" | "max";
export type Axis = "all" | 0 | 1;
const OPS: Record<Op, (v: number[]) => number> = {
  sum: (v) => v.reduce((a, b) => a + b, 0),
  mean: (v) => v.reduce((a, b) => a + b, 0) / v.length,
  min: (v) => Math.min(...v),
  max: (v) => Math.max(...v),
};
/** What `grid.sum(axis=...)` and its friends give. axis 0 goes down the rows (one number per column), axis 1 across (one per row). */
export function reduce(grid: number[][], op: Op, axis: Axis): number[] {
  if (axis === "all") return [OPS[op](grid.flat())];
  if (axis === 1) return grid.map((row) => OPS[op](row));
  return grid[0].map((_, c) => OPS[op](grid.map((row) => row[c])));
}
/** What `(grid > limit).sum()` gives. */
export const countAbove = (grid: number[][], limit: number) => grid.flat().filter((v) => v > limit).length;
const ARRAY_GOALS = [["down", "Choose sum and axis 0. Read the total of each day."], ["across", "Choose max and axis 1. Read the busiest day of each station."], ["mean", "Choose mean and look at one number for the whole grid."], ["count", "Move the limit to 100 and find how many numbers are above it."]] as const;
export function ArrayLabAi() {
  const [op, setOp] = useState<Op>("sum");
  const [axis, setAxis] = useState<Axis>(0);
  const [limit, setLimit] = useState(100);
  const [won, setWon] = useState(new Set<string>());
  const result = reduce(GRID, op, axis);
  const above = countAbove(GRID, limit);
  const show = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
  const labels = axis === 0 ? ["day 1", "day 2", "day 3", "day 4"] : axis === 1 ? [...STATIONS] : ["all"];
  const pick = (o: Op, a: Axis) => { setOp(o); setAxis(a); add(setWon, [o === "sum" && a === 0 && "down", o === "max" && a === 1 && "across", o === "mean" && a === "all" && "mean"]); };
  return (
    <section className="box turn lab" aria-label="Array lab">
      <div className="head"><span>Grid of trips</span>{count(won, ARRAY_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Rows are stations, columns are days. Choose how the numbers are put together. Numbers above the limit are marked.</p>
        <div style={{ overflowX: "auto" }} tabIndex={0} role="region" aria-label="The grid">
          <table style={{ borderCollapse: "collapse" }}>
            <thead><tr><th style={cell} scope="col"></th>{GRID[0].map((_, c) => <th key={c} style={cell} scope="col">day {c + 1}</th>)}</tr></thead>
            <tbody>{GRID.map((row, r) => (
              <tr key={r}><th style={{ ...cell, textAlign: "left" }} scope="row">{STATIONS[r]}</th>{row.map((v, c) => (
                <td key={c} style={{ ...cell, background: v > limit ? "var(--good-wash)" : "transparent", fontWeight: v > limit ? 700 : 400, color: "var(--ink)" }}>{v}{v > limit ? " (True)" : ""}</td>
              ))}</tr>
            ))}</tbody>
          </table>
        </div>
        <div className="row" style={{ marginTop: "0.8rem" }}>
          {(["sum", "mean", "min", "max"] as Op[]).map((o) => <button key={o} type="button" className="btn" aria-pressed={op === o} onClick={() => pick(o, axis)}>{o}</button>)}
        </div>
        <div className="row" style={{ marginTop: "0.5rem" }}>
          {([["all", "no axis"], [0, "axis=0 (down)"], [1, "axis=1 (across)"]] as [Axis, string][]).map(([a, t]) => <button key={String(a)} type="button" className="btn" aria-pressed={axis === a} onClick={() => pick(op, a)}>{t}</button>)}
        </div>
        <p className="lab-says" aria-live="polite">grid.{op}({axis === "all" ? "" : `axis=${axis}`}) gives {result.map(show).join(", ")}{axis === "all" ? "" : ` (${labels.join(", ")})`}</p>
        <label>Limit <input type="range" min={40} max={200} value={limit} aria-valuetext={`limit ${limit}, ${above} above`} onChange={(e) => { const v = Number(e.target.value); setLimit(v); add(setWon, [v === 100 && "count"]); }} style={{ width: "min(60vw, 18rem)" }} /> <strong>{limit}</strong></label>
        <p className="lab-says" aria-live="polite">(grid &gt; {limit}).sum() gives {above}</p>
        <Goals items={ARRAY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 2: the table ---------- */
export type Row = { date: string; station: string; weather: string; temperature: number; trips: number };
export const ROWS: Row[] = ([
  ["2025-01-05", "Harbour", "sunny", 7, 183], ["2025-01-05", "Station Square", "sunny", 7, 196], ["2025-01-05", "Hill Park", "sunny", 7, 129],
  ["2025-01-06", "Harbour", "cloudy", 6, 145], ["2025-01-06", "Station Square", "cloudy", 6, 192], ["2025-01-06", "Hill Park", "cloudy", 6, 93],
  ["2025-01-07", "Harbour", "cloudy", 8, 151], ["2025-01-07", "Station Square", "cloudy", 8, 196], ["2025-01-07", "Hill Park", "cloudy", 8, 111],
  ["2025-01-08", "Harbour", "rain", 6, 99], ["2025-01-08", "Station Square", "rain", 6, 134], ["2025-01-08", "Hill Park", "rain", 6, 48],
] as const).map(([date, station, weather, temperature, trips]) => ({ date, station, weather, temperature, trips }));
/** Rows that fit: "any" keeps everything. Like df[(df["weather"] == w) & (df["station"] == s)]. */
export const select = (rows: Row[], weather: string, station: string) => rows.filter((r) => (weather === "any" || r.weather === weather) && (station === "any" || r.station === station));
export type Order = "none" | "up" | "down";
/** Like sort_values("trips"): the index (here: the position in ROWS) goes with the row. Ties keep their order. */
export const sortRows = (rows: Row[], order: Order) => (order === "none" ? rows : [...rows].sort((a, b) => (order === "up" ? a.trips - b.trips : b.trips - a.trips)));
/** Like groupby(key)["trips"].mean(): sorted keys, mean and count. */
export function groupMean(rows: Row[], key: "station" | "weather") {
  const keys = [...new Set(rows.map((r) => r[key]))].sort();
  return keys.map((k) => { const part = rows.filter((r) => r[key] === k); return { key: k, mean: part.reduce((a, r) => a + r.trips, 0) / part.length, count: part.length }; });
}
const TABLE_GOALS = [["rain", "Keep only the rain rows. How many are left?"], ["hill", "Keep only Hill Park and read its mean trips."], ["sort", "Sort the trips from large to small and find the top row."], ["group", "Group by weather and compare the three means."]] as const;
export function TableLabAi() {
  const [weather, setWeather] = useState("any");
  const [station, setStation] = useState("any");
  const [order, setOrder] = useState<Order>("none");
  const [by, setBy] = useState<"none" | "station" | "weather">("none");
  const [won, setWon] = useState(new Set<string>());
  const shown = sortRows(select(ROWS, weather, station), order);
  const groups = by === "none" ? [] : groupMean(shown, by);
  const next = (w: string, s: string, o: Order, b: string) => add(setWon, [w === "rain" && s === "any" && "rain", w === "any" && s === "Hill Park" && "hill", o === "down" && "sort", b === "weather" && w === "any" && s === "any" && "group"]);
  const opt = (v: string, t: string, cur: string, set: (x: string) => void) => <button key={v} type="button" className="btn" aria-pressed={cur === v} onClick={() => set(v)}>{t}</button>;
  return (
    <section className="box turn lab" aria-label="Table lab">
      <div className="head"><span>Twelve rows of trips</span>{count(won, TABLE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a condition, an order and a group. The table shows what pandas would give.</p>
        <p><strong>weather ==</strong></p>
        <div className="row">{["any", "sunny", "cloudy", "rain"].map((w) => opt(w, w, weather, (x) => { setWeather(x); next(x, station, order, by); }))}</div>
        <p><strong>station ==</strong></p>
        <div className="row">{["any", ...STATIONS].map((s) => opt(s, s, station, (x) => { setStation(x); next(weather, x, order, by); }))}</div>
        <p><strong>sort_values(&quot;trips&quot;)</strong></p>
        <div className="row">{([["none", "no sort"], ["up", "small first"], ["down", "large first"]] as [Order, string][]).map(([o, t]) => opt(o, t, order, (x) => { setOrder(x as Order); next(weather, station, x as Order, by); }))}</div>
        <p><strong>groupby, then the mean of trips</strong></p>
        <div className="row">{([["none", "no group"], ["station", "station"], ["weather", "weather"]] as const).map(([b, t]) => opt(b, t, by, (x) => { setBy(x as typeof by); next(weather, station, order, x); }))}</div>
        <div style={{ overflowX: "auto", marginTop: "0.8rem" }} tabIndex={0} role="region" aria-label="The rows that are left">
          <table style={{ borderCollapse: "collapse" }}>
            <thead><tr>{["index", "date", "station", "weather", "temperature", "trips"].map((h) => <th key={h} style={cell} scope="col">{h}</th>)}</tr></thead>
            <tbody>{shown.map((r) => (
              <tr key={ROWS.indexOf(r)}><td style={cell}>{ROWS.indexOf(r)}</td><td style={cell}>{r.date}</td><td style={cell}>{r.station}</td><td style={cell}>{r.weather}</td><td style={cell}>{r.temperature}</td><td style={cell}>{r.trips}</td></tr>
            ))}</tbody>
          </table>
        </div>
        <p className="lab-says" aria-live="polite">{shown.length} of {ROWS.length} rows.{shown.length > 0 && ` Mean of trips: ${(shown.reduce((a, r) => a + r.trips, 0) / shown.length).toFixed(2)}.`}{groups.length > 0 && ` By ${by}: ${groups.map((g) => `${g.key} ${g.mean.toFixed(2)} (${g.count} rows)`).join(", ")}.`}{shown.length === 0 && " No row fits."}</p>
        <Goals items={TABLE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 3: reading a file ---------- */
export const FILES = {
  semi: "station;trips\nHarbour;94\nHill Park;49\nStation Square;132",
  metric: "station;temperature\nHarbour;6,5\nHill Park;3,5\nStation Square;6,5",
  bare: "2025-01-05,Harbour,183\n2025-01-05,Hill Park,129\n2025-01-06,Harbour,145",
} as const;
export type FileId = keyof typeof FILES;
export interface ReadSettings { sep: "," | ";"; header: "first" | "none"; decimal: "." | "," }
export interface Frame { columns: string[]; rows: string[][]; kinds: string[]; error: string | null }
/** What pd.read_csv(file, sep=..., header=0 or None, decimal=...) makes of these simple files: column names, rows and the type of each column. A line with another number of values than the first line is an error. */
export function readCsv(text: string, s: ReadSettings): Frame {
  const lines = text.split("\n").filter((l) => l !== "").map((l) => l.split(s.sep));
  const width = lines[0].length;
  const columns = s.header === "first" ? lines[0] : Array.from({ length: width }, (_, i) => String(i));
  let rows = s.header === "first" ? lines.slice(1) : lines;
  // Data lines with one value more than the header: pandas takes the first value of each line as the row names (the index).
  const indexed = s.header === "first" && rows.length > 0 && rows.every((r) => r.length === width + 1);
  if (indexed) rows = rows.map((r) => r.slice(1));
  const odd = indexed ? -1 : lines.findIndex((l) => l.length !== width);
  if (odd >= 0) return { columns, rows: [], kinds: [], error: `ParserError: expected ${width} field${width === 1 ? "" : "s"} in line ${odd + 1}, saw ${lines[odd].length}` };
  const kinds = columns.map((_, c) => {
    const cells = rows.map((r) => r[c] ?? "");
    const num = (v: string) => (s.decimal === "," ? v.replace(",", ".") : v);
    if (cells.every((v) => /^-?\d+$/.test(v))) return "int64";
    if (cells.every((v) => /^-?\d+\.\d+$/.test(num(v)) && (s.decimal === "," ? !v.includes(".") : true))) return "float64";
    return "object";
  });
  return { columns, rows, kinds, error: null };
}
const CSV_GOALS = [["one", "Read the file with semicolons with the wrong separator and see one column."], ["float", "Read the temperatures right, so that the column is float64."], ["bare", "Read the file without a header so that all three rows are data."], ["lost", "Read the same file with a header and see a row lost."]] as const;
const FILE_NAMES: Record<FileId, string> = { semi: "file with semicolons", metric: "file with decimal commas", bare: "file without header" };
export function CsvLabAi() {
  const [file, setFile] = useState<FileId>("semi");
  const [set, setSet] = useState<ReadSettings>({ sep: ",", header: "first", decimal: "." });
  const [won, setWon] = useState(new Set<string>());
  const frame = readCsv(FILES[file], set);
  const check = (f: FileId, s: ReadSettings) => {
    const fr = readCsv(FILES[f], s);
    add(setWon, [f === "semi" && !fr.error && fr.columns.length === 1 && "one", f === "metric" && !fr.error && fr.kinds[1] === "float64" && "float", f === "bare" && s.header === "none" && fr.rows.length === 3 && fr.columns.length === 3 && "bare", f === "bare" && s.header === "first" && fr.rows.length === 2 && "lost"]);
  };
  const change = (f: FileId, s: ReadSettings) => { const fixed = s.sep === "," && s.decimal === "," ? { ...s, decimal: "." as const } : s; setFile(f); setSet(fixed); check(f, fixed); };
  const call = `pd.read_csv("${file}.csv"${set.sep === ";" ? `, sep=";"` : ""}${set.header === "none" ? ", header=None" : ""}${set.decimal === "," ? `, decimal=","` : ""})`;
  return (
    <section className="box turn lab" aria-label="Read lab">
      <div className="head"><span>Read a file</span>{count(won, CSV_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a file and the settings of `read_csv`. Look at the shape and the types: they tell you if the guess is right.</p>
        <div className="row">{(Object.keys(FILES) as FileId[]).map((f) => <button key={f} type="button" className="btn" aria-pressed={file === f} onClick={() => change(f, set)}>{FILE_NAMES[f]}</button>)}</div>
        <pre role="region" tabIndex={0} aria-label="Text of the file" style={{ margin: "0.8rem 0", padding: "0.6rem", border: "1px solid var(--line)", overflowX: "auto", color: "var(--ink)" }}>{FILES[file]}</pre>
        <div className="row">
          <button type="button" className="btn" aria-pressed={set.sep === ";"} onClick={() => change(file, { ...set, sep: set.sep === ";" ? "," : ";" })}>sep=&quot;;&quot;</button>
          <button type="button" className="btn" aria-pressed={set.header === "none"} onClick={() => change(file, { ...set, header: set.header === "none" ? "first" : "none" })}>header=None</button>
          <button type="button" className="btn" aria-pressed={set.decimal === ","} onClick={() => change(file, { ...set, decimal: set.decimal === "," ? "." : "," })}>decimal=&quot;,&quot;</button>
        </div>
        {set.sep === "," && set.decimal === "," && <p className="muted">A comma cannot cut the lines and be the decimal point at once.</p>}
        <p className="lab-says" aria-live="polite"><code>{call}</code><br />{frame.error ?? `shape: ${frame.rows.length} rows, ${frame.columns.length} column${frame.columns.length === 1 ? "" : "s"}.`}</p>
        {!frame.error && (
          <div style={{ overflowX: "auto" }} tabIndex={0} role="region" aria-label="The table that pandas makes">
            <table style={{ borderCollapse: "collapse" }}>
              <thead><tr>{frame.columns.map((c, i) => <th key={i} style={cell} scope="col">{c}<br /><small>{frame.kinds[i]}</small></th>)}</tr></thead>
              <tbody>{frame.rows.map((r, i) => <tr key={i}>{frame.columns.map((_, c) => <td key={c} style={cell}>{r[c]}</td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
        <Goals items={CSV_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 4: the histogram ---------- */
export const TRIPS_BY_STATION: Record<string, number[]> = {
  Harbour: [94,86,92,103,183,145,151,99,177,191,109,176,118,147,164,124,115,117,108,107,173,119,207,151,153,119,147,205,183,146,199,199,171,138,141,225,186,211,195,147,193,160,214,217,198,154,204,226,173,149,226,166,160,235,161,256,213,212,183,224],
  "Station Square": [132,107,138,143,196,192,196,134,199,208,136,204,135,176,195,167,151,161,153,130,215,146,230,179,214,153,170,228,208,173,222,230,206,160,167,223,210,232,211,172,226,182,224,214,235,188,260,246,204,187,232,190,204,248,191,261,240,239,183,242],
  "Hill Park": [51,49,51,51,129,93,111,48,126,158,44,127,60,109,130,76,81,76,97,61,136,72,165,108,130,83,104,165,126,97,152,167,137,91,96,180,138,170,141,101,138,119,176,125,160,117,181,186,123,115,170,117,130,197,135,195,165,174,126,188],
};
export const ALL_TRIPS = Object.values(TRIPS_BY_STATION).flat();
/** What np.histogram(values, bins=n) gives: equal bins from min to max, each includes its left edge, the last also its right edge. */
export function histogram(values: number[], bins: number) {
  const low = Math.min(...values), high = Math.max(...values);
  const edges = Array.from({ length: bins + 1 }, (_, i) => low + ((high - low) * i) / bins);
  const counts = new Array<number>(bins).fill(0);
  for (const v of values) counts[Math.min(bins - 1, Math.floor(((v - low) / (high - low)) * bins))]++;
  return { counts, edges };
}
const HIST_GOALS = [["six", "Use 6 bins for all stations. The first bin holds 11 rows."], ["few", "Use 3 bins and see only a lump."], ["many", "Use 12 bins and see the bars jump."], ["hill", "Look at Hill Park alone, and then at Station Square alone."]] as const;
export function HistLabAi() {
  const [bins, setBins] = useState(6);
  const [which, setWhich] = useState("all");
  const [won, setWon] = useState(new Set<string>());
  const [seen, setSeen] = useState(new Set<string>());
  const values = which === "all" ? ALL_TRIPS : TRIPS_BY_STATION[which];
  const { counts, edges } = histogram(values, bins);
  const go = (b: number, w: string) => {
    setBins(b); setWhich(w);
    const s = new Set(seen); s.add(w); setSeen(s);
    add(setWon, [w === "all" && b === 6 && "six", b === 3 && "few", b === 12 && "many", s.has("Hill Park") && s.has("Station Square") && "hill"]);
  };
  const widest = Math.max(...counts);
  const text = counts.map((c, i) => `${edges[i].toFixed(1).padStart(6)} ${"#".repeat(Math.round((c / widest) * 40))} ${c}`).join("\n");
  return (
    <section className="box turn lab" aria-label="Histogram lab">
      <div className="head"><span>Trips in bins</span>{count(won, HIST_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Cut the trips into equal bins and count the rows in each. This is the picture of a histogram, written as numbers and `#` signs.</p>
        <label>Bins <input type="range" min={1} max={15} value={bins} aria-valuetext={`${bins} bins`} onChange={(e) => go(Number(e.target.value), which)} style={{ width: "min(60vw, 18rem)" }} /> <strong>{bins}</strong></label>
        <div className="row" style={{ margin: "0.6rem 0" }}>{["all", ...Object.keys(TRIPS_BY_STATION)].map((w) => <button key={w} type="button" className="btn" aria-pressed={which === w} onClick={() => go(bins, w)}>{w === "all" ? "all stations" : w}</button>)}</div>
        <pre role="region" tabIndex={0} aria-label="Counts for each bin" style={{ margin: "0.6rem 0", padding: "0.6rem", border: "1px solid var(--line)", overflowX: "auto", color: "var(--ink)" }}>{text}</pre>
        <p className="lab-says" aria-live="polite">{values.length} rows in {bins} bins: {counts.join(", ")}. Each bar is scaled so that the biggest bin has 40 signs.</p>
        <Goals items={HIST_GOALS} won={won} />
      </div>
    </section>
  );
}
