"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for "What AI is" and "Setup" of Python AI & Real Work. The calculations are exported, so they can be tested against real Python. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Lesson 1: the cut ---------- */
export type Day = { x: number; y: number };
/** Eight days: hundreds of riders (x) and 1 if an extra box was needed (y). */
export const DAYS: readonly Day[] = [[5, 0], [7, 0], [6, 0], [8, 0], [12, 1], [11, 1], [14, 1], [12, 1]].map(([x, y]) => ({ x, y }));
/** A busy day that still needed no extra box. */
export const ODD_DAY: Day = { x: 13, y: 0 };
export const predictCut = (x: number, cut: number) => (x >= cut ? 1 : 0);
export const mistakesOf = (list: readonly Day[], cut: number) => list.filter((d) => predictCut(d.x, cut) !== d.y).length;
/** The first cut from 1 to 25 with the fewest mistakes, as learn() in the lesson. */
export function learnCut(list: readonly Day[]) {
  let best = 1;
  for (let cut = 2; cut <= 25; cut++) if (mistakesOf(list, cut) < mistakesOf(list, best)) best = cut;
  return best;
}
const CUT_GOALS = [["hand", "Move the cut to 12, the number Sam guessed, and find its mistake."], ["zero", "Find a cut without mistakes by hand."], ["learn", "Let the program find the cut."], ["odd", "Add the odd day, let the program learn again, and see that a mistake stays."]] as const;
export function CutLabAi() {
  const [cut, setCut] = useState(5);
  const [odd, setOdd] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const list = odd ? [...DAYS, ODD_DAY] : DAYS;
  const wrong = mistakesOf(list, cut);
  const move = (c: number) => { setCut(c); add(setWon, [c === 12 && !odd && "hand", mistakesOf(list, c) === 0 && "zero"]); };
  const learn = () => { setCut(learnCut(list)); add(setWon, ["learn", odd && "odd"]); };
  return (
    <section className="box turn lab" aria-label="Cut lab">
      <div className="head"><span>Find the cut</span>{count(won, CUT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">At the cut or above it, the rule says 1: order an extra box. Below the cut, it says 0. Days where the rule is wrong are marked.</p>
        <label>Cut <input type="range" min={1} max={16} value={cut} aria-valuetext={`cut ${cut}, ${wrong} wrong`} onChange={(e) => move(Number(e.target.value))} style={{ width: "min(60vw, 18rem)" }} /> <strong>{cut}</strong></label>
        <ul style={{ listStyle: "none", margin: "0.9rem 0", padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }} aria-label="Days">
          {list.map((d, i) => {
            const p = predictCut(d.x, cut), bad = p !== d.y;
            return (
              <li key={i} style={{ margin: 0, padding: "0.4rem 0.6rem", borderRadius: 4, border: `2px solid var(${bad ? "--bad" : "--line"})`, background: `var(${bad ? "--bad-wash" : "--good-wash"})`, color: "var(--ink)" }}>
                <strong>{d.x} hundred</strong><br />y = {d.y}<br />p = {p} {bad ? "(wrong)" : ""}
              </li>
            );
          })}
        </ul>
        <div className="row">
          <button type="button" className="btn main" onClick={learn}>Learn from the examples</button>
          <button type="button" className="btn" aria-pressed={odd} onClick={() => setOdd(!odd)}>{odd ? "Remove the odd day" : "Add a day with 13 hundred riders and no extra box"}</button>
        </div>
        <p className="lab-says" aria-live="polite">Cut {cut}: {wrong} of {list.length} wrong. {odd && wrong === mistakesOf(list, learnCut(list)) ? "This is the best that a single cut can do here. The rule has only one number, and these examples need more." : wrong === 0 ? "This cut fits all the examples." : "Try another cut."}</p>
        <Goals items={CUT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 2: a score is not a decision ---------- */
export const SCORES = [97, 3, 55, 91, 12, 48, 99, 8, 72, 5] as const;
/** 1 if the message is really spam. */
export const REALLY_SPAM = [1, 0, 1, 0, 0, 0, 1, 0, 1, 0] as const;
export type Place = "spam" | "inbox" | "person";
export const routeOf = (score: number, high: number, low: number): Place => (score >= high ? "spam" : score <= low ? "inbox" : "person");
/** How many messages go to each place, and how many of the sure decisions are wrong. */
export function routeCounts(high: number, low: number) {
  const out = { spam: 0, inbox: 0, person: 0, wrong: 0 };
  SCORES.forEach((s, i) => {
    const place = routeOf(s, high, low);
    out[place]++;
    if ((place === "spam" && REALLY_SPAM[i] === 0) || (place === "inbox" && REALLY_SPAM[i] === 1)) out.wrong++;
  });
  return out;
}
const ROUTE_GOALS = [["setting", "Set the high border to 90 and the low border to 10."], ["clean", "Find borders where no message is decided wrongly, and a person still reads at most 5."], ["nobody", "Make a person read nothing."], ["cost", "With nobody reading, find a setting where the program makes a wrong decision."]] as const;
export function RouteLabAi() {
  const [high, setHigh] = useState(70);
  const [low, setLow] = useState(30);
  const [won, setWon] = useState(new Set<string>());
  const c = routeCounts(high, low);
  const change = (h: number, l: number) => {
    setHigh(h); setLow(l);
    const n = routeCounts(h, l);
    add(setWon, [h === 90 && l === 10 && "setting", n.wrong === 0 && n.person <= 5 && "clean", n.person === 0 && "nobody", n.person === 0 && n.wrong > 0 && "cost"]);
  };
  const colour: Record<Place, string> = { spam: "--bad-wash", inbox: "--good-wash", person: "--panel" };
  return (
    <section className="box turn lab" aria-label="Border lab">
      <div className="head"><span>Move the borders</span>{count(won, ROUTE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Ten messages, each with a score from a spam model. At the high border or above: spam folder. At the low border or below: inbox. In between: a person reads it.</p>
        <label>High border <input type="range" min={51} max={100} value={high} aria-valuetext={`high border ${high}`} onChange={(e) => change(Number(e.target.value), low)} style={{ width: "min(60vw, 18rem)" }} /> <strong>{high}</strong></label>
        <br />
        <label>Low border <input type="range" min={0} max={50} value={low} aria-valuetext={`low border ${low}`} onChange={(e) => change(high, Number(e.target.value))} style={{ width: "min(60vw, 18rem)" }} /> <strong>{low}</strong></label>
        <ul style={{ listStyle: "none", margin: "0.9rem 0", padding: 0, display: "flex", flexWrap: "wrap", gap: 6 }} aria-label="Messages">
          {SCORES.map((s, i) => {
            const place = routeOf(s, high, low), bad = (place === "spam" && !REALLY_SPAM[i]) || (place === "inbox" && !!REALLY_SPAM[i]);
            return (
              <li key={i} style={{ margin: 0, padding: "0.4rem 0.6rem", borderRadius: 4, border: `2px solid var(${bad ? "--bad" : "--line"})`, background: `var(${colour[place]})`, color: "var(--ink)" }}>
                <strong>score {s}</strong><br />really {REALLY_SPAM[i] ? "spam" : "fine"}<br />{place === "person" ? "a person reads" : place} {bad ? "(wrong)" : ""}
              </li>
            );
          })}
        </ul>
        <p className="lab-says" aria-live="polite">Spam folder: {c.spam}. Inbox: {c.inbox}. A person reads: {c.person}. Wrong decisions by the program: {c.wrong}.</p>
        <Goals items={ROUTE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 3: rule, learning, or neither ---------- */
export const WAYS = ["write the rule", "collect examples first", "learn from examples", "learn, and let a person decide"] as const;
/** The advice of the three questions, as choose() in the lesson. */
export function choosePath(rule: boolean, examples: boolean, mistakeOk: boolean): (typeof WAYS)[number] {
  if (rule) return WAYS[0];
  if (!examples) return WAYS[1];
  if (mistakeOk) return WAYS[2];
  return WAYS[3];
}
const CHOOSE_GOALS = WAYS.map((w) => [w, `Find the advice: ${w}.`] as const);
const CHOOSE_JOBS = ["The price of a trip", "Bikes needed tomorrow", "Which member to warn", "Will a new station be popular"] as const;
export function ChooseLabAi() {
  const [rule, setRule] = useState(false);
  const [examples, setExamples] = useState(true);
  const [ok, setOk] = useState(true);
  const [won, setWon] = useState(new Set<string>());
  const way = choosePath(rule, examples, ok);
  const set = (r: boolean, e: boolean, o: boolean) => { setRule(r); setExamples(e); setOk(o); add(setWon, [choosePath(r, e, o)]); };
  const toggle = (label: string, on: boolean, flip: () => void) => <button type="button" className={`btn ${on ? "main" : ""}`} aria-pressed={on} onClick={flip}>{label}: {on ? "yes" : "no"}</button>;
  const preset: Record<(typeof CHOOSE_JOBS)[number], [boolean, boolean, boolean]> = { "The price of a trip": [true, true, true], "Bikes needed tomorrow": [false, true, true], "Which member to warn": [false, true, false], "Will a new station be popular": [false, false, true] };
  return (
    <section className="box turn lab" aria-label="Choose lab">
      <div className="head"><span>Rule, learning, or neither?</span>{count(won, CHOOSE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Answer the three questions in order. The first question that settles it decides.</p>
        <div className="row" role="group" aria-label="The three questions">
          {toggle("1. A rule fits on one page", rule, () => set(!rule, examples, ok))}
          {toggle("2. There are examples", examples, () => set(rule, !examples, ok))}
          {toggle("3. A wrong answer is acceptable", ok, () => set(rule, examples, !ok))}
        </div>
        <div className="row" role="group" aria-label="Start from a job" style={{ marginTop: "0.6rem" }}>
          {CHOOSE_JOBS.map((j) => <button key={j} type="button" className="btn" onClick={() => set(...preset[j])}>{j}</button>)}
        </div>
        <p className="lab-says" aria-live="polite"><strong>Advice: {way}.</strong> {rule ? "The first question settles it: the other two do not matter." : !examples ? "Nothing to learn from yet." : ok ? "Learn it, test it, and watch it." : "A learned score may help, and a person decides."}</p>
        <Goals items={CHOOSE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 4: kinds of learning ---------- */
export const KINDS = ["supervised", "unsupervised", "reinforcement"] as const;
export type Kind = (typeof KINDS)[number];
export const CASES: readonly { story: string; kind: Kind; gets: string }[] = [
  { story: "Predict tomorrow's bikes at Harbour station from every past day, whose real counts are in the log.", kind: "supervised", gets: "Inputs and right answers: the real count of each past day." },
  { story: "Find stations that behave alike, when nobody has named any group.", kind: "unsupervised", gets: "Inputs only: the numbers of each station." },
  { story: "A program tries two ways to refill stations and keeps the one that brings more hires.", kind: "reinforcement", gets: "No right answers: only the hires after each try." },
  { story: "Warn members who are about to leave, from a log that says who left in the past.", kind: "supervised", gets: "Inputs and right answers: left or stayed for each past member." },
  { story: "Notice that one sensor reads differently from all the others, with no list of normal values.", kind: "unsupervised", gets: "Inputs only: the readings, with no word for normal." },
  { story: "A program learns when to start a bike lock by trying, and gets a point for every lock that works.", kind: "reinforcement", gets: "A reward after each action: a point for each success." },
];
export const sortRight = (picks: Record<number, Kind | undefined>) => CASES.filter((c, i) => picks[i] === c.kind).length;
const KIND_GOALS = [["first", "Sort one case correctly."], ["all", "Sort all six cases correctly."], ["wrong", "Make a wrong choice, and read why it is wrong."], ["each", "Find a case of each kind."]] as const;
export function KindLabAi() {
  const [picks, setPicks] = useState<Record<number, Kind | undefined>>({});
  const [won, setWon] = useState(new Set<string>());
  const pick = (i: number, k: Kind) => {
    const next = { ...picks, [i]: k };
    setPicks(next);
    const right = CASES[i].kind === k;
    const got = new Set(CASES.filter((c, j) => next[j] === c.kind).map((c) => c.kind));
    add(setWon, [right && "first", sortRight(next) === CASES.length && "all", !right && "wrong", got.size === KINDS.length && "each"]);
  };
  return (
    <section className="box turn lab" aria-label="Kinds lab">
      <div className="head"><span>Which kind of learning?</span>{count(won, KIND_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Ask: what does the program get as examples? Then choose.</p>
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {CASES.map((c, i) => {
            const p = picks[i], right = p === c.kind;
            return (
              <li key={i} style={{ margin: "0 0 0.8rem", padding: "0.6rem 0.8rem", borderRadius: 4, border: `2px solid var(${p === undefined ? "--line" : right ? "--good" : "--bad"})`, background: p === undefined ? "var(--panel)" : `var(${right ? "--good-wash" : "--bad-wash"})`, color: "var(--ink)" }}>
                <p style={{ margin: "0 0 0.4rem" }}>{c.story}</p>
                <div className="row" role="group" aria-label={`Kind for case ${i + 1}`}>
                  {KINDS.map((k) => <button key={k} type="button" className={`btn ${p === k ? "main" : ""}`} aria-pressed={p === k} onClick={() => pick(i, k)}>{k}</button>)}
                </div>
                <p className="lab-says" aria-live="polite" style={{ margin: "0.4rem 0 0" }}>{p === undefined ? "" : right ? `Yes. The program gets: ${c.gets}` : `Not ${p}. Ask what the program gets. It gets: ${c.gets}`}</p>
              </li>
            );
          })}
        </ol>
        <p className="lab-says" aria-live="polite">{sortRight(picks)} of {CASES.length} right.</p>
        <Goals items={KIND_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 5: where does the package go? ---------- */
export type Box = { venv: boolean; active: boolean; system: boolean; project: boolean };
export type VenvAct = "create" | "activate" | "deactivate" | "install";
export const BOX_START: Box = { venv: false, active: false, system: false, project: false };
/** One command. An install goes to the project folder when an environment is active, and to the system place otherwise. Activating needs a created environment. */
export function venvStep(b: Box, act: VenvAct): Box {
  if (act === "create") return { ...b, venv: true };
  if (act === "activate") return b.venv ? { ...b, active: true } : b;
  if (act === "deactivate") return { ...b, active: false };
  return b.active ? { ...b, project: true } : { ...b, system: true };
}
/** Does `import numpy` work? It looks in the place of the Python that is running. */
export const canImport = (b: Box) => (b.active ? b.project : b.system);
const VENV_GOALS = [["inside", "Create, activate and install, and see import work."], ["system", "Install without an active environment, and see where numpy lands."], ["gone", "Install inside the environment, deactivate, and see import fail."], ["fixed", "Make import work again after it failed."]] as const;
const VENV_COMMANDS: readonly { act: VenvAct; text: string }[] = [
  { act: "create", text: "python3 -m venv .venv" },
  { act: "activate", text: "source .venv/bin/activate" },
  { act: "install", text: "python3 -m pip install numpy" },
  { act: "deactivate", text: "deactivate" },
];
export function VenvLabAi() {
  const [b, setB] = useState<Box>(BOX_START);
  const [log, setLog] = useState<string[]>([]);
  const [failedOnce, setFailedOnce] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const run = (act: VenvAct, text: string) => {
    const n = venvStep(b, act);
    const note = act === "activate" && !b.venv ? `${text}   (no such folder: create it first)` : text;
    setB(n); setLog([...log, note].slice(-8));
    const failed = failedOnce || (b.project && !n.active && !canImport(n));
    setFailedOnce(failed);
    add(setWon, [n.active && n.project && "inside", act === "install" && !b.active && "system", b.project && act === "deactivate" && !canImport(n) && "gone", failedOnce && canImport(n) && "fixed"]);
  };
  const reset = () => { setB(BOX_START); setLog([]); setFailedOnce(false); };
  return (
    <section className="box turn lab" aria-label="Environment lab">
      <div className="head"><span>Where does numpy go?</span>{count(won, VENV_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">One computer, with a system place and one project folder. Press a command, in any order.</p>
        <div className="row" role="group" aria-label="Commands">
          {VENV_COMMANDS.map((c) => <button key={c.act} type="button" className="btn mono" onClick={() => run(c.act, c.text)}>{c.text}</button>)}
          <button type="button" className="btn" onClick={reset}>Start again</button>
        </div>
        <pre tabIndex={0} className="out" role="region" aria-label="Commands typed" style={{ margin: "0.9rem 0" }}>{`${b.active ? "(.venv) " : ""}$ ${log.length ? log.join(`\n${b.active ? "(.venv) " : ""}$ `) : ""}`}</pre>
        <ul style={{ margin: "0 0 0.6rem", paddingLeft: "1.2rem" }} aria-label="State">
          <li>Environment folder: {b.venv ? "exists" : "not created"}. Active: {b.active ? "yes" : "no"}.</li>
          <li>numpy in the system place: {b.system ? "yes" : "no"}. numpy in the project folder: {b.project ? "yes" : "no"}.</li>
        </ul>
        <p className="lab-says" aria-live="polite">`import numpy` {canImport(b) ? "works." : "fails: ModuleNotFoundError."} It looks in the {b.active ? "project folder" : "system place"}.</p>
        <Goals items={VENV_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 7: install errors ---------- */
export type Message = { id: string; text: string; cause: string; fix: string; tempting?: string };
export const MESSAGES: readonly Message[] = [
  { id: "managed", text: "error: externally-managed-environment", cause: "The operating system owns this Python, and an install could break system tools.", fix: "Make a virtual environment and install into it.", tempting: "Adding --break-system-packages: it works, and it changes the system's own Python." },
  { id: "nomatch", text: "ERROR: No matching distribution found for numpyy", cause: "A typing mistake in the name. The same words also come with no internet or a Python that does not fit.", fix: "Check the spelling on pypi.org, then the connection, then the Python version." },
  { id: "permission", text: "ERROR: Could not install packages due to an OSError: [Errno 13] Permission denied", cause: "pip tried to write into a folder of the system.", fix: "Install into a virtual environment in your own folder.", tempting: "Putting sudo in front: it writes into the system place." },
  { id: "wrongpython", text: "Successfully installed numpy ... then: ModuleNotFoundError: No module named 'numpy'", cause: "The install and the program use different Pythons.", fix: "Use python3 -m pip with the environment active, and run python3 program.py in the same terminal." },
  { id: "tooold", text: "ERROR: Ignored the following versions that require a different python version: 1.7.2 Requires-Python >=3.10", cause: "Your Python is older than the library supports.", fix: "Install a newer Python and make a new environment.", tempting: "Adding --ignore-requires-python: pip installs it, and the library may not work." },
  { id: "numpytwo", text: "A module that was compiled using NumPy 1.x cannot be run in NumPy 2.0.0", cause: "A library was built for another version of NumPy than the one that is installed.", fix: "Upgrade the other library, or install the NumPy that it expects, such as numpy<2." },
  { id: "network", text: "WARNING: Retrying ... after connection broken", cause: "pip cannot reach the internet.", fix: "Check the connection, a firewall or a proxy." },
  { id: "ensurepip", text: "The virtual environment was not created successfully because ensurepip is not available", cause: "On Debian and Ubuntu the venv part of Python is a separate package.", fix: "Ask an administrator to install python3-venv once." },
  { id: "powershell", text: "Activate.ps1 cannot be loaded because running scripts is disabled on this system", cause: "PowerShell blocks scripts.", fix: "Use the command prompt with activate.bat, or allow scripts for your own user." },
];
/** The version check of the lesson: pad both with zeros to three numbers, then compare as numbers. */
export const versionNumbers = (text: string): number[] => {
  const n = text.split(".").map(Number);
  while (n.length < 3) n.push(0);
  return n;
};
export function atLeast(have: string, need: string) {
  const a = versionNumbers(have), b = versionNumbers(need);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] ?? 0, y = b[i] ?? 0;
    if (x !== y) return x > y;
  }
  return true;
}
const ERROR_GOALS = [["three", "Read three different messages."], ["tempting", "Open a message with a tempting but wrong fix."], ["wrong", "Find the message that comes after a successful install."], ["all", "Read every message."]] as const;
export function ErrorLabAi() {
  const [open, setOpen] = useState<string[]>([]);
  const [shown, setShown] = useState<Message | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const choose = (m: Message) => {
    const seen = open.includes(m.id) ? open : [...open, m.id];
    setShown(m); setOpen(seen);
    add(setWon, [seen.length >= 3 && "three", !!m.tempting && "tempting", m.id === "wrongpython" && "wrong", seen.length === MESSAGES.length && "all"]);
  };
  return (
    <section className="box turn lab" aria-label="Error doctor">
      <div className="head"><span>The error doctor</span>{count(won, ERROR_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a message. Read from the bottom: what is the cause, and what is the safe fix?</p>
        <div className="row" role="group" aria-label="Messages" style={{ flexDirection: "column", alignItems: "stretch" }}>
          {MESSAGES.map((m) => <button key={m.id} type="button" className={`btn ${shown?.id === m.id ? "main" : ""}`} aria-pressed={shown?.id === m.id} onClick={() => choose(m)} style={{ textAlign: "left", overflowWrap: "anywhere" }}>{open.includes(m.id) ? "\u2713 " : ""}<span className="mono">{m.text}</span></button>)}
        </div>
        <div className="lab-says" aria-live="polite" style={{ marginTop: "0.8rem" }}>
          {shown ? (
            <>
              <p><strong>Cause:</strong> {shown.cause}</p>
              <p><strong>Safe fix:</strong> {shown.fix}</p>
              {shown.tempting && <p><strong>Tempting, and wrong:</strong> {shown.tempting}</p>}
            </>
          ) : "No message chosen yet."}
        </div>
        <Goals items={ERROR_GOALS} won={won} />
      </div>
    </section>
  );
}
