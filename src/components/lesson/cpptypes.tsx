"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ module "Your own types". The rules are exported, so they can be tested. */

/* ---------- find and substr: cut a line apart ---------- */
export const LINE = "Mia Berg;4;valley";
export const FINDS = [["';'", ";"], ["' '", " "], ['"valley"', "valley"], ["'#'", "#"]] as const;
export const BEGINS = ["0", "at", "at + 1"] as const;
export const LENGTHS = ["", "at", "3"] as const;
export type Begin = (typeof BEGINS)[number];
export type Length = (typeof LENGTHS)[number];
/** What find and substr do with the line. at is null for npos, and piece is null if substr stops the program. */
export function cutLine(what: string, begin: Begin, length: Length) {
  const i = LINE.indexOf(what), at = i < 0 ? null : i;
  // npos is the largest number of its type, so npos + 1 starts again at 0.
  const from = begin === "0" ? 0 : begin === "at" ? at : at === null ? 0 : at + 1;
  if (from === null || from > LINE.length) return { at, from, piece: null };
  const n = length === "" || (length === "at" && at === null) ? LINE.length : length === "at" ? at! : 3;
  return { at, from, piece: LINE.slice(from, from + n) };
}
const CUT_GOALS = [["name", "Cut out the name, Mia Berg."], ["rest", "Cut out everything after the first semicolon."], ["valley", "Cut out only the station."], ["silent", "Search for something that is not there, and get the whole line without any error."], ["stop", "Make the program stop with an error."]] as const;
export function TextLabCpp() {
  const [s, setS] = useState({ find: 1, begin: "at" as Begin, length: "3" as Length });
  const [won, setWon] = useState(new Set<string>());
  const r = cutLine(FINDS[s.find][1], s.begin, s.length);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part }, c = cutLine(FINDS[next.find][1], next.begin, next.length);
    setS(next);
    const goal = c.piece === null ? "stop" : c.at === null ? (c.piece === LINE ? "silent" : "") : c.piece === "Mia Berg" ? "name" : c.piece === "4;valley" ? "rest" : c.piece === "valley" ? "valley" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  const end = r.piece === null ? 0 : r.from! + r.piece.length;
  return (
    <section className="box turn lab" aria-label="Cut the line">
      <div className="head"><span>Cut the line</span>{count(won, CUT_GOALS)}</div>
      <div className="pad">
        <ol className="ct-chars" start={0} aria-label="The characters of the line and their positions">{[...LINE].map((c, i) => <li key={i} className={r.piece !== null && i >= r.from! && i < end ? "on" : i === r.at ? "at" : ""}><b>{c === " " ? <>&nbsp;</> : c}</b><small>{i}</small></li>)}</ol>
        <div className="line"><span>std::size_t at = line.find(</span><select className="word" aria-label="What to look for" value={s.find} onChange={(e) => change({ find: Number(e.target.value) })}>{FINDS.map(([code], i) => <option key={code} value={i}>{code}</option>)}</select><span>);</span></div>
        <div className="line"><span>line.substr(</span><select className="word" aria-label="Where to begin" value={s.begin} onChange={(e) => change({ begin: e.target.value as Begin })}>{BEGINS.map((b) => <option key={b}>{b}</option>)}</select><span>,</span><select className="word" aria-label="How many characters" value={s.length} onChange={(e) => change({ length: e.target.value as Length })}>{LENGTHS.map((l) => <option key={l} value={l}>{l || "(to the end)"}</option>)}</select><span>)</span></div>
        <pre tabIndex={0} className="out" role="group" aria-label="The piece">{r.piece === null ? "The program was stopped." : `[${r.piece}]`}</pre>
        <p className="lab-says" aria-live="polite">
          {r.at === null ? "Nothing was found, so at is npos. " : `Found at position ${r.at}. `}
          {r.piece === null ? "The piece would begin far behind the end of the line, so substr stops the program with an exception."
            : r.at === null && s.begin === "at + 1" ? "npos + 1 is 0 again, so the piece begins at the start of the line. No error, no warning."
            : r.at === null && s.length === "at" ? "As a length, npos means: as many as there are."
            : `The piece begins at position ${r.from} and has ${r.piece.length} characters.`}
        </p>
        <Goals items={CUT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- struct: what do the braces fill? ---------- */
export const VALUES = ['"Mia"', "34", "true"] as const;
export type Value = (typeof VALUES)[number];
/** The guest that the braces make, or the place of the first value that the compiler refuses. */
export function fillGuest(values: readonly Value[]) {
  // A name needs text. true fits into an int as 1. A bool in braces takes only a bool, because 34 would lose its value.
  const fits = [['"Mia"'], ["34", "true"], ["true"]];
  const bad = values.findIndex((v, i) => !fits[i].includes(v));
  if (bad >= 0) return { bad, guest: null };
  return { bad: -1, guest: { name: values.length > 0 ? "Mia" : "", age: values.length > 1 ? (values[1] === "true" ? 1 : 34) : 18, hasTicket: values.length > 2 } };
}
const MEMBERS = ["name", "age", "hasTicket"] as const;
const FILL_GOALS = [["full", "Fill all three members with the right values."], ["one", "Give only the name, and let the standard values do the rest."], ["none", "Make a guest without any value."], ["refused", "Find a list that the compiler refuses."], ["quiet", "Find a list that is wrong, and that the compiler accepts."]] as const;
export function BraceLabCpp() {
  const [list, setList] = useState<Value[] | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const values = list ?? [], r = fillGuest(values);
  const change = (next: Value[]) => {
    setList(next);
    const f = fillGuest(next);
    const goal = !f.guest ? "refused" : f.guest.age === 1 ? "quiet" : (["none", "one", "", "full"] as const)[next.length];
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="Fill a guest">
      <div className="head"><span>Fill a guest</span>{count(won, FILL_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="codeview"><code>{"  struct Guest {\n      std::string name;\n      int age = 18;\n      bool hasTicket = false;\n  };"}</code></pre>
        <p className="line"><span>Guest g{"{"}{values.join(", ")}{"}"};</span></p>
        <div className="row" role="group" aria-label="Values for the braces">{VALUES.map((v) => <button key={v} type="button" className="btn mono" disabled={values.includes(v)} aria-label={`Add ${v} at the end`} onClick={() => change([...values, v])}>{v}</button>)}<button type="button" className="btn quiet" onClick={() => change([])}>Empty the braces</button></div>
        <div className="parts-now ct-gap">{MEMBERS.map((m) => <div key={m}><span className="mono">{m}</span><Flap text={r.guest ? (m === "name" ? `"${r.guest.name}"` : String(r.guest[m])) : "?"} /></div>)}</div>
        <p className="lab-says" aria-live="polite">
          {!list ? "Add values in any order. They fill the members from the first to the last."
            : r.bad >= 0 ? `The compiler refuses this. ${values[r.bad]} would go into ${MEMBERS[r.bad]}, and it does not fit there.`
            : r.guest!.age === 1 ? "It compiles, and Mia is now 1 year old. true was meant for the ticket, but it stands in second place. As a number, true is 1."
            : values.length === 3 ? "Every member got its value. The order in the braces is the order in the description."
            : `${values.length === 0 ? "No value was given" : `${values.length} of 3 values were given`}, so the other members have their standard values.`}
        </p>
        <Goals items={FILL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- std::sort with a rule ---------- */
export const TRIPS = [{ cabin: 3, guests: 12, minutes: 9 }, { cabin: 1, guests: 28, minutes: 6 }, { cabin: 5, guests: 7, minutes: 11 }, { cabin: 2, guests: 12, minutes: 7 }] as const;
export const KEYS = ["cabin", "guests", "minutes"] as const;
export type Key = (typeof KEYS)[number];
export type Sign = "<" | ">";
/** The trips in the order of the rule. open says whether the rule leaves the order of two trips undecided. */
export function sortTrips(key: Key, sign: Sign, tie: boolean) {
  const list = [...TRIPS].sort((a, b) => (sign === "<" ? a[key] - b[key] : b[key] - a[key]) || (tie ? a.cabin - b.cabin : 0));
  return { list, open: !tie && new Set(TRIPS.map((t) => t[key])).size < TRIPS.length };
}
const SORT_GOALS = [["short", "Put the shortest ride at the top."], ["full", "Put the fullest trip at the top."], ["open", "Find a rule that leaves the order of two trips open."], ["tie", "Fullest trip first, and with equal guests the smaller cabin number."]] as const;
export function SortRecordsLabCpp() {
  const [s, setS] = useState({ key: "cabin" as Key, sign: "<" as Sign, tie: false });
  const [won, setWon] = useState(new Set<string>());
  const { list, open } = sortTrips(s.key, s.sign, s.tie);
  const change = (part: Partial<typeof s>) => {
    const n = { ...s, ...part }, r = sortTrips(n.key, n.sign, n.tie);
    setS(n);
    const full = n.key === "guests" && n.sign === ">";
    const goals = [n.key === "minutes" && n.sign === "<" && "short", full && "full", r.open && "open", full && n.tie && "tie"].filter((x): x is string => !!x);
    if (goals.length) setWon((w) => new Set([...w, ...goals]));
  };
  const top = list[0], next = list[1];
  return (
    <section className="box turn lab" aria-label="Your rule">
      <div className="head"><span>Your rule</span>{count(won, SORT_GOALS)}</div>
      <div className="pad">
        {s.tie && <div className="line"><span>if (a.{s.key} == b.{s.key}) {"{"} return a.cabin &lt; b.cabin; {"}"}</span></div>}
        <div className="line"><span>return a.</span><select className="word" aria-label="Which member" value={s.key} onChange={(e) => change({ key: e.target.value as Key })}>{KEYS.map((k) => <option key={k}>{k}</option>)}</select><select aria-label="Which sign" value={s.sign} onChange={(e) => change({ sign: e.target.value as Sign })}><option>&lt;</option><option>&gt;</option></select><span>b.{s.key};</span></div>
        <div className="row ct-gap"><button type="button" className="btn" aria-pressed={s.tie} onClick={() => change({ tie: !s.tie })}>If equal, the smaller cabin first</button></div>
        <div className="table ct-gap"><table>
          <thead><tr>{KEYS.map((k) => <th key={k} scope="col"><code>{k}</code></th>)}</tr></thead>
          <tbody>{list.map((t) => <tr key={t.cabin}>{KEYS.map((k) => <td key={k} className={k === s.key ? "ct-key" : ""}>{t[k]}</td>)}</tr>)}</tbody>
        </table></div>
        <p className="lab-says" aria-live="polite">
          {`Does cabin ${top.cabin} belong before cabin ${next.cabin}? ${top[s.key]} ${s.sign} ${next[s.key]} is ${(s.sign === "<" ? top[s.key] < next[s.key] : top[s.key] > next[s.key]) ? "true, so yes" : "false. They are equal, and the second question decides"}. `}
          {open ? "But the cabins 3 and 2 both have 12 guests. This rule does not decide which of them comes first." : "Whole trips move, so every cabin keeps its guests and minutes."}
        </p>
        <Goals items={SORT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- std::map: which question changes the map? ---------- */
export const MAP_START = { valley: 5 } as const;
export const STATIONS = ["valley", "summit", "midway"] as const;
export const MAP_OPS = ["add", "read", "contains", "at"] as const;
export type MapOp = (typeof MAP_OPS)[number];
const opCode = (op: MapOp, k: string) => ({ add: `guests["${k}"] += 3;`, read: `std::cout << guests["${k}"];`, contains: `std::cout << guests.contains("${k}");`, at: `std::cout << guests.at("${k}");` })[op];
/** One statement on the map: the new entries, what it prints, and whether it created an entry or stopped the program. */
export function mapStep(entries: Record<string, number>, op: MapOp, key: string) {
  const has = key in entries, same = { entries, shows: "", created: false, stopped: false };
  if (op === "contains") return { ...same, shows: has ? "1" : "0" };
  if (op === "at") return has ? { ...same, shows: String(entries[key]) } : { ...same, stopped: true };
  const value = (entries[key] ?? 0) + (op === "add" ? 3 : 0);
  return { entries: { ...entries, [key]: value }, shows: op === "read" ? String(value) : "", created: !has, stopped: false };
}
const MAP_GOALS = [["eight", "Bring valley to 8 guests."], ["ask", "Ask about a station that is not there, and leave the map as it is."], ["accident", "Create a station by accident, only by looking at it."], ["count", "Let a new station appear with 3 guests, in one single statement."], ["stop", "Make the program stop."]] as const;
export function MapLabCpp() {
  const [entries, setEntries] = useState<Record<string, number>>(MAP_START);
  const [key, setKey] = useState<string>("valley");
  const [last, setLast] = useState<{ op: MapOp; key: string; r: ReturnType<typeof mapStep> } | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const run = (op: MapOp) => {
    const r = mapStep(entries, op, key);
    setEntries(r.entries); setLast({ op, key, r });
    const goals = [r.entries.valley === 8 && "eight", op === "contains" && r.shows === "0" && "ask", op === "read" && r.created && "accident", op === "add" && r.created && "count", r.stopped && "stop"].filter((x): x is string => !!x);
    if (goals.length) setWon((w) => new Set([...w, ...goals]));
  };
  const restart = () => { setEntries(MAP_START); setLast(null); };
  const keys = Object.keys(entries).sort();
  const say = !last ? "Choose a station and then a statement." : last.r.stopped ? `There is no key ${last.key}. at stops the program with an exception.`
    : last.op === "contains" ? (last.r.shows === "1" ? `It prints 1: the key ${last.key} exists.` : `It prints 0: there is no key ${last.key}. Nothing was created.`)
    : last.op === "add" ? (last.r.created ? `There was no ${last.key}. The brackets created it with 0, and then 3 was added.` : `${last.key} was found, and 3 was added.`)
    : last.r.created ? `It prints 0. But look at the map: the brackets have created ${last.key}.` : `It prints ${last.r.shows}. The key exists, so nothing else happens.`;
  return (
    <section className="box turn lab" aria-label="Map lab">
      <div className="head"><span>Map lab</span>{count(won, MAP_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a station">{STATIONS.map((k) => <button key={k} type="button" aria-pressed={k === key} onClick={() => setKey(k)}>{k}</button>)}</div>
        <div className="ct-ops" role="group" aria-label="Statements">{MAP_OPS.map((op) => <button key={op} type="button" className="btn mono" disabled={!!last?.r.stopped} onClick={() => run(op)}>{opCode(op, key)}</button>)}</div>
        <div className="parts-now ct-gap" role="group" aria-label="The map">{keys.map((k) => <div key={k}><span className="mono">&quot;{k}&quot;</span><Flap text={String(entries[k])} /></div>)}<div><span>size()</span><Flap text={String(keys.length)} /></div></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row"><button type="button" className="btn quiet" disabled={!last} onClick={restart}>Start again</button></div>
        <Goals items={MAP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- A pointer: move it, or go to the place ---------- */
export const MOVES = ["p = &valley;", "p = &summit;", "p = nullptr;", "*p = 20;", "*p = *p + 1;"] as const;
export type Move = (typeof MOVES)[number];
export interface Spot { valley: number; summit: number; p: "valley" | "summit" | null; stopped: boolean }
export const SPOT_START: Spot = { valley: 12, summit: 5, p: "valley", stopped: false };
export function movePointer(s: Spot, m: Move): Spot {
  if (m === "p = &valley;") return { ...s, p: "valley" };
  if (m === "p = &summit;") return { ...s, p: "summit" };
  if (m === "p = nullptr;") return { ...s, p: null };
  if (!s.p) return { ...s, stopped: true };
  return { ...s, [s.p]: m === "*p = 20;" ? 20 : s[s.p] + 1 };
}
const POINTER_GOALS = [["move", "Move p to summit without changing a number."], ["twenty", "Make summit 20."], ["both", "Change both numbers, only through p."], ["none", "Let p point to nothing."], ["stop", "Follow p when it points to nothing."]] as const;
export function PointerLabCpp() {
  const [s, setS] = useState(SPOT_START);
  const [last, setLast] = useState<Move | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const run = (m: Move) => {
    const n = movePointer(s, m);
    setS(n); setLast(m);
    const goals = [m === "p = &summit;" && "move", n.summit === 20 && "twenty", n.valley !== SPOT_START.valley && n.summit !== SPOT_START.summit && "both", n.p === null && "none", n.stopped && "stop"].filter((x): x is string => !!x);
    if (goals.length) setWon((w) => new Set([...w, ...goals]));
  };
  const say = !last ? "p points to valley. Which statements move the pointer, and which ones change a number?"
    : s.stopped ? "p points to nothing, so there is no place to go to. Here, the memory check stops the program. C++ itself promises nothing."
    : last.startsWith("*") ? `The star goes to the place. ${s.p} is now ${s[s.p!]}, and p still points to it.`
    : s.p ? `Only p has changed. It points to ${s.p} now, and *p is ${s[s.p]}.` : "p points to nothing now. That is allowed, as long as nobody follows it.";
  return (
    <section className="box turn lab" aria-label="Pointer lab">
      <div className="head"><span>Pointer lab</span>{count(won, POINTER_GOALS)}</div>
      <div className="pad">
        <div className="parts-now">{(["valley", "summit"] as const).map((k) => <div key={k} className={s.p === k ? "ct-target" : ""}><span className="mono">{k}</span><Flap text={String(s[k])} /><small>{s.p === k ? "p points here" : " "}</small></div>)}<div><span className="mono">p</span><Flap text={s.p ? `&${s.p}` : "nullptr"} /><small>&nbsp;</small></div></div>
        <div className="ct-ops ct-gap" role="group" aria-label="Statements">{MOVES.map((m) => <button key={m} type="button" className="btn mono" disabled={s.stopped} onClick={() => run(m)}>{m}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="row"><button type="button" className="btn quiet" disabled={!last} onClick={() => { setS(SPOT_START); setLast(null); }}>Start again</button></div>
        <Goals items={POINTER_GOALS} won={won} />
      </div>
    </section>
  );
}
