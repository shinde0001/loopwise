"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Intermediate module "Inheritance". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };

/* ---------- Inheritance: who may touch guests_? ---------- */
export const ACCESS = ["public", "protected", "private"] as const;
export const PLACES = ["car", "derived", "main"] as const;
export interface Access { access: (typeof ACCESS)[number]; place: (typeof PLACES)[number]; kind: "public" | "private" }
const PLACE_NAMES: Record<Access["place"], string> = { car: "a function of Car", derived: "a function of GoodsCar", main: "main" };
export const accessProgram = (a: Access) => ["#include <iostream>", "", "class Car {", `${a.access}:`, "    int guests_ = 2;", "", "public:",
  ...(a.place === "car" ? ["    void empty() { guests_ = 0; }"] : []), "    int guests() const { return guests_; }", "};", "",
  `class GoodsCar : ${a.kind} Car {`, "public:", ...(a.place === "car" ? ["    void unload_all() { empty(); }"] : a.place === "derived" ? ["    void unload_all() { guests_ = 0; }"] : []),
  "    int count() const { return guests(); }", "};", "", "int main() {", "    GoodsCar g;", a.place === "main" ? "    g.guests_ = 0;" : "    g.unload_all();",
  '    std::cout << g.count() << "\\n";', "    return 0;", "}"].join("\n");
/** "ok" when it compiles, otherwise the word that g++ uses in its message. */
export function accessResult({ access, place, kind }: Access): "ok" | "private" | "protected" | "inaccessible" {
  if (place === "car") return "ok";
  if (place === "derived") return access === "private" ? "private" : "ok";
  if (access !== "public") return access;
  return kind === "public" ? "ok" : "inaccessible";
}
const ACCESS_SAY: Record<ReturnType<typeof accessResult>, string> = {
  ok: "", private: "Only the functions of Car may use a private member. GoodsCar is another class, even though it contains a Car part.",
  protected: "protected opens the member for Car and its derived classes. main is neither.",
  inaccessible: "guests_ is public in Car, but GoodsCar inherits privately. For everybody outside, the whole Car part of a GoodsCar is hidden now.",
};
const ACCESS_GOALS = [["derived", "Let GoodsCar change guests_ by name."], ["main", "Change guests_ directly from main."], ["safe", "Empty the car while guests_ stays private."], ["family", "Find the setting in which GoodsCar may change guests_, but main may not."], ["hidden", "Let main fail although guests_ is public."]] as const;
export function TouchLabCpp() {
  const [a, setA] = useState<Access>({ access: "private", place: "derived", kind: "public" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Access>) => {
    const n = { ...a, ...part }, r = accessResult(n);
    setA(n);
    if (r === "ok") add(setWon, n.place === "derived" ? "derived" : n.place === "main" ? "main" : n.access === "private" ? "safe" : null);
    if (r === "ok" && n.place === "derived" && n.access === "protected") add(setWon, "family");
    if (r === "inaccessible") add(setWon, "hidden");
  };
  const r = accessResult(a);
  return (
    <section className="box turn lab wide" aria-label="Who may touch guests_?">
      <div className="head"><span>Who may touch guests_?</span>{count(won, ACCESS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose how Car protects its member, and where the line guests_ = 0 stands. Say before each change whether the compiler accepts it.</p>
        <div className="settings">
          <label>guests_ in Car is <select className="mono" value={a.access} onChange={(e) => change({ access: e.target.value as Access["access"] })}>{ACCESS.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>guests_ = 0 stands in <select value={a.place} onChange={(e) => change({ place: e.target.value as Access["place"] })}>{PLACES.map((x) => <option key={x} value={x}>{PLACE_NAMES[x]}</option>)}</select></label>
        </div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={a.kind === "private"} onClick={() => change({ kind: a.kind === "public" ? "private" : "public" })}>Inheritance: class GoodsCar : {a.kind} Car</button></div>
        <div className="cif-gap"><CodeView code={accessProgram(a)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>Compiler</span><Flap text={r === "ok" ? "accepts" : "refuses"} /></div><div><span>On the screen</span><Flap text={r === "ok" ? "0" : "no program"} /></div></div>
        <p className="lab-says" aria-live="polite">{r !== "ok" ? `g++: '${"int Car::guests_"}' is ${r} within this context. ${ACCESS_SAY[r]}`
          : a.place === "car" ? `Car changes its own member, so every word is allowed. GoodsCar only calls the public function empty().${a.access === "private" ? " This is the safe way: the rule stays inside Car." : ""}`
          : a.place === "derived" ? (a.access === "protected" ? "The family may: GoodsCar changes guests_ directly. Every class that inherits from Car later may do the same, so Car can no longer guard the number alone." : "With public, every line of the program may change guests_. The rule of Car protects nothing.")
          : "main changes the member of a car from outside. With a public member, nothing can stop it, and no rule of Car runs."}</p>
        <Goals items={ACCESS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- virtual: which label runs? ---------- */
export const DERIVED = {
  none: ["no label of its own", null],
  override: ["label() const override", "    std::string label() const override { return \"Goods car\"; }"],
  plain: ["label() const, without override", "    std::string label() const { return \"Goods car\"; }"],
  noconst: ["label(), without const and override", "    std::string label() { return \"Goods car\"; }"],
  wrong: ["label() override, without const", "    std::string label() override { return \"Goods car\"; }"],
} as const;
export type Derived = keyof typeof DERIVED;
export const VCALLS = {
  object: ["the object itself", ["    GoodsCar g;", "    std::cout << g.label() << \"\\n\";"]],
  ref: ["a const Car&", ["    GoodsCar g;", "    const Car& c = g;", "    std::cout << c.label() << \"\\n\";"]],
  copy: ["a copy as a Car", ["    GoodsCar g;", "    Car copy = g;", "    std::cout << copy.label() << \"\\n\";"]],
  owner: ["a std::unique_ptr<Car>", ["    std::unique_ptr<Car> p = std::make_unique<GoodsCar>();", "    std::cout << p->label() << \"\\n\";"]],
} as const;
export type VCall = keyof typeof VCALLS;
export interface Dispatch { virt: boolean; derived: Derived; call: VCall }
export const dispatchProgram = (d: Dispatch) => ["#include <iostream>", "#include <memory>", "#include <string>", "", "class Car {", "public:", "    virtual ~Car() = default;",
  `    ${d.virt ? "virtual " : ""}std::string label() const { return "Car"; }`, "};", "", "class GoodsCar : public Car {", "public:", ...(DERIVED[d.derived][1] ? [DERIVED[d.derived][1]!] : []), "};", "",
  "int main() {", ...VCALLS[d.call][1], "    return 0;", "}"].join("\n");
/** What the program prints, or "refused" when the compiler stops it. */
export function dispatch({ virt, derived, call }: Dispatch): "Car" | "Goods car" | "refused" {
  if (derived === "wrong" || (derived === "override" && !virt)) return "refused";
  if (derived === "none" || call === "copy") return "Car";
  if (call === "object") return "Goods car";
  return virt && derived !== "noconst" ? "Goods car" : "Car";
}
const DISPATCH_GOALS = [["virtual", "Print Goods car through the std::unique_ptr<Car>."], ["slice", "Print Car, although virtual and override are both there."], ["silent", "Print Car through a const Car&, although the base is virtual and GoodsCar has a label: no error, no warning."], ["guard", "Let override catch a mistake."], ["object", "Print Goods car without virtual."]] as const;
export function DispatchLabCpp() {
  const [d, setD] = useState<Dispatch>({ virt: false, derived: "plain", call: "ref" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Dispatch>) => {
    const n = { ...d, ...part }, r = dispatch(n);
    setD(n);
    if (r === "refused") add(setWon, "guard");
    if (r === "Goods car" && n.call === "owner") add(setWon, "virtual");
    if (r === "Car" && n.virt && n.derived === "override") add(setWon, "slice");
    if (r === "Car" && n.virt && n.derived === "noconst" && n.call === "ref") add(setWon, "silent");
    if (r === "Goods car" && !n.virt) add(setWon, "object");
  };
  const r = dispatch(d);
  return (
    <section className="box turn lab wide" aria-label="Which label runs?">
      <div className="head"><span>Which label runs?</span>{count(won, DISPATCH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Car says Car, GoodsCar may say Goods car. Choose the three parts, and say the word on the screen before you look.</p>
        <div className="settings">
          <label>GoodsCar writes <select className="mono" value={d.derived} onChange={(e) => change({ derived: e.target.value as Derived })}>{(Object.keys(DERIVED) as Derived[]).map((x) => <option key={x} value={x}>{DERIVED[x][0]}</option>)}</select></label>
          <label>main calls it through <select value={d.call} onChange={(e) => change({ call: e.target.value as VCall })}>{(Object.keys(VCALLS) as VCall[]).map((x) => <option key={x} value={x}>{VCALLS[x][0]}</option>)}</select></label>
        </div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={d.virt} onClick={() => change({ virt: !d.virt })}>virtual in Car: {d.virt ? "yes" : "no"}</button></div>
        <div className="cif-gap"><CodeView code={dispatchProgram(d)} language="cpp" label="Your program" /></div>
        <div className="kept cif-gap"><span>On the screen</span><Flap text={r === "refused" ? "no program" : r} /></div>
        <p className="lab-says" aria-live="polite">{r === "refused" ? `g++: marked 'override', but does not override. ${d.virt ? "The label of Car is const, this one is not: a different function. override noticed it." : "Without virtual in Car, there is nothing to replace, and override says so."}`
          : d.derived === "none" ? "GoodsCar has no label of its own, so every call finds the one of Car."
          : d.call === "copy" ? "The copy is a real Car. Only the Car part of the goods car was copied into it, so it is no goods car any more. virtual cannot help here."
          : d.call === "object" ? "The compiler sees a GoodsCar, so it calls the label of GoodsCar. This works without virtual."
          : !d.virt ? "The compiler sees a Car and picks the label of Car, before the program runs. It does not ask which object is really there."
          : d.derived === "noconst" ? "No error and no warning, and still the wrong word. Without const, this is a new function that only hides the one of Car. override would have caught it."
          : `virtual makes the call ask the object when the program runs. The object is a goods car.${d.derived === "plain" ? " It works, but write override: then the compiler checks that this really replaces the label of Car." : ""}`}</p>
        <Goals items={DISPATCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Abstract classes: keep every promise ---------- */
export const SEATS = { const: ["int seats() const override", "    int seats() const override { return 4; }"], noconst: ["int seats() override, without const", "    int seats() override { return 4; }"], missing: ["no seats()", null] } as const;
export type SeatsWay = keyof typeof SEATS;
export const MAKE_OBJECT = { base: ["Car c;", ["    Car c;", "    show(c);"]], derived: ["RescueCar r;", ["    RescueCar r;", "    show(r);"]], owner: ["std::make_unique<RescueCar>()", ["    std::unique_ptr<Car> p = std::make_unique<RescueCar>();", "    show(*p);"]] } as const;
export type MakeObject = keyof typeof MAKE_OBJECT;
export interface Contract { name: boolean; seats: SeatsWay; make: MakeObject }
export const contractProgram = (c: Contract) => ["#include <iostream>", "#include <memory>", "#include <string>", "", "class Car {", "public:", "    virtual ~Car() = default;",
  "    virtual std::string name() const = 0;", "    virtual int seats() const = 0;", "};", "", "class RescueCar : public Car {", "public:",
  ...(c.name ? ["    std::string name() const override { return \"Rescue\"; }"] : []), ...(SEATS[c.seats][1] ? [SEATS[c.seats][1]!] : []), "};", "",
  "void show(const Car& car) {", "    std::cout << car.name() << \" \" << car.seats() << \"\\n\";", "}", "", "int main() {", ...MAKE_OBJECT[c.make][1], "    return 0;", "}"].join("\n");
/** What happens: the screen, or the first complaint of the compiler. */
export function contract({ name, seats, make }: Contract): "Rescue 4" | "override" | "abstract Car" | "abstract RescueCar" {
  if (seats === "noconst") return "override";
  if (make === "base") return "abstract Car";
  return name && seats === "const" ? "Rescue 4" : "abstract RescueCar";
}
const CONTRACT_GOALS = [["works", "Show the rescue car through the std::unique_ptr<Car>."], ["base", "Try to make an object of the contract itself."], ["half", "Keep only one of the two promises, and make a RescueCar."], ["const", "Let override find a promise that is kept with the wrong words."]] as const;
export function ContractLabCpp() {
  const [c, setC] = useState<Contract>({ name: true, seats: "missing", make: "derived" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Contract>) => {
    const n = { ...c, ...part }, r = contract(n);
    setC(n);
    add(setWon, r === "override" ? "const" : r === "abstract Car" ? "base" : r === "abstract RescueCar" && (n.name || n.seats === "const") ? "half" : r === "Rescue 4" && n.make === "owner" ? "works" : null);
  };
  const r = contract(c);
  return (
    <section className="box turn lab wide" aria-label="Keep every promise">
      <div className="head"><span>Keep every promise</span>{count(won, CONTRACT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Car promises two functions and writes neither. Decide what RescueCar writes, and what main makes.</p>
        <div className="settings">
          <label>seats in RescueCar <select className="mono" value={c.seats} onChange={(e) => change({ seats: e.target.value as SeatsWay })}>{(Object.keys(SEATS) as SeatsWay[]).map((x) => <option key={x} value={x}>{SEATS[x][0]}</option>)}</select></label>
          <label>main makes <select className="mono" value={c.make} onChange={(e) => change({ make: e.target.value as MakeObject })}>{(Object.keys(MAKE_OBJECT) as MakeObject[]).map((x) => <option key={x} value={x}>{MAKE_OBJECT[x][0]}</option>)}</select></label>
        </div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={c.name} onClick={() => change({ name: !c.name })}>RescueCar writes name(): {c.name ? "yes" : "no"}</button></div>
        <div className="cif-gap"><CodeView code={contractProgram(c)} language="cpp" label="Your program" /></div>
        <div className="two-places cif-gap"><div><span>Compiler</span><Flap text={r === "Rescue 4" ? "accepts" : "refuses"} /></div><div><span>On the screen</span><Flap text={r === "Rescue 4" ? r : "no program"} /></div></div>
        <p className="lab-says" aria-live="polite">{r === "override" ? "seats() without const is another function. It replaces nothing, and override says so before anything else."
          : r === "abstract Car" ? "Car is a contract: a list of promises without bodies. There can be no object of it, only of a class that keeps every promise."
          : r === "abstract RescueCar" ? `RescueCar still has a promise without a body: ${!c.name && c.seats !== "const" ? "both of them" : !c.name ? "name()" : "seats()"}. So it is abstract too, and the compiler refuses the object, wherever it is made.`
          : c.make === "owner" ? "The owner has the type std::unique_ptr<Car>, the object is a RescueCar. show only knows the contract, and still gets the right answers." : "Every promise is kept, so RescueCar can have objects. show takes it as a const Car&."}</p>
        <Goals items={CONTRACT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Composition: is a, has a, or only a state? ---------- */
export type Bond = "is" | "has" | "state";
export const PAIRS: readonly { a: string; b: string; bond: Bond; why: string }[] = [
  { a: "A goods car", b: "a car", bond: "is", why: "It boards guests by the same rule, and adds a load. Everything that works for a car works for it." },
  { a: "A car", b: "a door", bond: "has", why: "A car is not a kind of door. It has two of them, each with its own state." },
  { a: "A car", b: "out of service", bond: "state", why: "The same car is in service tomorrow. A type cannot change, a member can: an enum class or a bool." },
  { a: "A heated car", b: "a heater", bond: "has", why: "The heater is a part. With a member, any kind of car can get one, and nothing must be copied." },
  { a: "A timetable", b: "a list of departures", bond: "has", why: "A timetable keeps its list private and guards its rules, such as the order of the times. Inheriting from std::vector would let everybody change the list." },
  { a: "A rescue car", b: "a car", bond: "is", why: "It is a car with stretchers, and it keeps every rule of a car." },
  { a: "A car", b: "in night mode", bond: "state", why: "Night mode comes and goes every day. That is a value, not a new kind of car." },
  { a: "A station", b: "a car", bond: "has", why: "A station has cars, waiting at it. A station cannot board guests into seats." },
];
export const BOND_NAMES: Record<Bond, string> = { is: "is a: inherit", has: "has a: a member", state: "only a state: a value" };
export const bondsRight = (chosen: readonly (Bond | null)[]) => PAIRS.filter((p, i) => chosen[i] === p.bond).length;
const BOND_GOALS = [["is", "Find both pairs that are really is a."], ["has", "Find all four parts and contents."], ["state", "Find both states that are no type at all."], ["all", "Sort all eight correctly."]] as const;
export function BondLabCpp() {
  const [chosen, setChosen] = useState<(Bond | null)[]>(PAIRS.map(() => null));
  const [last, setLast] = useState<number | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const pick = (i: number, bond: Bond) => {
    const n = chosen.map((c, j) => (j === i ? bond : c));
    setChosen(n); setLast(i);
    for (const b of ["is", "has", "state"] as const) if (PAIRS.every((p, j) => p.bond !== b || n[j] === b)) add(setWon, b);
    if (bondsRight(n) === PAIRS.length) add(setWon, "all");
  };
  const p = last === null ? null : PAIRS[last];
  return (
    <section className="box turn lab wide" aria-label="Is a, has a, or only a state?">
      <div className="head"><span>Is a, has a, or only a state?</span>{count(won, BOND_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">For each pair, choose how the first one should be built. Read the sentence aloud: does it stay true for the whole life of the object?</p>
        {PAIRS.map((x, i) => (
          <div key={x.a + x.b} className="row cif-gap" role="group" aria-label={`${x.a} and ${x.b}`}>
            <span>{x.a} … {x.b}</span>
            {(["is", "has", "state"] as const).map((b) => <button key={b} type="button" className="btn" aria-pressed={chosen[i] === b} onClick={() => pick(i, b)}>{BOND_NAMES[b]}</button>)}
          </div>
        ))}
        <div className="kept cif-gap"><span>Right</span><Flap text={`${bondsRight(chosen)} of ${PAIRS.length}`} /></div>
        <p className="lab-says" aria-live="polite">{!p || last === null ? "Start with any pair." : chosen[last] === p.bond ? `Right. ${p.why}` : `Not quite: ${p.a.toLowerCase()} and ${p.b}. Try the sentence "${p.a} is ${p.b.startsWith("a ") ? p.b : `always ${p.b}`}" and ask whether it is true for every one, every day.`}</p>
        <Goals items={BOND_GOALS} won={won} />
      </div>
    </section>
  );
}
