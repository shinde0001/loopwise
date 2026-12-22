"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Lists". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false | undefined)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);
/** Writes a list like Python prints it. */
export const pyList = (items: readonly (number | string)[]) => `[${items.map((x) => (typeof x === "string" ? `'${x}'` : x)).join(", ")}]`;

/* ---------- Lists: which item stands at this position? ---------- */
/** The place counted from the front for list[at], or null if Python stops with an IndexError. */
export function placeOf(length: number, at: number) {
  const i = at < 0 ? length + at : at;
  return i >= 0 && i < length ? i : null;
}
const RACK = [12, 7, 31, 4, 18];
const RACK_GOALS = [["first", "Read the first bike."], ["last", "Read the last bike in two ways: with a number from 0 up, and with a negative number."], ["error", "Ask for a position that does not exist."], ["short", "Shorten the list until a position that worked before gives an error."], ["none", "Find a list in which no position works at all."]] as const;
export function PositionLabPy() {
  const [size, setSize] = useState(5);
  const [at, setAt] = useState(2);
  const [seen, setSeen] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const place = placeOf(size, at);
  const go = (n: number, p: number, shorter = false) => {
    const now = placeOf(n, p), before = placeOf(size, at);
    const ends = now !== null && now === n - 1 ? new Set(seen).add(`${n}${p < 0 ? "-" : "+"}`) : seen;
    setSize(n); setAt(p); setSeen(ends);
    setWon((w) => plus(w, [now === 0 && "first", ends.has(`${n}+`) && ends.has(`${n}-`) && "last", now === null && n > 0 && "error", shorter && before !== null && now === null && "short", n === 0 && "none"]));
  };
  return (
    <section className="box turn lab" aria-label="Position lab">
      <div className="head"><span>Position lab</span>{count(won, RACK_GOALS)}</div>
      <div className="pad">
        <p className="mono pl-line">bikes = {pyList(RACK.slice(0, size))}</p>
        <ol className="pl-row" aria-label="The list with its positions">{RACK.slice(0, size).map((b, i) => <li key={b} className={i === place ? "now" : ""}><small>{i}</small><Flap text={String(b)} /><small>{i - size}</small></li>)}{!size && <li><i>an empty list</i></li>}</ol>
        <div className="row"><button type="button" className="btn" disabled={at <= -7} onClick={() => go(size, at - 1)}>Position down</button><span className="mono">bikes[{at}]</span><button type="button" className="btn" disabled={at >= 7} onClick={() => go(size, at + 1)}>Position up</button></div>
        <div className="row"><button type="button" className="btn" disabled={!size} onClick={() => go(size - 1, at, true)}>Take the last bike away</button><button type="button" className="btn" disabled={size === RACK.length} onClick={() => go(size + 1, at)}>Put a bike back</button></div>
        <p className="lab-says" aria-live="polite">{place === null ? `IndexError: list index out of range. ${size ? `The list has ${size} ${size === 1 ? "item" : "items"}, so the positions are 0 to ${size - 1}, or -1 to ${-size}.` : "An empty list has no positions."}`
          : `bikes[${at}] is ${RACK[place]}. ${at < 0 ? `Counted from the end, it is number ${-at}.` : `${at === 0 ? "No item stands" : at === 1 ? "One item stands" : `${at} items stand`} before it.`}`}</p>
        <Goals items={RACK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Changing a list: one line, one change ---------- */
export const CHANGES = ["bikes.append(5)", "bikes.insert(0, 5)", "bikes[1] = 5", "bikes.pop()", "bikes.pop(0)", "bikes.remove(7)", "del bikes[1]"] as const;
export interface Changed { list: number[]; back: string; error: string }
/** Carries out one line. `back` is what the line hands back, or "" if it hands back nothing at all. */
export function changeList(list: readonly number[], line: number): Changed {
  const l = [...list], done = (back = ""): Changed => ({ list: l, back, error: "" }), stop = (error: string): Changed => ({ list: [...list], back: "", error });
  if (line === 0) { l.push(5); return done("None"); }
  if (line === 1) { l.unshift(5); return done("None"); }
  if (line === 2) { if (l.length < 2) return stop("IndexError: list assignment index out of range"); l[1] = 5; return done(); }
  if (line === 3 || line === 4) { if (!l.length) return stop("IndexError: pop from empty list"); return done(String(line === 3 ? l.pop() : l.shift())); }
  if (line === 5) { const i = l.indexOf(7); if (i < 0) return stop("ValueError: list.remove(x): x not in list"); l.splice(i, 1); return done("None"); }
  if (l.length < 2) return stop("IndexError: list assignment index out of range");
  l.splice(1, 1); return done();
}
const CHANGE_START = [12, 7, 31, 7];
const CHANGE_GOALS = [["front", "Get exactly [5, 12, 7, 31]."], ["seven", "Get exactly [12, 31, 5]."], ["value", "Make Python complain that the value is not in the list."], ["empty", "Empty the list, and then try to take one more bike out."]] as const;
export function WorkshopLabPy() {
  const [list, setList] = useState(CHANGE_START);
  const [say, setSay] = useState("Four bikes are in the workshop. Bike 7 was written down twice. Guess what a line will do before you choose it.");
  const [won, setWon] = useState(new Set<string>());
  const run = (i: number) => {
    const r = changeList(list, i), n = r.list.length;
    setList(r.list);
    setSay(r.error ? `${r.error}. The list has not changed. A real program would stop here.`
      : `${i === 0 ? "5 went to the end." : i === 1 ? "5 went to the front, and every other item moved one position up." : i === 2 ? "Position 1 now holds 5. The length is the same." : i === 3 ? "The last item was taken out." : i === 4 ? "The first item was taken out, and all the others moved one position down." : i === 5 ? "The first 7 from the left was removed." : "Position 1 was deleted, and the items behind it moved down."} ${r.back === "None" ? "The method hands back None." : r.back ? `The method hands back ${r.back}.` : ""} ${n} ${n === 1 ? "item" : "items"} now.`);
    const text = r.list.join();
    setWon((w) => plus(w, [text === "5,12,7,31" && "front", text === "12,31,5" && "seven", r.error.startsWith("ValueError") && "value", r.error.includes("pop") && "empty"]));
  };
  return (
    <section className="box turn lab" aria-label="Workshop list">
      <div className="head"><span>Workshop list</span>{count(won, CHANGE_GOALS)}</div>
      <div className="pad">
        <ol className="pl-row" aria-label="The list bikes">{list.map((b, i) => <li key={i}><small>{i}</small><Flap text={String(b)} /></li>)}{!list.length && <li><i>an empty list</i></li>}</ol>
        <div className="moves" role="group" aria-label="Lines of the program">{CHANGES.map((l, i) => <button key={l} type="button" className="btn mono" disabled={list.length > 7 && i < 2} onClick={() => run(i)}>{l}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn quiet" onClick={() => { setList(CHANGE_START); setSay("Back to the four bikes of the morning."); }}>Start again</button>
        <Goals items={CHANGE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Loops: what goes wrong when the list shrinks during the walk ---------- */
export const WALKS = [[42, 3, 18, 2], [42, 3, 2, 18], [1, 2, 3, 4]] as const;
export interface Look { at: number; saw: number; removed: boolean; after: number[] }
/** The rounds of: for t in trips: if t < 5: trips.remove(t) */
export function walkAndRemove(start: readonly number[]) {
  const list = [...start], looks: Look[] = [];
  for (let at = 0; at < list.length; at++) {
    const saw = list[at], removed = saw < 5;
    if (removed) list.splice(list.indexOf(saw), 1);
    looks.push({ at, saw, removed, after: [...list] });
  }
  return { looks, end: list };
}
const WALK_GOALS = [["luck", "Find a list that comes out right, by luck."], ["skip", "Find a list in which one short trip survives."], ["half", "Find a list where half of the short trips survive."]] as const;
export function SkipLabPy() {
  const [k, setK] = useState(0);
  const [n, setN] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const { looks, end } = walkAndRemove(WALKS[k]);
  const last = looks[n - 1] as Look | undefined, over = n === looks.length;
  const list = last ? last.after : [...WALKS[k]];
  const left = end.filter((t) => t < 5);
  const next = () => {
    setN(n + 1);
    if (n + 1 === looks.length) setWon((w) => plus(w, [left.length === 0 && "luck", left.length === 1 && "skip", left.length === 2 && "half"]));
  };
  return (
    <section className="box turn lab" aria-label="The shrinking list">
      <div className="head"><span>The shrinking list</span>{count(won, WALK_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a list">{WALKS.map((w, i) => <button key={i} type="button" aria-pressed={i === k} onClick={() => { setK(i); setN(0); }}>{pyList(w)}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{"  for minutes in trips:\n      if minutes < 5:\n          trips.remove(minutes)"}</code></pre>
        <ol className="pl-row" aria-label="The list trips now">{list.map((t, i) => <li key={t} className={!over && i === n ? "now" : over && t < 5 ? "bad" : ""}><small>{i}</small><Flap text={String(t)} /></li>)}{!list.length && <li><i>an empty list</i></li>}</ol>
        <p className="lab-says" aria-live="polite">{!last ? "The loop will look at position 0 first. It is marked."
          : `The loop looked at position ${last.at} and saw ${last.saw}. ${last.removed ? `It was removed, and the items behind it moved one position down.` : "It stays."} ${over ? (left.length ? `There is no position ${n} any more, so the loop ends. ${left.join(" and ")} ${left.length === 1 ? "was" : "were"} never looked at.` : "The loop ends, and every short trip is gone. Was that skill or luck?") : `Next comes position ${n}.`}`}</p>
        <div className="row"><button type="button" className="btn main" disabled={over} onClick={next}>One round</button><button type="button" className="btn" disabled={!n} onClick={() => setN(0)}>Start again</button></div>
        <Goals items={WALK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Two names: one list or two? ---------- */
export interface Shared { lists: number[][]; trips: number; backup: number }
export const SHARE_START: Shared = { lists: [[42, 7]], trips: 0, backup: -1 };
export const SHARE_LINES = ["backup = trips", "backup = trips.copy()", "trips.append(9)", "trips = [42, 7]"] as const;
/** Every list has a number of its own. A name holds the number of the list it refers to, -1 means: no value yet. */
export function shareStep(s: Shared, line: number): Shared {
  if (line === 0) return { ...s, backup: s.trips };
  if (line === 1) return { ...s, lists: [...s.lists, [...s.lists[s.trips]]], backup: s.lists.length };
  if (line === 2) return { ...s, lists: s.lists.map((l, i) => (i === s.trips ? [...l, 9] : l)) };
  return { ...s, lists: [...s.lists, [42, 7]], trips: s.lists.length };
}
export const isSame = (s: Shared) => s.trips === s.backup;
export const isEqual = (s: Shared) => s.backup >= 0 && s.lists[s.trips].join() === s.lists[s.backup].join();
const SHARE_GOALS = [["both", "Change the list once, and see the change under both names."], ["safe", "Change trips while backup keeps the old items."], ["twins", "Make == say True and is say False."], ["away", "Let two names share a list, and then give trips a list of its own."]] as const;
export function ShareLabPy() {
  const [s, setS] = useState(SHARE_START);
  const [say, setSay] = useState("One list, one name. Give it a second name, or make a copy.");
  const [won, setWon] = useState(new Set<string>());
  const run = (i: number) => {
    const n = shareStep(s, i), shared = isSame(s);
    setS(n);
    setSay(i === 0 ? "No new list was made. The name backup is now tied to the same list." : i === 1 ? "A new list was made, with the same items. The name backup is tied to it."
      : i === 2 ? (shared ? "The list has grown. Both names refer to it, so both show the 9." : s.backup < 0 ? "The list has grown." : "Only the list with the name trips has grown. The other list has not changed.")
      : `The brackets made a new list, and the name trips moved to it. ${shared ? "backup still refers to the old one." : ""}`);
    setWon((w) => plus(w, [i === 2 && shared && "both", i === 2 && !shared && s.backup >= 0 && "safe", !isSame(n) && isEqual(n) && "twins", i === 3 && shared && "away"]));
  };
  const alive = s.lists.map((l, i) => ({ l, i })).filter(({ i }) => i === s.trips || i === s.backup);
  const full = s.lists[s.trips].length > 6 || s.lists.length > 12;
  return (
    <section className="box turn lab" aria-label="One list or two">
      <div className="head"><span>One list or two?</span>{count(won, SHARE_GOALS)}</div>
      <div className="pad">
        <div className="pl-lists">{alive.map(({ l, i }) => <div key={i}><span className="pl-tags">{i === s.trips && <b>trips</b>}{i === s.backup && <b>backup</b>}</span><ol className="pl-row" aria-label={`List with the name ${[i === s.trips && "trips", i === s.backup && "backup"].filter(Boolean).join(" and ")}`}>{l.map((x, k) => <li key={k}><Flap text={String(x)} /></li>)}</ol></div>)}</div>
        {s.backup >= 0 && <p className="mono pl-line">trips == backup is {isEqual(s) ? "True" : "False"}<br />trips is backup is {isSame(s) ? "True" : "False"}</p>}
        <div className="moves" role="group" aria-label="Lines of the program">{SHARE_LINES.map((l, i) => <button key={l} type="button" className="btn mono" disabled={full} onClick={() => run(i)}>{l}</button>)}</div>
        <p className="lab-says" aria-live="polite">{full ? "That is enough for one list. Start again." : say}</p>
        <button type="button" className="btn quiet" onClick={() => { setS(SHARE_START); setSay("One list, one name again."); }}>Start again</button>
        <Goals items={SHARE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Slices: where are the cuts? ---------- */
/** The positions that [start:stop:step] takes from something with n items. null means: left empty. */
export function sliceAt(n: number, start: number | null, stop: number | null, step: number) {
  const low = step > 0 ? 0 : -1, high = step > 0 ? n : n - 1;
  const fit = (x: number) => Math.min(high, Math.max(low, x < 0 ? x + n : x));
  const from = start === null ? (step > 0 ? 0 : n - 1) : fit(start), to = stop === null ? (step > 0 ? n : -1) : fit(stop);
  const out: number[] = [];
  for (let i = from; step > 0 ? i < to : i > to; i += step) out.push(i);
  return out;
}
export const WEEK = [42, 7, 65, 18, 5, 33, 12];
const CODE = "BIKE-07";
const SLICE_GOALS = [["first3", "Take the first three."], ["last2", "Take the last two, with a negative number."], ["middle", "Take exactly the positions 2, 3 and 4."], ["none", "Take nothing at all, without an error."], ["back", "Take everything, from the end to the front."]] as const;
export function SliceLabPy() {
  const [text, setText] = useState(false);
  const [s, setS] = useState({ start: "1", stop: "4", step: "1" });
  const [won, setWon] = useState(new Set<string>());
  const num = (x: string) => (x === "" ? null : Number(x));
  const read = (x: typeof s) => sliceAt(7, num(x.start), num(x.stop), Number(x.step));
  const got = read(s), items = text ? [...CODE] : WEEK, name = text ? "code" : "trips";
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, g = read(n).join("");
    setS(n);
    setWon((w) => plus(w, [g === "012" && "first3", g === "56" && Number(n.start) < 0 && "last2", g === "234" && "middle", g === "" && "none", g === "6543210" && "back"]));
  };
  const choose = (label: string, key: "start" | "stop") => <select aria-label={label} value={s[key]} onChange={(e) => change({ [key]: e.target.value })}><option value="">empty</option>{Array.from({ length: 17 }, (_, i) => <option key={i}>{i - 8}</option>)}</select>;
  const shown = `${s.start}:${s.stop}${s.step === "1" ? "" : `:${s.step}`}`;
  return (
    <section className="box turn lab" aria-label="Slice lab">
      <div className="head"><span>Slice lab</span>{count(won, SLICE_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="What to cut"><button type="button" aria-pressed={!text} onClick={() => setText(false)}>A list</button><button type="button" aria-pressed={text} onClick={() => setText(true)}>A text</button></div>
        <ol className="pl-row" aria-label="All items with their positions">{items.map((x, i) => <li key={i} className={got.includes(i) ? "now" : ""}><small>{i}</small><Flap text={String(x)} /><small>{i - 7}</small></li>)}</ol>
        <div className="row pl-cut"><label>Start {choose("Start", "start")}</label><label>Stop {choose("Stop", "stop")}</label><label>Step <select aria-label="Step" value={s.step} onChange={(e) => change({ step: e.target.value })}>{["1", "2", "3", "-1"].map((x) => <option key={x}>{x}</option>)}</select></label></div>
        <p className="mono pl-line">{name}[{shown}] is {text ? `'${got.map((i) => CODE[i]).join("")}'` : pyList(got.map((i) => WEEK[i]))}</p>
        <p className="lab-says" aria-live="polite">{got.length ? `${got.length} ${got.length === 1 ? "item" : "items"}: ${got.length === 1 ? "position" : "positions"} ${got.join(", ")}. ${s.stop !== "" && placeOf(7, Number(s.stop)) !== null && s.step === "1" ? `The item at the stop, ${items[placeOf(7, Number(s.stop))!]}, is not taken.` : ""}` : `Nothing lies between these two cuts, so the result is ${text ? "an empty text" : "an empty list"}. Python does not complain.`}</p>
        <Goals items={SLICE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Sorting: what is compared? ---------- */
export const PILES = [{ tab: "Numbers", name: "trips", items: [42, 7, 118, 65, 9] }, { tab: "Numbers as text", name: "typed", items: ["42", "7", "118", "65", "9"] }, { tab: "Names", name: "stations", items: ["Park", "market", "Harbour", "Pier", "Old Town"] }] as const;
export type Key = "" | "len" | "int";
/** Sorts like sorted(items, key=..., reverse=...). Equal keys keep their old order, in both directions. */
export function sortBy(items: readonly (number | string)[], key: Key, down: boolean): { list: (number | string)[]; keys: (number | string)[]; error: string } {
  const stop = (error: string) => ({ list: [], keys: [], error });
  if (key === "len" && items.some((x) => typeof x === "number")) return stop("TypeError: object of type 'int' has no len()");
  const bad = key === "int" && items.find((x) => typeof x === "string" && !/^\d+$/.test(x));
  if (bad) return stop(`ValueError: invalid literal for int() with base 10: '${bad}'`);
  const of = (x: number | string) => (key === "len" ? String(x).length : key === "int" ? Number(x) : x);
  const list = [...items].sort((a, b) => { const x = of(a), y = of(b); return (x < y ? -1 : x > y ? 1 : 0) * (down ? -1 : 1); });
  return { list, keys: list.map(of), error: "" };
}
const SORT_GOALS = [["typed", "Bring the numbers that are text into the order of their size."], ["odd", "Find the station that a plain sort puts in a surprising place."], ["long", "Put the longest station name first."], ["error", "Choose a key that does not fit the items."]] as const;
export function SortKeyLabPy() {
  const [s, setS] = useState({ pile: 0, key: "" as Key, down: false });
  const [won, setWon] = useState(new Set<string>());
  const p = PILES[s.pile], r = sortBy(p.items, s.key, s.down);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, x = sortBy(PILES[n.pile].items, n.key, n.down);
    setS(n);
    setWon((w) => plus(w, [n.pile === 1 && x.list.join() === "7,9,42,65,118" && "typed", n.pile === 2 && n.key === "" && "odd", n.pile === 2 && x.list[0] === "Old Town" && "long", x.error && "error"]));
  };
  const settings = `${s.key ? `, key=${s.key}` : ""}${s.down ? ", reverse=True" : ""}`;
  return (
    <section className="box turn lab" aria-label="Sorting desk">
      <div className="head"><span>Sorting desk</span>{count(won, SORT_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="What to sort">{PILES.map((x, i) => <button key={x.tab} type="button" aria-pressed={i === s.pile} onClick={() => change({ pile: i })}>{x.tab}</button>)}</div>
        <p className="mono pl-line">{p.name} = {pyList(p.items)}</p>
        <div className="row pl-cut"><label>key <select aria-label="Key" value={s.key} onChange={(e) => change({ key: e.target.value as Key })}><option value="">none</option><option>len</option><option>int</option></select></label><label><input type="checkbox" checked={s.down} onChange={(e) => change({ down: e.target.checked })} /> reverse=True</label></div>
        <p className="mono pl-line">sorted({p.name}{settings})</p>
        <ol className="pl-row" aria-label="The sorted list">{r.list.map((x, i) => <li key={String(x)}><Flap text={String(x)} />{s.key && <small>{s.key}: {r.keys[i]}</small>}</li>)}{r.error && <li><i>no result</i></li>}</ol>
        <p className="lab-says" aria-live="polite">{r.error ? `${r.error}. This key cannot be worked out for every item.` : s.key ? `Python calls ${s.key} for every item and compares what comes back. The items themselves do not change.` : s.pile === 0 ? "Numbers are compared by their size." : s.pile === 1 ? "These are texts, so they are compared sign by sign. '118' begins with 1, and that is all Python needs to know." : "Texts are compared letter by letter, and all capital letters come before all small ones."}</p>
        <Goals items={SORT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Tables: three rows, or one row three times? ---------- */
export type Way = "star" | "loop";
/** The table after table[row][column] = 1. With "star", all rows are one and the same list. */
export const mark = (t: readonly (readonly number[])[], way: Way, row: number, col: number) => t.map((r, i) => (way === "star" || i === row ? r.map((x, k) => (k === col ? 1 : x)) : [...r]));
const BLANK = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
const ROWS_GOALS = [["three", "Choose one cell, and see three cells change."], ["one", "Change exactly one cell of the table."], ["corner", "Mark only the last cell of the first row."], ["all", "Fill all nine cells with only three clicks."]] as const;
export function TwinRowsLabPy() {
  const [way, setWay] = useState<Way>("star");
  const [t, setT] = useState(BLANK);
  const [n, setN] = useState(0);
  const [say, setSay] = useState("Nine docks, and all of them are free. Choose a dock to mark it.");
  const [won, setWon] = useState(new Set<string>());
  const build = (w: Way) => { setWay(w); setT(BLANK); setN(0); setSay("A new table, with nine free docks. Choose a dock to mark it."); };
  const click = (row: number, col: number) => {
    const next = mark(t, way, row, col), changed = next.flat().reduce((a, b) => a + b, 0) - t.flat().reduce((a, b) => a + b, 0);
    setT(next); setN(n + 1);
    setSay(`docks[${row}][${col}] = 1. ${changed === 3 ? "Three cells changed. There is only one row, and the table refers to it three times." : changed === 1 ? "One cell changed. Every row is a list of its own." : "It was marked before, so nothing changed."}`);
    setWon((w) => plus(w, [changed === 3 && "three", changed === 1 && "one", next.flat().join("") === "001000000" && "corner", n + 1 === 3 && next.flat().every((x) => x) && "all"]));
  };
  return (
    <section className="box turn lab" aria-label="Twin rows">
      <div className="head"><span>Three rows, or one?</span>{count(won, ROWS_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="How the table is made"><button type="button" aria-pressed={way === "star"} onClick={() => build("star")}>With * twice</button><button type="button" aria-pressed={way === "loop"} onClick={() => build("loop")}>With a loop</button></div>
        <pre tabIndex={0} className="codeview"><code>{way === "star" ? "  docks = [[0] * 3] * 3" : "  docks = []\n  for row in range(3):\n      docks.append([0] * 3)"}</code></pre>
        <div className="pl-table" role="group" aria-label="The table docks">{t.map((r, i) => <div key={i}>{r.map((x, k) => <button key={k} type="button" aria-label={`Row ${i}, column ${k}: ${x}`} className={x ? "on" : ""} onClick={() => click(i, k)}>{x}</button>)}</div>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn quiet" disabled={!n} onClick={() => build(way)}>Start again</button>
        <Goals items={ROWS_GOALS} won={won} />
      </div>
    </section>
  );
}
