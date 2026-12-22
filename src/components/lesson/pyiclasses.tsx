"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Objects and classes". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false | undefined)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);

/* ---------- Names and objects ---------- */
export type World = { objects: { number: number; km: number }[]; a: number; b: number };
export const NAME_LINES = ["a = Bike(7, 100)", "b = Bike(7, 100)", "b = a", "a = b", "a.ride(5)", "b.ride(5)"] as const;
export type NameLine = (typeof NAME_LINES)[number];
export const WORLD: World = { objects: [{ number: 7, km: 100 }, { number: 12, km: 40 }], a: 0, b: 1 };
export const WORLD_CODE = "class Bike:\n    def __init__(self, number, km):\n        self.number = number\n        self.km = km\n\n    def ride(self, km):\n        self.km = self.km + km\n\n\na = Bike(7, 100)\nb = Bike(12, 40)";
/** The objects after one line. Objects without a name stay in the list, so that the student sees them. */
export function nameStep(w: World, line: NameLine): World {
  if (line === "b = a") return { ...w, b: w.a };
  if (line === "a = b") return { ...w, a: w.b };
  if (line.includes("Bike(")) return { ...w, objects: [...w.objects, { number: 7, km: 100 }], [line[0]]: w.objects.length };
  const at = line[0] === "a" ? w.a : w.b;
  return { ...w, objects: w.objects.map((o, i) => i === at ? { ...o, km: o.km + 5 } : o) };
}
const NAME_GOALS = [["twins", "Have two different objects with the same number and the same km."], ["shared", "Give one object both names."], ["both", "Ride with b, and see the km of a change."], ["lost", "Leave an object without any name."]] as const;
export const nameGoals = (w: World, line: NameLine) => {
  const a = w.objects[w.a], b = w.objects[w.b];
  return [w.a !== w.b && a.number === b.number && a.km === b.km && "twins", w.a === w.b && "shared", w.a === w.b && line === "b.ride(5)" && "both", w.objects.some((_, i) => i !== w.a && i !== w.b) && "lost"];
};

export function ObjectLabPy() {
  const [w, setW] = useState(WORLD);
  const [say, setSay] = useState("Two names, two objects. Choose the next line of the program.");
  const [won, setWon] = useState(new Set<string>());
  const run = (line: NameLine) => {
    const next = nameStep(w, line);
    setW(next);
    setSay(`After ${line}: a.km is ${next.objects[next.a].km}, b.km is ${next.objects[next.b].km}. ${next.a === next.b ? "Both names refer to one object." : "The names refer to two objects."}`);
    setWon((x) => plus(x, nameGoals(next, line)));
  };
  return (
    <section className="box turn lab" aria-label="How many bikes are there?">
      <div className="head"><span>How many bikes are there?</span>{count(won, NAME_GOALS)}</div>
      <div className="pad">
        <div className="row tg-code" role="group" aria-label="Lines of code">{NAME_LINES.map((l) => <button key={l} type="button" className="btn" disabled={w.objects.length >= 7 && l.includes("Bike(")} onClick={() => run(l)}>{l}</button>)}</div>
        <div className="kept tg-gap"><span>Objects, and the names that refer to them</span>
          <pre tabIndex={0} className="out">{w.objects.map((o, i) => {
            const names = [i === w.a && "a", i === w.b && "b"].filter(Boolean).join(" and ");
            return `object ${i + 1}: number ${o.number}, km ${o.km}   <- ${names || "no name, Python may clear it away"}`;
          }).join("\n")}</pre></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn quiet" onClick={() => { setW(WORLD); setSay("Back to the start: two names, two objects."); }}>Start again</button>
        <Goals items={NAME_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- On the class, or on the object? ---------- */
export type Home = "class" | "init";
export type Stores = { cls: { opens: number; bikes?: number[] }; harbour: { opens?: number; bikes?: number[] }; park: { opens?: number; bikes?: number[] } };
export const SHARE_LINES = ["harbour.bikes.append(7)", "park.bikes.append(8)", "harbour.bikes = []", "Station.opens = 9", "park.opens = 11"] as const;
export type ShareLine = (typeof SHARE_LINES)[number];
export const shareStart = (home: Home): Stores => home === "class" ? { cls: { opens: 6, bikes: [] }, harbour: {}, park: {} } : { cls: { opens: 6 }, harbour: { bikes: [] }, park: { bikes: [] } };
export const shareCode = (home: Home) => `class Station:\n    opens = 6\n${home === "class" ? "    bikes = []\n\n\n" : "\n    def __init__(self):\n        self.bikes = []\n\n\n"}harbour = Station()\npark = Station()`;
export function shareStep(s: Stores, line: ShareLine): Stores {
  if (line === "Station.opens = 9") return { ...s, cls: { ...s.cls, opens: 9 } };
  if (line === "park.opens = 11") return { ...s, park: { ...s.park, opens: 11 } };
  if (line === "harbour.bikes = []") return { ...s, harbour: { ...s.harbour, bikes: [] } };
  const who = line.startsWith("park") ? "park" : "harbour", n = who === "park" ? 8 : 7;
  const home = s[who].bikes ? who : "cls";
  return { ...s, [home]: { ...s[home], bikes: [...s[home].bikes!, n] } };
}
/** What `harbour.x` and `park.x` give: first the object itself, then its class. */
export const shareRead = (s: Stores, who: "harbour" | "park") => ({ bikes: s[who].bikes ?? s.cls.bikes!, opens: s[who].opens ?? s.cls.opens });
const SHARE_GOALS = [["leak", "Put a bike into Harbour, and find it in Park."], ["apart", "Put a bike into Harbour, and Park stays empty."], ["all", "Change the opening hour of both stations with one line."], ["hide", "Change the class, and one station does not follow."]] as const;
export const shareGoals = (s: Stores, line: ShareLine) => {
  const h = shareRead(s, "harbour"), p = shareRead(s, "park");
  return [line === "harbour.bikes.append(7)" && p.bikes.includes(7) && "leak", h.bikes.includes(7) && !p.bikes.length && "apart", line === "Station.opens = 9" && h.opens === 9 && p.opens === 9 && "all", s.cls.opens === 9 && p.opens === 11 && "hide"];
};
const shown = (o: { opens?: number; bikes?: number[] }) => [o.opens !== undefined && `opens = ${o.opens}`, o.bikes && `bikes = [${o.bikes.join(", ")}]`].filter(Boolean).join(", ") || "nothing of its own";

export function SharedLabPy() {
  const [home, setHome] = useState<Home>("class");
  const [s, setS] = useState(shareStart("class"));
  const [say, setSay] = useState("Two new stations. Choose a line of code.");
  const [won, setWon] = useState(new Set<string>());
  const choose = (h: Home) => { setHome(h); setS(shareStart(h)); setSay("Two new stations. Choose a line of code."); };
  const run = (line: ShareLine) => {
    const next = shareStep(s, line), h = shareRead(next, "harbour"), p = shareRead(next, "park");
    setS(next);
    setSay(`Now harbour.bikes is [${h.bikes.join(", ")}] and park.bikes is [${p.bikes.join(", ")}]. harbour.opens is ${h.opens}, park.opens is ${p.opens}.`);
    setWon((w) => plus(w, shareGoals(next, line)));
  };
  return (
    <section className="box turn lab" aria-label="On the class, or on the object?">
      <div className="head"><span>On the class, or on the object?</span>{count(won, SHARE_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Where the list is made"><button type="button" className="btn" aria-pressed={home === "class"} onClick={() => choose("class")}>List in the class</button><button type="button" className="btn" aria-pressed={home === "init"} onClick={() => choose("init")}>List in __init__</button></div>
        <pre tabIndex={0} className="codeview"><code>{shareCode(home)}</code></pre>
        <div className="row tg-gap tg-code" role="group" aria-label="Lines of code">{SHARE_LINES.map((l) => <button key={l} type="button" className="btn" onClick={() => run(l)}>{l}</button>)}</div>
        <div className="kept tg-gap"><span>Who stores what</span><pre tabIndex={0} className="out">{`Station: ${shown(s.cls)}\nharbour: ${shown(s.harbour)}\npark:    ${shown(s.park)}`}</pre></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn quiet" onClick={() => choose(home)}>Start again</button>
        <Goals items={SHARE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Special methods: what does Python find? ---------- */
export type Special = "repr" | "str" | "eq" | "lt";
export type Specials = Record<Special, boolean>;
const SPECIAL_CODE: Record<Special, string> = {
  repr: '    def __repr__(self):\n        return f"Bike({self.number})"',
  str: '    def __str__(self):\n        return f"bike no. {self.number}"',
  eq: "    def __eq__(self, other):\n        return self.number == other.number",
  lt: "    def __lt__(self, other):\n        return self.number < other.number",
};
export const SPECIAL_LINES = ["print(Bike(7))", "print([Bike(7)])", "print(Bike(7) == Bike(7))", "print(Bike(7) in [Bike(12), Bike(7)])", "print(min([Bike(12), Bike(7)]).number)"] as const;
export const specialCode = (s: Specials) => `class Bike:\n    def __init__(self, number):\n        self.number = number${(["repr", "str", "eq", "lt"] as const).filter((k) => s[k]).map((k) => `\n\n${SPECIAL_CODE[k]}`).join("")}`;
export function specialRun(s: Specials): string[] {
  const plain = "<__main__.Bike object at 0x...>", repr = s.repr ? "Bike(7)" : plain, same = s.eq ? "True" : "False";
  return [s.str ? "bike no. 7" : repr, `[${repr}]`, same, same, s.lt ? "7" : "TypeError: '<' not supported between instances of 'Bike' and 'Bike'"];
}
const SPECIAL_GOALS = [["one", "Write one single method that makes both kinds of print readable."], ["split", "Let print(bike) look good, while the list still looks bad."], ["found", "Let in find the bike."], ["all", "Get five good answers with only three methods."]] as const;
export const specialGoals = (s: Specials) => [s.repr && !s.str && !s.eq && !s.lt && "one", s.str && !s.repr && "split", s.eq && "found", s.repr && s.eq && s.lt && !s.str && "all"];

export function SpecialLabPy() {
  const [s, setS] = useState<Specials>({ repr: false, str: false, eq: false, lt: false });
  const [won, setWon] = useState(new Set<string>());
  const out = specialRun(s);
  const flip = (k: Special) => {
    const next = { ...s, [k]: !s[k] };
    setS(next);
    setWon((w) => plus(w, specialGoals(next)));
  };
  return (
    <section className="box turn lab" aria-label="Which method does Python call?">
      <div className="head"><span>Which method does Python call?</span>{count(won, SPECIAL_GOALS)}</div>
      <div className="pad">
        <div className="tg-picks">{(["repr", "str", "eq", "lt"] as const).map((k) => <label key={k}><input type="checkbox" checked={s[k]} onChange={() => flip(k)} /> <code>__{k}__</code></label>)}</div>
        <pre tabIndex={0} className="codeview"><code>{specialCode(s)}</code></pre>
        <div className="kept tg-gap"><span>Each line, and what it shows</span><pre tabIndex={0} className="out">{SPECIAL_LINES.map((l, i) => `${l}\n    ${out[i]}`).join("\n")}</pre></div>
        <p className="lab-says" aria-live="polite">{`The class writes ${Object.values(s).filter(Boolean).length} of these methods. print(Bike(7)) shows ${out[0]}. ${s.eq ? "Equal numbers count as equal." : "Without __eq__, two objects are equal only if they are the same object."}`}</p>
        <Goals items={SPECIAL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Stored or worked out ---------- */
export type Keep = "stored" | "property";
export type FreeState = { bikes: number[]; stored: number };
export const FREE_LINES = ["park.dock(7)", "park.bikes.append(8)", "park.free = 99"] as const;
export type FreeLine = (typeof FREE_LINES)[number];
export const FREE_START: FreeState = { bikes: [], stored: 3 };
export const freeCode = (k: Keep) => `class Station:\n    def __init__(self):\n        self.places = 3\n        self.bikes = []\n${k === "stored" ? "        self.free = 3\n" : "\n    @property\n    def free(self):\n        return self.places - len(self.bikes)\n"}\n    def dock(self, number):\n        self.bikes.append(number)${k === "stored" ? "\n        self.free = self.free - 1" : ""}\n\n\npark = Station()`;
export const freeShown = (k: Keep, s: FreeState) => k === "stored" ? s.stored : 3 - s.bikes.length;
export function freeStep(k: Keep, s: FreeState, line: FreeLine): { state: FreeState; error?: string } {
  if (line === "park.dock(7)") return { state: { bikes: [...s.bikes, 7], stored: s.stored - 1 } };
  if (line === "park.bikes.append(8)") return { state: { ...s, bikes: [...s.bikes, 8] } };
  return k === "stored" ? { state: { ...s, stored: 99 } } : { state: s, error: "AttributeError: can't set attribute 'free'" };
}
const FREE_GOALS = [["stale", "Make park.free tell a lie."], ["99", "Give a station with 3 places 99 free ones."], ["true", "Go around dock, and park.free still tells the truth."], ["no", "Have Python refuse a line."]] as const;
export const freeGoals = (k: Keep, s: FreeState, line: FreeLine, error?: string) => {
  const free = freeShown(k, s);
  return [free !== 3 - s.bikes.length && "stale", free === 99 && "99", k === "property" && line === "park.bikes.append(8)" && "true", !!error && "no"];
};

export function FreshLabPy() {
  const [k, setK] = useState<Keep>("stored");
  const [s, setS] = useState(FREE_START);
  const [say, setSay] = useState("An empty station with 3 places. Choose a line of code.");
  const [won, setWon] = useState(new Set<string>());
  const choose = (x: Keep) => { setK(x); setS(FREE_START); setSay("An empty station with 3 places. Choose a line of code."); };
  const run = (line: FreeLine) => {
    const r = freeStep(k, s, line), free = freeShown(k, r.state), real = 3 - r.state.bikes.length;
    setS(r.state);
    setSay(r.error ? `${line} stops with ${r.error}` : `After ${line}, park.free says ${free}. Counted by hand, ${real} are free. ${free === real ? "That fits." : "One of the two is wrong."}`);
    setWon((w) => plus(w, freeGoals(k, r.state, line, r.error)));
  };
  return (
    <section className="box turn lab" aria-label="Stored, or worked out?">
      <div className="head"><span>Stored, or worked out?</span>{count(won, FREE_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="How free is kept"><button type="button" className="btn" aria-pressed={k === "stored"} onClick={() => choose("stored")}>free is stored</button><button type="button" className="btn" aria-pressed={k === "property"} onClick={() => choose("property")}>free is a property</button></div>
        <pre tabIndex={0} className="codeview"><code>{freeCode(k)}</code></pre>
        <div className="row tg-gap tg-code" role="group" aria-label="Lines of code">{FREE_LINES.map((l) => <button key={l} type="button" className="btn" disabled={s.bikes.length >= 3 && l !== "park.free = 99"} onClick={() => run(l)}>{l}</button>)}</div>
        <div className="kept tg-gap"><span>The station now</span><pre tabIndex={0} className="out">{`park.bikes  [${s.bikes.join(", ")}]\npark.free   ${freeShown(k, s)}`}</pre></div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn quiet" onClick={() => choose(k)}>Start again</button>
        <Goals items={FREE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The switches of a dataclass ---------- */
export const DATA_LINES = ['print(Trip("Park", 12))', 'print(Trip("Park", 12) == Trip("Park", 12))', "trip.minutes = 20\nprint(trip.minutes)", 'print(Trip("Park", 12) < Trip("Harbour", 30))', 'notes = {trip: "late"}\nprint(notes[Trip("Park", 12)])'] as const;
export const dataCode = (frozen: boolean, order: boolean) => `from dataclasses import dataclass\n\n\n@dataclass${frozen || order ? `(${[frozen && "frozen=True", order && "order=True"].filter(Boolean).join(", ")})` : ""}\nclass Trip:\n    start: str\n    minutes: int\n\n\ntrip = Trip("Park", 12)`;
export const dataRun = (frozen: boolean, order: boolean) => ["Trip(start='Park', minutes=12)", "True",
  frozen ? "FrozenInstanceError: cannot assign to field 'minutes'" : "20",
  order ? "False" : "TypeError: '<' not supported between instances of 'Trip' and 'Trip'",
  frozen ? "late" : "TypeError: unhashable type: 'Trip'"];
const DATA_GOALS = [["change", "Change the minutes of a trip."], ["key", "Use a trip as the key of a dictionary."], ["less", "Compare two trips with <, and explain the answer to yourself."], ["both", "Make trips that can be keys and can be sorted."]] as const;

export function DataSwitchesPy() {
  const [s, setS] = useState({ frozen: false, order: false });
  const [at, setAt] = useState<number | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const out = dataRun(s.frozen, s.order);
  const flip = (k: "frozen" | "order") => {
    const next = { ...s, [k]: !s[k] };
    setS(next);
    setAt(null);
    if (next.frozen && next.order) setWon((w) => plus(w, ["both"]));
  };
  const run = (i: number) => {
    setAt(i);
    setWon((w) => plus(w, [i === 2 && !s.frozen && "change", i === 4 && s.frozen && "key", i === 3 && s.order && "less"]));
  };
  return (
    <section className="box turn lab" aria-label="The switches of a dataclass">
      <div className="head"><span>The switches of a dataclass</span>{count(won, DATA_GOALS)}</div>
      <div className="pad">
        <div className="tg-picks">{(["frozen", "order"] as const).map((k) => <label key={k}><input type="checkbox" checked={s[k]} onChange={() => flip(k)} /> <code>{k}=True</code></label>)}</div>
        <pre tabIndex={0} className="codeview"><code>{dataCode(s.frozen, s.order)}</code></pre>
        <div className="row tg-gap" role="group" aria-label="Try it">{["Print a trip", "Compare with ==", "Change the minutes", "Compare with <", "Use it as a key"].map((t, i) => <button key={t} type="button" className="btn" aria-pressed={i === at} onClick={() => run(i)}>{t}</button>)}</div>
        {at !== null && <pre tabIndex={0} className="codeview tg-gap"><code>{DATA_LINES[at]}</code></pre>}
        <p className="lab-says" aria-live="polite">{at === null ? "Set the switches, then try something with a trip." : `Python shows: ${out[at]}`}</p>
        <Goals items={DATA_GOALS} won={won} />
      </div>
    </section>
  );
}
