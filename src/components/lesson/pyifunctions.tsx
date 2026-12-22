"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Functions as values". The rules are exported, so they can be tested. */

const plus = (won: Set<string>, ids: (string | false)[]) => new Set([...won, ...ids.filter((x): x is string => !!x)]);
const pyList = (items: readonly string[]) => items.map((x) => `'${x}'`);
const pyTuple = (items: readonly string[]) => `(${pyList(items).join(", ")}${items.length === 1 ? "," : ""})`;
const pyDict = (pairs: readonly (readonly [string, string])[]) => `{${pairs.map(([k, v]) => `'${k}': '${v}'`).join(", ")}}`;

/* ---------- *args and **kwargs: who gets which value ---------- */
export const PLACE_VALUES = ["Park", "4", "7"] as const;
export const NAMED_VALUES = [["unit", "kg"], ["driver", "Jo"], ["station", "Zoo"]] as const;
export const ARGS_DEF = `def report(station, *counts, unit="bikes", **notes):`;
export function callText(places: number, named: readonly string[]) {
  const parts = [...pyList(PLACE_VALUES.slice(0, places)), ...NAMED_VALUES.filter(([k]) => named.includes(k)).map(([k, v]) => `${k}='${v}'`)];
  return `report(${parts.join(", ")})`;
}
/** Where do the values of the call go? The same order of rules as in Python. */
export function bindCall(places: number, named: readonly string[]) {
  const given: readonly string[] = PLACE_VALUES.slice(0, places), extra = NAMED_VALUES.filter(([k]) => named.includes(k));
  if (places > 0 && named.includes("station")) return { error: "report() got multiple values for argument 'station'" };
  const station = places > 0 ? given[0] : extra.find(([k]) => k === "station")?.[1];
  if (station === undefined) return { error: "report() missing 1 required positional argument: 'station'" };
  return { station: `'${station}'`, counts: pyTuple(given.slice(1)), unit: `'${extra.find(([k]) => k === "unit")?.[1] ?? "bikes"}'`, notes: pyDict(extra.filter(([k]) => k === "driver")) };
}
const ARGS_GOALS = [["tuple", "Put two values into counts."], ["notes", "Make notes hold something while counts stays empty."], ["byname", "Give station by its name, without an error."], ["twice", "Give station two values at once."]] as const;
export function ArgsLabPy() {
  const [places, setPlaces] = useState(1);
  const [named, setNamed] = useState<string[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const r = bindCall(places, named);
  const change = (p: number, n: string[]) => {
    const b = bindCall(p, n);
    setPlaces(p); setNamed(n);
    setWon((w) => plus(w, [!b.error && p === 3 && "tuple", !b.error && p < 2 && n.includes("driver") && "notes", !b.error && p === 0 && "byname", p > 0 && n.includes("station") && "twice"]));
  };
  return (
    <section className="box turn lab" aria-label="Who gets which value?">
      <div className="head"><span>Who gets which value?</span>{count(won, ARGS_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="codeview"><code>{`  ${ARGS_DEF}\n      ...\n\n  ${callText(places, named)}`}</code></pre>
        <div className="row" role="group" aria-label="Values by position">{[0, 1, 2, 3].map((n) => <button key={n} type="button" className="btn" aria-pressed={n === places} onClick={() => change(n, named)}>{n} by position</button>)}</div>
        <div className="row" role="group" aria-label="Values by name">{NAMED_VALUES.map(([k, v]) => <button key={k} type="button" className="btn mono" aria-pressed={named.includes(k)} onClick={() => change(places, named.includes(k) ? named.filter((x) => x !== k) : [...named, k])}>{k}=&apos;{v}&apos;</button>)}</div>
        <div aria-live="polite">
          {r.error ? <pre tabIndex={0} className="out">TypeError: {r.error}</pre>
            : <pre tabIndex={0} className="out">{`station = ${r.station}\ncounts  = ${r.counts}\nunit    = ${r.unit}\nnotes   = ${r.notes}`}</pre>}
        </div>
        <Goals items={ARGS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Late binding: when is the name read? ---------- */
export const BUTTON_NAMES = ["Harbour", "Park", "Zoo"] as const;
export type Fix = "none" | "default" | "factory";
export const LATE_CODE: Record<Fix, string> = {
  none: `for station in ["Harbour", "Park", "Zoo"]:\n    def press():\n        return station\n    buttons.append(press)`,
  default: `for station in ["Harbour", "Park", "Zoo"]:\n    def press(station=station):\n        return station\n    buttons.append(press)`,
  factory: `def make(name):\n    def press():\n        return name\n    return press\n\nfor station in ["Harbour", "Park", "Zoo"]:\n    buttons.append(make(station))`,
};
/** What button i answers, if the loop has made `made` buttons so far. */
export const pressed = (fix: Fix, i: number, made: number) => BUTTON_NAMES[fix === "none" ? made - 1 : i];
const LATE_GOALS = [["right", "Without a repair, press a button that still gives its own station."], ["wrong", "Press a button that gives the wrong station."], ["fixed", "With a repair, press the first button after the loop and get Harbour."]] as const;
export function LateLabPy() {
  const [fix, setFix] = useState<Fix>("none");
  const [made, setMade] = useState(1);
  const [say, setSay] = useState("The loop has run once. Press the button, then let the loop go on.");
  const [won, setWon] = useState(new Set<string>());
  const press = (i: number) => {
    const got = pressed(fix, i, made), own = BUTTON_NAMES[i];
    setSay(got === own ? `Button ${i + 1} gives ${got}. ${fix === "none" ? `station still holds ${got} at this moment.` : "It has its own variable."}` : `Button ${i + 1} was made for ${own}, but gives ${got}: it reads station now, and station holds ${got}.`);
    setWon((w) => plus(w, [fix === "none" && got === own && "right", got !== own && "wrong", fix !== "none" && i === 0 && made === 3 && "fixed"]));
  };
  const restart = (f: Fix) => { setFix(f); setMade(1); setSay("The loop has run once. Press the button, then let the loop go on."); };
  return (
    <section className="box turn lab" aria-label="Which station does the button open?">
      <div className="head"><span>Which station does the button open?</span>{count(won, LATE_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose the program">{([["none", "No repair"], ["default", "Default value"], ["factory", "Factory function"]] as const).map(([f, t]) => <button key={f} type="button" aria-pressed={f === fix} onClick={() => restart(f)}>{t}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{LATE_CODE[fix]}</code></pre>
        <div className="row" role="group" aria-label="Buttons made so far">
          {BUTTON_NAMES.slice(0, made).map((n, i) => <button key={n} type="button" className="btn" onClick={() => press(i)}>Press button {i + 1}</button>)}
          <button type="button" className="btn quiet" disabled={made === 3} onClick={() => { setMade(made + 1); setSay(`Round ${made + 1}: station is now ${BUTTON_NAMES[made]}.`); }}>Next round of the loop</button>
        </div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={LATE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Decorators: which layer is outside? ---------- */
export type Deco = "logged" | "twice";
export const DECO_CODE: Record<Deco, string> = {
  logged: `def logged(func):\n    def wrapper():\n        print("start")\n        func()\n        print("stop")\n    return wrapper`,
  twice: `def twice(func):\n    def wrapper():\n        func()\n        func()\n    return wrapper`,
};
/** The lines that job() prints. The first name in `stack` stands on top, so it is the outer layer. */
export function runStack(stack: readonly Deco[]): string[] {
  if (!stack.length) return ["beep"];
  const inner = runStack(stack.slice(1));
  return stack[0] === "logged" ? ["start", ...inner, "stop"] : [...inner, ...inner];
}
const WRAP_GOALS = [["pair", "Print start and stop once, around two beeps."], ["each", "Print start and stop around every single beep."], ["four", "Get four beeps."]] as const;
export function WrapLabPy() {
  const [stack, setStack] = useState<Deco[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const out = runStack(stack);
  const change = (s: Deco[]) => {
    const o = runStack(s).join(" ");
    setStack(s);
    setWon((w) => plus(w, [o === "start beep beep stop" && "pair", o === "start beep stop start beep stop" && "each", o.split("beep").length === 5 && "four"]));
  };
  return (
    <section className="box turn lab" aria-label="Stack the decorators">
      <div className="head"><span>Stack the decorators</span>{count(won, WRAP_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="codeview"><code>{`${stack.map((d) => `@${d}\n`).join("")}def job():\n    print("beep")\n\njob()`}</code></pre>
        <div className="row" role="group" aria-label="Add a decorator on top">
          {(["logged", "twice"] as const).map((d) => <button key={d} type="button" className="btn" disabled={stack.length === 3} onClick={() => change([d, ...stack])}>Put @{d} on top</button>)}
          <button type="button" className="btn quiet" disabled={!stack.length} onClick={() => change([])}>Start again</button>
        </div>
        <pre tabIndex={0} className="out" aria-live="polite">{out.join("\n")}</pre>
        <details><summary>The two decorators</summary><pre tabIndex={0} className="codeview"><code>{`${DECO_CODE.logged}\n\n${DECO_CODE.twice}`}</code></pre></details>
        <Goals items={WRAP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- with: which lines run when something fails? ---------- */
export type FailAt = "nowhere" | "setup" | "block";
export function withCode(fail: FailAt, safe: boolean) {
  const bad = (at: FailAt, pad: string) => (fail === at ? `${pad}int("x")\n` : "");
  const middle = safe ? `    try:\n        yield\n    finally:\n        print("unlock")\n` : `    yield\n    print("unlock")\n`;
  return `from contextlib import contextmanager\n\n@contextmanager\ndef locked():\n    print("lock")\n${bad("setup", "    ")}${middle}\ntry:\n    with locked():\n        print("count")\n${bad("block", "        ")}        print("save")\nexcept ValueError:\n    print("failed")`;
}
export function withRun(fail: FailAt, safe: boolean) {
  if (fail === "setup") return ["lock", "failed"];
  if (fail === "nowhere") return ["lock", "count", "save", "unlock"];
  return ["lock", "count", ...(safe ? ["unlock"] : []), "failed"];
}
const WITH_GOALS = [["stuck", "Lock the station and never unlock it, with an error in the block."], ["safe", "Let the block fail, and still unlock."], ["never", "Find an error after which unlock is missing even with finally."]] as const;
export function WithLabPy() {
  const [fail, setFail] = useState<FailAt>("nowhere");
  const [safe, setSafe] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const out = withRun(fail, safe);
  const change = (f: FailAt, s: boolean) => {
    setFail(f); setSafe(s);
    setWon((w) => plus(w, [f === "block" && !s && "stuck", f === "block" && s && "safe", f === "setup" && s && "never"]));
  };
  return (
    <section className="box turn lab" aria-label="Where does it fail?">
      <div className="head"><span>Where does it fail?</span>{count(won, WITH_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Place of the error">{([["nowhere", "No error"], ["setup", "Error in the setup"], ["block", "Error in the block"]] as const).map(([f, t]) => <button key={f} type="button" className="btn" aria-pressed={f === fail} onClick={() => change(f, safe)}>{t}</button>)}</div>
        <div className="row"><button type="button" className="btn" aria-pressed={safe} onClick={() => change(fail, !safe)}>try and finally: {safe ? "on" : "off"}</button></div>
        <pre tabIndex={0} className="codeview"><code>{withCode(fail, safe)}</code></pre>
        <pre tabIndex={0} className="out" aria-live="polite">{out.join("\n")}</pre>
        <Goals items={WITH_GOALS} won={won} />
      </div>
    </section>
  );
}
