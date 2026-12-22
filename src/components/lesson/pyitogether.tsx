"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Python module "Classes that work together". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, goals: readonly (string | false | undefined)[]) => new Set([...won, ...goals.filter((x): x is string => !!x)]);

/* ---------- Inheritance: where does Python find the method? ---------- */
export type Own = "none" | "replace" | "extend";
export const FAMILY = ["Bike", "ElectricBike", "ElectricCargo"] as const;
/** `bike.price(minutes)` for FAMILY[cls], when the two child classes write `e` and `c`. */
export function searchPrice(cls: number, e: Own, c: Own, minutes = 10): { path: string[]; value: number } {
  const own: Own[] = ["replace", e, c];
  const path: string[] = [];
  let at = cls;
  while (own[at] === "none") path.push(FAMILY[at--]);
  path.push(FAMILY[at]);
  if (at === 0) return { path, value: minutes * 10 };
  if (own[at] === "replace") return { path, value: minutes * (at === 1 ? 30 : 40) };
  const up = searchPrice(at - 1, e, c, minutes);
  return { path: [...path, ...up.path], value: up.value + (at === 1 ? 100 : 50) };
}
export function familyCode(e: Own, c: Own) {
  const body = (mode: Own, rate: number, fee: number) => mode === "none" ? "    pass"
    : `    def price(self, minutes):\n        return ${mode === "replace" ? `minutes * ${rate}` : `super().price(minutes) + ${fee}`}`;
  return `class Bike:\n    def price(self, minutes):\n        return minutes * 10\n\n\nclass ElectricBike(Bike):\n${body(e, 30, 100)}\n\n\nclass ElectricCargo(ElectricBike):\n${body(c, 40, 50)}`;
}
const SEARCH_GOALS = [["top", "Let a child object run the price that Bike wrote."], ["three", "Make one call run the code of all three classes."], ["150", "Let 10 minutes on an ElectricCargo cost 150."], ["cut", "Use super() in ElectricCargo, and still never reach Bike."]] as const;
export const searchGoals = (cls: number, e: Own, c: Own) => {
  const r = searchPrice(cls, e, c);
  return [cls > 0 && e === "none" && c === "none" && r.path.at(-1) === "Bike" && "top",
    cls === 2 && e === "extend" && c === "extend" && "three", cls === 2 && r.value === 150 && "150", cls === 2 && c === "extend" && e === "replace" && "cut"];
};
const OWN_WORDS = [["none", "writes no price"], ["replace", "writes its own price"], ["extend", "adds to super().price"]] as const;

export function MethodSearchPy() {
  const [s, setS] = useState({ cls: 1, e: "none" as Own, c: "none" as Own });
  const [won, setWon] = useState(new Set<string>());
  const r = searchPrice(s.cls, s.e, s.c);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part };
    setS(next);
    setWon((w) => plus(w, searchGoals(next.cls, next.e, next.c)));
  };
  const pick = (label: string, value: Own, key: "e" | "c") => (
    <label>{label} <select className="tg-pick" value={value} onChange={(ev) => change({ [key]: ev.target.value as Own })}>{OWN_WORDS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>
  );
  return (
    <section className="box turn lab" aria-label="Where does Python find it?">
      <div className="head"><span>Where does Python find it?</span>{count(won, SEARCH_GOALS)}</div>
      <div className="pad">
        <div className="tg-picks">{pick("ElectricBike", s.e, "e")}{pick("ElectricCargo", s.c, "c")}</div>
        <pre tabIndex={0} className="codeview"><code>{`${familyCode(s.e, s.c)}\n\n\nbike = ${FAMILY[s.cls]}()\nprint(bike.price(10))`}</code></pre>
        <div className="row tg-gap" role="group" aria-label="Class of the object">{FAMILY.map((f, i) => <button key={f} type="button" className="btn" aria-pressed={i === s.cls} onClick={() => change({ cls: i })}>{f}()</button>)}</div>
        <p className="lab-says" aria-live="polite">Python looks in: {r.path.join(", then ")}. It prints {r.value}.</p>
        <Goals items={SEARCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Is a list, or has a list ---------- */
export type Design = "is" | "has";
export type StationOp = { kind: "dock" | "append" | "first"; n: number };
export const STATION_OPS: readonly StationOp[] = [{ kind: "dock", n: 7 }, { kind: "dock", n: 8 }, { kind: "dock", n: 9 }, { kind: "dock", n: 10 }, { kind: "append", n: 7 }, { kind: "append", n: 8 }, { kind: "first", n: 8 }];
export const opLine = (o: StationOp) => o.kind === "first" ? `station[0] = ${o.n}` : `station.${o.kind}(${o.n})`;
/** One line of code against a station with 3 docks. `error` is the last line of Python's message. */
export function stationStep(design: Design, bikes: readonly number[], o: StationOp): { bikes: number[]; error?: string } {
  const same = [...bikes];
  if (o.kind === "dock") {
    if (bikes.includes(o.n)) return { bikes: same, error: "ValueError: already here" };
    if (bikes.length >= 3) return { bikes: same, error: "ValueError: station full" };
    return { bikes: [...bikes, o.n] };
  }
  if (design === "has") return { bikes: same, error: o.kind === "append" ? "AttributeError: 'Station' object has no attribute 'append'" : "TypeError: 'Station' object does not support item assignment" };
  if (o.kind === "append") return { bikes: [...bikes, o.n] };
  if (!bikes.length) return { bikes: same, error: "IndexError: list assignment index out of range" };
  return { bikes: [o.n, ...bikes.slice(1)] };
}
export function stationCode(design: Design) {
  const list = design === "is" ? "self" : "self.bikes";
  return `class Station${design === "is" ? "(list)" : ""}:\n${design === "has" ? "    def __init__(self):\n        self.bikes = []\n\n" : ""}    def dock(self, number):\n        if number in ${list}:\n            raise ValueError("already here")\n        if len(${list}) >= 3:\n            raise ValueError("station full")\n        ${list}.append(number)`;
}
const STATION_GOALS = [["refused", "Make dock refuse a bike."], ["over", "Get four bikes into the three docks."], ["twice", "Get one bike number into the station twice."], ["shut", "Try to go around dock, and be stopped."]] as const;
export const stationGoals = (design: Design, o: StationOp, r: { bikes: number[]; error?: string }) => [
  o.kind === "dock" && !!r.error && "refused", r.bikes.length > 3 && "over", new Set(r.bikes).size < r.bikes.length && "twice", design === "has" && o.kind !== "dock" && "shut"];

export function HasOrIsPy() {
  const [design, setDesign] = useState<Design>("is");
  const [s, setS] = useState({ bikes: [] as number[], say: "The station is empty. It has 3 docks. Choose a line of code." });
  const [won, setWon] = useState(new Set<string>());
  const run = (o: StationOp) => {
    const r = stationStep(design, s.bikes, o);
    setS({ bikes: r.bikes, say: r.error ? `${opLine(o)} stops with ${r.error}` : `${opLine(o)} ran without a message.` });
    setWon((w) => plus(w, stationGoals(design, o, r)));
  };
  const choose = (d: Design) => { setDesign(d); setS({ bikes: [], say: "A new, empty station. Choose a line of code." }); };
  return (
    <section className="box turn lab" aria-label="Is a list, or has a list">
      <div className="head"><span>Is a list, or has a list</span>{count(won, STATION_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Design"><button type="button" className="btn" aria-pressed={design === "is"} onClick={() => choose("is")}>A station is a list</button><button type="button" className="btn" aria-pressed={design === "has"} onClick={() => choose("has")}>A station has a list</button></div>
        <pre tabIndex={0} className="codeview"><code>{stationCode(design)}</code></pre>
        <div className="kept"><span>Bikes in the station</span><pre tabIndex={0} className="out">[{s.bikes.join(", ")}]</pre></div>
        <div className="row tg-gap tg-code" role="group" aria-label="Lines of code">{STATION_OPS.map((o) => <button key={opLine(o)} type="button" className="btn" onClick={() => run(o)}>{opLine(o)}</button>)}</div>
        <p className="lab-says" aria-live="polite">{s.say}</p>
        <button type="button" className="btn quiet" onClick={() => choose(design)}>Empty the station</button>
        <Goals items={STATION_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Promises: when does a missing method show? ---------- */
export function promiseCode(abc: boolean, price: boolean, label: boolean) {
  const parent = abc
    ? "from abc import ABC, abstractmethod\n\n\nclass Vehicle(ABC):\n    @abstractmethod\n    def label(self):\n        pass\n\n    @abstractmethod\n    def price(self, minutes):\n        pass"
    : "class Vehicle:\n    pass";
  const methods = [label && '    def label(self):\n        return "scooter"', price && "    def price(self, minutes):\n        return minutes * 20"].filter(Boolean).join("\n\n");
  return `${parent}\n\n\nclass Scooter(Vehicle):\n${methods || "    pass"}\n\n\nscooter = Scooter()\nprint(scooter.label())\nprint(scooter.price(10))`;
}
export function promiseRun(abc: boolean, price: boolean, label: boolean): { out: string[]; error?: string; when: "never" | "making" | "calling" } {
  const missing = [!label && "label", !price && "price"].filter((x): x is string => !!x);
  if (abc && missing.length) return { out: [], error: `TypeError: Can't instantiate abstract class Scooter with abstract method${missing.length > 1 ? "s" : ""} ${missing.join(", ")}`, when: "making" };
  const out: string[] = [];
  const no = (m: string) => ({ out, error: `AttributeError: 'Scooter' object has no attribute '${m}'`, when: "calling" as const });
  if (!label) return no("label");
  out.push("scooter");
  if (!price) return no("price");
  out.push("200");
  return { out, when: "never" };
}
const PROMISE_GOALS = [["free", "Run to the end without any promise in the parent."], ["half", "Let the program print one line, and then crash."], ["early", "Have the mistake found before anything is printed, when the object is made."], ["kept", "Keep both promises of the abstract class."]] as const;
export const promiseGoals = (abc: boolean, price: boolean, label: boolean) => {
  const r = promiseRun(abc, price, label);
  return [!abc && r.when === "never" && "free", r.when === "calling" && r.out.length === 1 && "half", r.when === "making" && "early", abc && r.when === "never" && "kept"];
};

export function PromisePy() {
  const [s, setS] = useState({ abc: false, price: true, label: true });
  const [won, setWon] = useState(new Set<string>());
  const r = promiseRun(s.abc, s.price, s.label);
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part };
    setS(next);
    setWon((w) => plus(w, promiseGoals(next.abc, next.price, next.label)));
  };
  const box = (text: string, key: "abc" | "price" | "label") => <label><input type="checkbox" checked={s[key]} onChange={(e) => change({ [key]: e.target.checked })} /> {text}</label>;
  return (
    <section className="box turn lab" aria-label="Who notices the gap?">
      <div className="head"><span>Who notices the gap?</span>{count(won, PROMISE_GOALS)}</div>
      <div className="pad">
        <div className="tg-picks">{box("Vehicle is an abstract class", "abc")}{box("Scooter writes label", "label")}{box("Scooter writes price", "price")}</div>
        <pre tabIndex={0} className="codeview"><code>{promiseCode(s.abc, s.price, s.label)}</code></pre>
        <div className="kept"><span>On the screen</span><pre tabIndex={0} className="out">{[...r.out, r.error].filter(Boolean).join("\n")}</pre></div>
        <p className="lab-says" aria-live="polite">{r.when === "never" ? "The program runs to the end." : r.when === "making" ? "It stops at Scooter(). No object is made, and nothing is printed." : `It stops at the call of the missing method, after ${r.out.length} printed ${r.out.length === 1 ? "line" : "lines"}.`}</p>
        <Goals items={PROMISE_GOALS} won={won} />
      </div>
    </section>
  );
}
