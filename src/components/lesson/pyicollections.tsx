"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python Intermediate module "Collections in depth". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false | undefined)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);
/** Writes a value like Python prints it inside a collection. Only for texts without quotes and backslashes. */
export type Value = string | number | boolean;
export const pyValue = (v: Value) => (typeof v === "string" ? `'${v}'` : typeof v === "boolean" ? (v ? "True" : "False") : String(v));
export const pyRow = (items: readonly Value[]) => `[${items.map(pyValue).join(", ")}]`;

/* ---------- Star names: who gets what? ---------- */
export const PATTERNS = ["a, b", "a, *rest", "*rest, z", "a, *rest, z", "a, b, *rest"] as const;
export const STOPS = ["Harbour", "Park", "Zoo", "Market", "Pier", "Mill"] as const;
/** Gives the values to the names, or the message of the ValueError. */
export function unpackInto(pattern: string, values: readonly string[]): { names?: [string, string | string[]][]; error?: string } {
  const names = pattern.split(", "), star = names.findIndex((n) => n.startsWith("*")), plain = names.length - (star < 0 ? 0 : 1);
  if (values.length < plain) return { error: `not enough values to unpack (expected ${star < 0 ? "" : "at least "}${plain}, got ${values.length})` };
  if (star < 0 && values.length > plain) return { error: `too many values to unpack (expected ${plain})` };
  const extra = values.length - plain;
  return { names: names.map((n, i) => (i === star ? [n.slice(1), values.slice(i, i + extra)] : [n, values[star >= 0 && i > star ? i + extra - 1 : i]])) };
}
export function starGoals(pattern: string, n: number) {
  const r = unpackInto(pattern, STOPS.slice(0, n)), rest = r.names?.find(([k]) => k === "rest")?.[1];
  return [rest?.length === 0 && "empty", rest?.length === 1 && "one", r.error?.startsWith("not") && pattern.includes("*") && "few", r.error?.startsWith("too") && "many", pattern === "a, *rest, z" && rest?.length === 3 && "middle"];
}
const STAR_GOALS = [["one", "Leave exactly one value for the star. Is it still a list?"], ["empty", "Leave nothing for the star, and still get no error."], ["few", "Make a line with a star fail."], ["many", "Get the message about too many values."], ["middle", "Put three values between the first and the last one."]] as const;

export function StarLabPy() {
  const [s, setS] = useState({ pattern: "a, b" as string, n: 2 });
  const [won, setWon] = useState(new Set<string>());
  const change = (part: Partial<typeof s>) => { const next = { ...s, ...part }; setS(next); setWon((w) => plus(w, starGoals(next.pattern, next.n))); };
  const values = STOPS.slice(0, s.n), r = unpackInto(s.pattern, values);
  const rest = r.names?.find(([k]) => k === "rest")?.[1];
  return (
    <section className="box turn lab" aria-label="Names and values">
      <div className="head"><span>Names and values</span>{count(won, STAR_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="The left side">{PATTERNS.map((p) => <button key={p} type="button" className="mono" aria-pressed={p === s.pattern} onClick={() => change({ pattern: p })}>{p}</button>)}</div>
        <p className="mono ic-line">{s.pattern} = {pyRow(values)}</p>
        <div className="row"><button type="button" className="btn" disabled={s.n === 0} onClick={() => change({ n: s.n - 1 })}>One value less</button><button type="button" className="btn" disabled={s.n === STOPS.length} onClick={() => change({ n: s.n + 1 })}>One value more</button></div>
        {r.names ? <dl className="ic-names">{r.names.map(([k, v]) => <div key={k}><dt className="mono">{k}</dt><dd className="mono">{typeof v === "string" ? pyValue(v) : pyRow(v)}</dd></div>)}</dl>
          : <pre className="out ic-gap">ValueError: {r.error}</pre>}
        <p className="lab-says" aria-live="polite">{r.error ? "The numbers do not fit, so no name gets a value. Python does not guess."
          : rest === undefined ? "Two names, two values. Without a star, the numbers must be equal."
          : rest.length === 0 ? "The other names have taken everything. The star is content with an empty list."
          : rest.length === 1 ? "One value is left for the star. It is still put into a list."
          : `The names without a star are served first. The ${rest.length} values that are left go into one list.`}</p>
        <Goals items={STAR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Comprehensions: round by round ---------- */
export const RIDES = [42, 118, 7, 65, 30] as const;
export const FRONTS: readonly { code: string; make: (m: number) => Value }[] = [
  { code: "m", make: (m) => m },
  { code: "m * 15", make: (m) => m * 15 },
  { code: "m > 60", make: (m) => m > 60 },
  { code: '"long" if m > 60 else "short"', make: (m) => (m > 60 ? "long" : "short") },
];
export const FILTERS: readonly { code: string; pass: (m: number) => boolean }[] = [
  { code: "", pass: () => true },
  { code: "m > 60", pass: (m) => m > 60 },
  { code: "m % 2 == 0", pass: (m) => m % 2 === 0 },
  { code: "m > 500", pass: (m) => m > 500 },
];
export const describeList = (front: number, filter: number) => `[${FRONTS[front].code} for m in trips${filter ? ` if ${FILTERS[filter].code}` : ""}]`;
export const asLoop = (front: number, filter: number) => `result = []\nfor m in trips:\n${filter ? `    if ${FILTERS[filter].code}:\n    ` : ""}    result.append(${FRONTS[front].code})`;
export const buildList = (front: number, filter: number) => RIDES.filter(FILTERS[filter].pass).map(FRONTS[front].make);
export const listGoals = (front: number, filter: number) => {
  const r = buildList(front, filter);
  return [front === 0 && r.length === 5 && "copy", r.length === 2 && "two", r.length === 0 && "none", front === 2 && r.length === 5 && "answers", front === 3 && filter === 1 && "pointless"];
};
const LIST_GOALS = [["copy", "Build a new list with the same content as trips."], ["two", "Get a list with exactly two items."], ["none", "Get an empty list, without an error."], ["answers", "Get True or False for each of the five trips."], ["pointless", "Filter and choose by the same question. Why is the choice pointless then?"]] as const;

export function ComprehensionLabPy() {
  const [s, setS] = useState({ front: 1, filter: 0 });
  const [loop, setLoop] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const change = (part: Partial<typeof s>) => { const next = { ...s, ...part }; setS(next); setWon((w) => plus(w, listGoals(next.front, next.filter))); };
  const f = FRONTS[s.front], q = FILTERS[s.filter], r = buildList(s.front, s.filter);
  return (
    <section className="box turn lab" aria-label="Round by round">
      <div className="head"><span>Round by round</span>{count(won, LIST_GOALS)}</div>
      <div className="pad">
        <p className="mono ic-line">trips = {pyRow(RIDES)}</p>
        <div className="ic-picks">
          <label>What goes in <select className="ic-pick" value={s.front} onChange={(e) => change({ front: Number(e.target.value) })}>{FRONTS.map((x, i) => <option key={x.code} value={i}>{x.code}</option>)}</select></label>
          <label>Which ones may go in <select className="ic-pick" value={s.filter} onChange={(e) => change({ filter: Number(e.target.value) })}>{FILTERS.map((x, i) => <option key={i} value={i}>{x.code ? `if ${x.code}` : "all of them"}</option>)}</select></label>
        </div>
        <pre className="codeview"><code>{loop ? asLoop(s.front, s.filter) : `result = ${describeList(s.front, s.filter)}`}</code></pre>
        <button type="button" className="btn quiet" aria-pressed={loop} onClick={() => setLoop(!loop)}>{loop ? "Show it as one line" : "Show it as a loop"}</button>
        <div className="table"><table className="ic-rounds">
          <thead><tr><th scope="col">m</th><th scope="col">{q.code ? `${q.code}?` : "no question"}</th><th scope="col">goes in</th></tr></thead>
          <tbody>{RIDES.map((m) => { const yes = q.pass(m); return <tr key={m} className={yes ? "" : "off"}><td>{m}</td><td>{q.code ? pyValue(yes) : ""}</td><td>{yes ? pyValue(f.make(m)) : "nothing"}</td></tr>; })}</tbody>
        </table></div>
        <div className="kept"><span>The new list</span><pre className="out">{pyRow(r)}</pre></div>
        <p className="lab-says" aria-live="polite">{r.length === 5 ? "Five trips, five items. " : r.length === 0 ? "No trip passes, so the list is empty. That is a normal result. " : `${r.length} of 5 trips pass. `}{s.front === 3 ? (s.filter === 1 ? "Only long trips arrive at the front, so the else part is never used." : "The choice at the front never leaves an item out.") : s.filter ? "Only the if behind the for part makes the list shorter." : "Without a question behind the for part, nothing is left out."}</p>
        <Goals items={LIST_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Dictionaries in one line: which entries survive? ---------- */
export const POSTS: readonly (readonly [string, string])[] = [["Harbour", "HB"], ["Park", "PK"], ["Pier", "PK"], ["Palace", "PL"], ["Zoo", "ZO"]];
export const PARTS = ["name", "code", "name[0]", "len(name)"] as const;
export type Part = (typeof PARTS)[number];
export const partOf = ([name, code]: readonly [string, string], p: Part): Value => ({ name, code, "name[0]": name[0], "len(name)": name.length })[p];
/** The data, with or without the wrong code of Pier. */
export const posts = (repaired: boolean) => POSTS.map(([n, c]) => [n, repaired && n === "Pier" ? "PR" : c] as const);
/** Writes entry after entry, like the comprehension. A value of null makes a set. */
export function buildDict(data: readonly (readonly [string, string])[], key: Part, value: Part | null) {
  const made = new Map<Value, Value | null>(), lost: string[] = [];
  const from = new Map<Value, string>();
  for (const e of data) {
    const k = partOf(e, key);
    if (from.has(k)) lost.push(from.get(k)!);
    from.set(k, e[0]);
    made.set(k, value && partOf(e, value));
  }
  return { entries: [...made], lost };
}
export const dictCode = (key: Part, value: Part | null) => `{${key}${value ? `: ${value}` : ""} for name, code in codes.items()}`;
export function dictGoals(repaired: boolean, key: Part, value: Part | null) {
  const r = buildDict(posts(repaired), key, value), turned = key === "code" && value === "name";
  return [turned && !repaired && "lost", turned && repaired && "whole", value === null && r.entries.length === 3 && "set", value !== null && key === "name" && "same"];
}
const DICT_GOALS = [["same", "Build a dictionary that keeps all five entries, whatever the codes are."], ["lost", "Turn the dictionary around. Which station has disappeared?"], ["whole", "Repair the data, and turn it around without a loss."], ["set", "Build a set with exactly three values."]] as const;

export function InvertLabPy() {
  const [s, setS] = useState({ repaired: false, key: "name" as Part, value: "len(name)" as Part | null });
  const [won, setWon] = useState(new Set<string>());
  const change = (part: Partial<typeof s>) => { const next = { ...s, ...part }; setS(next); setWon((w) => plus(w, dictGoals(next.repaired, next.key, next.value))); };
  const data = posts(s.repaired), r = buildDict(data, s.key, s.value);
  return (
    <section className="box turn lab" aria-label="What survives?">
      <div className="head"><span>What survives?</span>{count(won, DICT_GOALS)}</div>
      <div className="pad">
        <p className="mono ic-line">codes = {`{${data.map(([n, c]) => `'${n}': '${c}'`).join(", ")}}`}</p>
        <div className="ic-picks">
          <label>Before the colon <select className="ic-pick" value={s.key} onChange={(e) => change({ key: e.target.value as Part })}>{PARTS.map((p) => <option key={p}>{p}</option>)}</select></label>
          <label>Behind the colon <select className="ic-pick" value={s.value ?? ""} onChange={(e) => change({ value: (e.target.value || null) as Part | null })}>{PARTS.map((p) => <option key={p}>{p}</option>)}<option value="">no colon: a set</option></select></label>
          <label><input type="checkbox" checked={s.repaired} onChange={(e) => change({ repaired: e.target.checked })} /> Give Pier its own code, PR</label>
        </div>
        <pre className="codeview"><code>{dictCode(s.key, s.value)}</code></pre>
        <ul className="ic-entries" aria-label="The result">{r.entries.map(([k, v]) => <li key={String(k)} className="mono">{pyValue(k)}{v !== null && <>: {pyValue(v)}</>}</li>)}</ul>
        <p className="lab-says" aria-live="polite">{`5 entries went in, ${r.entries.length} came out. `}{r.lost.length === 0 ? "No two keys were equal, so nothing was lost." : s.value ? `Equal keys met. The later entry replaced the value of ${r.lost.join(" and ")}, without a message.` : "In a set, every value stands once. Here that is what you want. A set also has no fixed order."}</p>
        <Goals items={DICT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Sorting by a key: one rule, two rules ---------- */
export interface Station { name: string; trips: number; free: number }
export const BOARD: readonly Station[] = [{ name: "Pier", trips: 18, free: 2 }, { name: "Park", trips: 10, free: 0 }, { name: "Zoo", trips: 18, free: 0 }, { name: "Market", trips: 18, free: 3 }, { name: "Harbour", trips: 36, free: 4 }];
export const RULES = ["name", "trips", "free", "-name", "-trips", "-free"] as const;
export type Rule = (typeof RULES)[number];
const ruleCode = (r: Rule) => (r[0] === "-" ? `-s["${r.slice(1)}"]` : `s["${r}"]`);
export const rankCode = (first: Rule, second: Rule | null, down: boolean) => `sorted(stations, key=lambda s: ${second ? `(${ruleCode(first)}, ${ruleCode(second)})` : ruleCode(first)}${down ? ", reverse=True" : ""})`;
const keyPart = (s: Station, r: Rule): string | number => (r[0] === "-" ? -s[r.slice(1) as "trips" | "free"] : s[r as keyof Station]);
/** Sorts like Python: stable, part by part. A minus in front of a text is a TypeError. */
export function rank(first: Rule, second: Rule | null, down: boolean): { list?: { station: Station; key: (string | number)[] }[]; error?: string } {
  const rules = second ? [first, second] : [first];
  if (rules.includes("-name")) return { error: "bad operand type for unary -: 'str'" };
  const all = BOARD.map((station) => ({ station, key: rules.map((r) => keyPart(station, r)) }));
  all.sort((a, b) => {
    const i = a.key.findIndex((k, n) => k !== b.key[n]);
    return i < 0 ? 0 : (a.key[i] < b.key[i] ? -1 : 1) * (down ? -1 : 1);
  });
  return { list: all };
}
export function rankGoals(first: Rule, second: Rule | null, down: boolean) {
  const r = rank(first, second, down), order = r.list?.map((x) => x.station.name).join();
  return [order === "Harbour,Market,Pier,Zoo,Park" && "official", order === "Zoo,Park,Pier,Market,Harbour" && "van", order === "Harbour,Zoo,Pier,Market,Park" && "back", order === "Harbour,Pier,Zoo,Market,Park" && "stable", r.error && "error"];
}
const RANK_GOALS = [["stable", "Most trips first, with only one rule. In which order do the equal ones stand?"], ["official", "Most trips first, equal ones from A to Z."], ["van", "Fewest free bikes first, and with equal numbers, the one with more trips."], ["back", "Most trips first, equal ones from Z to A."], ["error", "Find the rule that Python cannot carry out."]] as const;

export function RankLabPy() {
  const [s, setS] = useState({ first: "name" as Rule, second: null as Rule | null, down: false });
  const [won, setWon] = useState(new Set<string>());
  const change = (part: Partial<typeof s>) => { const next = { ...s, ...part }; setS(next); setWon((w) => plus(w, rankGoals(next.first, next.second, next.down))); };
  const r = rank(s.first, s.second, s.down);
  const keys = r.list?.map((x) => x.key.join("|")) ?? [], ties = new Set(keys).size < keys.length;
  return (
    <section className="box turn lab" aria-label="Ranking desk">
      <div className="head"><span>Ranking desk</span>{count(won, RANK_GOALS)}</div>
      <div className="pad">
        <p>The list holds, in this order: {BOARD.map((b) => b.name).join(", ")}.</p>
        <div className="ic-picks">
          <label>First rule <select className="ic-pick" value={s.first} onChange={(e) => change({ first: e.target.value as Rule })}>{RULES.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>Second rule <select className="ic-pick" value={s.second ?? ""} onChange={(e) => change({ second: (e.target.value || null) as Rule | null })}><option value="">none</option>{RULES.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label><input type="checkbox" checked={s.down} onChange={(e) => change({ down: e.target.checked })} /> reverse=True</label>
        </div>
        <pre className="codeview"><code>{rankCode(s.first, s.second, s.down)}</code></pre>
        {r.list ? <div className="table"><table className="ic-rounds">
          <thead><tr><th scope="col">key</th><th scope="col">name</th><th scope="col">trips</th><th scope="col">free</th></tr></thead>
          <tbody>{r.list.map(({ station, key }) => <tr key={station.name}><td>{s.second ? `(${key.map(pyValue).join(", ")})` : pyValue(key[0])}</td><td>{station.name}</td><td>{station.trips}</td><td>{station.free}</td></tr>)}</tbody>
        </table></div> : <pre className="out ic-gap">TypeError: {r.error}</pre>}
        <p className="lab-says" aria-live="polite">{r.error ? "A minus works only for numbers. For a text, there is no opposite."
          : ties ? "Some keys are equal. These stations stay in the order that they had in the list."
          : s.second ? `The first part decides. Where it is equal, the second part does.${s.down ? " reverse=True turns both rules around." : ""}`
          : "All keys are different, so one rule is enough."}</p>
        <Goals items={RANK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- list or deque: how many must move? ---------- */
export type Row = "list" | "deque";
export type Deed = "first" | "last" | "join" | "push";
export const DEED_CODE: Record<Row, Record<Deed, string>> = {
  list: { first: "queue.pop(0)", last: "queue.pop()", join: 'queue.append("new")', push: 'queue.insert(0, "new")' },
  deque: { first: "queue.popleft()", last: "queue.pop()", join: 'queue.append("new")', push: 'queue.appendleft("new")' },
};
/** How many of the n waiting items get a new place in memory? */
export const movesFor = (row: Row, deed: Deed, n: number) => (row === "deque" ? 0 : deed === "first" ? Math.max(0, n - 1) : deed === "push" ? n : 0);
/** All moves until the queue is empty, if it is emptied from the front. */
export const movesToEmpty = (row: Row, n: number) => (row === "deque" ? 0 : (n * (n - 1)) / 2);
const SIZES = [10, 1000, 100_000] as const;
const QUEUE_GOALS = [["quiet", "Find an action on a list that moves nobody."], ["many", "Move 999 with a single call."], ["half", "Empty a list of 1,000 from the front."], ["none", "Empty the longest queue without moving anybody."]] as const;
const big = (n: number) => n.toLocaleString("en-US");

export function QueueLabPy() {
  const [row, setRow] = useState<Row>("list");
  const [size, setSize] = useState<number>(10);
  const [s, setS] = useState({ n: 10, moves: 0, say: "Ten people are waiting. Choose an action, and guess first how many must move." });
  const [won, setWon] = useState(new Set<string>());
  const start = (r: Row, n: number) => { setRow(r); setSize(n); setS({ n, moves: 0, say: `A new queue with ${big(n)} people, in a ${r}.` }); };
  const act = (d: Deed) => {
    const m = movesFor(row, d, s.n), taking = d === "first" || d === "last";
    setS({ n: s.n + (taking ? -1 : 1), moves: s.moves + m, say: `${DEED_CODE[row][d]}: ${m ? `${big(m)} ${m === 1 ? "item gets" : "items get"} a new place, because the positions must begin at 0 again.` : "nobody has to move."}` });
    setWon((w) => plus(w, [row === "list" && m === 0 && s.n > 1 && "quiet", m === 999 && "many"]));
  };
  const empty = () => {
    const m = movesToEmpty(row, s.n);
    setS({ n: 0, moves: s.moves + m, say: m ? `${big(s.n)} calls, and ${big(m)} moves. The queue is empty.` : `${big(s.n)} calls, and no moves. The queue is empty.` });
    setWon((w) => plus(w, [row === "list" && s.n === 1000 && "half", row === "deque" && s.n >= 100_000 && "none"]));
  };
  return (
    <section className="box turn lab" aria-label="Who has to move?">
      <div className="head"><span>Who has to move?</span>{count(won, QUEUE_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Type of the queue">{(["list", "deque"] as const).map((r) => <button key={r} type="button" className="mono" aria-pressed={r === row} onClick={() => start(r, size)}>{r}</button>)}</div>
        <div className="row ic-gap" role="group" aria-label="Length of the queue">{SIZES.map((n) => <button key={n} type="button" className="btn" aria-pressed={n === size} onClick={() => start(row, n)}>{big(n)} people</button>)}</div>
        <dl className="ic-names"><div><dt>Waiting</dt><dd className="mono">{big(s.n)}</dd></div><div><dt>Moves so far</dt><dd className="mono">{big(s.moves)}</dd></div></dl>
        <div className="ic-deeds" role="group" aria-label="Actions">{(["first", "last", "join", "push"] as const).map((d) => <button key={d} type="button" className="btn" disabled={s.n === 0 && (d === "first" || d === "last")} onClick={() => act(d)}>{DEED_CODE[row][d]}</button>)}</div>
        <div className="row ic-gap"><button type="button" className="btn" disabled={!s.n} onClick={empty}>Take the first one until nobody is left</button><button type="button" className="btn quiet" onClick={() => start(row, size)}>Start again</button></div>
        <p className="lab-says" aria-live="polite">{s.say}</p>
        <Goals items={QUEUE_GOALS} won={won} />
      </div>
    </section>
  );
}
