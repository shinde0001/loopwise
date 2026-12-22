"use client";
import { useState } from "react";
import { Flap } from "../Flap";

/* Interactive parts for the first five C lessons. The rules are exported, so they can be tested. */

export function Goals({ items, won }: { items: readonly (readonly [string, string])[]; won: Set<string> }) {
  return <ul className="goals-list">{items.map(([id, say]) => <li key={id} className={won.has(id) ? "won" : ""}>{say}{won.has(id) && <span className="sr"> Reached.</span>}</li>)}</ul>;
}
export const count = (won: Set<string>, all: readonly unknown[]) => <small className="muted">{won.size} of {all.length} goals reached</small>;

/* ---------- What a program is: the student writes the order, the machine obeys ---------- */
const ORDERS = { card: "Read the card", ask: "Ask for the PIN", check: "Check the PIN", pay: "Pay out the money" } as const;
type Order = keyof typeof ORDERS;

/** Carries out the orders exactly as written, for a visitor who types a wrong PIN. */
export function carryOut(list: Order[]) {
  const did = new Set<Order>();
  const log: string[] = [];
  let paid = false;
  for (const o of list) {
    if (o === "card") log.push("The card is read.");
    if (o === "ask") log.push("The visitor types a PIN. It is wrong.");
    if (o === "check") {
      if (!did.has("ask")) log.push("There is no PIN to check yet. The machine stops with an error.");
      else if (!did.has("card")) log.push("The PIN belongs to which card? The machine stops with an error.");
      else log.push("The PIN is wrong. The machine stops and gives the card back.");
      return { log, paid, good: did.has("ask") && did.has("card") && !paid && list.length === 4 };
    }
    if (o === "pay") { paid = true; log.push("The money comes out."); }
    did.add(o);
  }
  log.push("There are no more orders. The program ends.");
  return { log, paid, good: false };
}
const ORDER_GOALS = [["safe", "Use all four orders, and keep the money safe."], ["theft", "Now make the bug: the thief gets the money."]] as const;

export function Orders() {
  const [list, setList] = useState<Order[]>([]);
  const [ran, setRan] = useState<ReturnType<typeof carryOut> | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const change = (l: Order[]) => { setList(l); setRan(null); };
  const run = () => {
    const r = carryOut(list);
    setRan(r);
    if (r.good) setWon((w) => new Set(w).add("safe"));
    if (r.paid) setWon((w) => new Set(w).add("theft"));
  };
  return (
    <section className="box turn" aria-label="Give the orders">
      <div className="head"><span>Give the orders</span>{count(won, ORDER_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A thief has found a card. They do not know the PIN. Choose the orders, and the machine carries them out from top to bottom.</p>
        <div className="picked" role="group" aria-label="Your program">
          {!list.length && <span className="muted small">Your program is empty. Choose an order below.</span>}
          {list.map((o) => <button key={o} type="button" className="choice" onClick={() => change(list.filter((x) => x !== o))}>{ORDERS[o]}</button>)}
        </div>
        <div className="row" role="group" aria-label="Orders">{(["pay", "check", "card", "ask"] as Order[]).filter((o) => !list.includes(o)).map((o) => <button key={o} type="button" className="btn" onClick={() => change([...list, o])}>{ORDERS[o]}</button>)}</div>
        <div className="row" style={{ marginTop: "0.9rem" }}><button type="button" className="btn main" disabled={!list.length} onClick={run}>Run the program</button>{list.length > 0 && <button type="button" className="btn quiet" onClick={() => change([])}>Start over</button>}</div>
        <div aria-live="polite">{ran && <div className={`result${ran.paid ? "" : " good"}`}><b>{ran.paid ? "The thief has the money." : "The money is safe."}</b><ol className="log">{ran.log.map((l, i) => <li key={i}>{l}</li>)}</ol>{!ran.paid && !ran.good && <p>But not all four orders are used in a way that works. An honest customer would not get any money either.</p>}</div>}</div>
        <Goals items={ORDER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- How a computer runs code: a processor with four instructions ---------- */
/** The state after n steps. A step is either "fetch" (read the next instruction) or "do". */
export function tinyRun(amount: number, op: "Add" | "Subtract", fee: number, steps: number) {
  const s = { at: 0, hand: "", screen: "", phase: "fetch" as "fetch" | "do", over: false, say: "The processor is about to read the instruction in place 0." };
  for (let i = 0; i < steps && !s.over; i++) {
    if (s.phase === "fetch") { s.phase = "do"; s.say = `It has read the instruction in place ${s.at}. Now it must do what it says.`; continue; }
    const now = s.at;
    if (now === 0) { s.hand = String(amount); s.say = `The number ${amount} is now in the processor's hand.`; }
    if (now === 1) { s.hand = String(op === "Add" ? amount + fee : amount - fee); s.say = `${amount} ${op === "Add" ? "plus" : "minus"} ${fee} is ${s.hand}. The old number is gone.`; }
    if (now === 2) { s.screen = s.hand; s.say = `It copies ${s.hand} to the screen.`; }
    if (now === 3) { s.over = true; s.say = "Stop. The processor leaves this program."; continue; }
    s.at++; s.phase = "fetch"; s.say += ` Next place: ${s.at}.`;
  }
  return s;
}
const TINY_GOALS = [["run", "Step to the end, and see what appears on the screen."], ["45", "Make the screen show 45."], ["0", "Make the screen show 0."]] as const;

export function TinyComputer() {
  const [op, setOp] = useState<"Add" | "Subtract">("Add");
  const [fee, setFee] = useState("5");
  const [n, setN] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const valid = /^\d{1,4}$/.test(fee);
  const s = tinyRun(50, op, Number(fee), n);
  const next = () => {
    const after = tinyRun(50, op, Number(fee), n + 1);
    setN(n + 1);
    if (after.over) setWon((w) => { const x = new Set(w).add("run"); if (after.screen === "45" || after.screen === "0") x.add(after.screen); return x; });
  };
  const program = [<>Take 50</>, <><select aria-label="Instruction in place 1" value={op} onChange={(e) => { setOp(e.target.value as "Add"); setN(0); }}><option>Add</option><option>Subtract</option></select> <input type="number" min={0} aria-label="Number in place 1" value={fee} onChange={(e) => { setFee(e.target.value); setN(0); }} /></>, <>Show it</>, <>Stop</>];
  return (
    <section className="box turn lab" aria-label="A very small computer">
      <div className="head"><span>A very small computer</span>{count(won, TINY_GOALS)}</div>
      <div className="pad tiny">
        <ol className="places" start={0} aria-label="Memory">{program.map((p, i) => <li key={i} className={!s.over && s.at === i ? s.phase : ""}><span className="place-no">{i}</span><span>{p}</span></li>)}</ol>
        <div className="parts-now">
          <div><span>Next place</span><Flap text={String(s.at)} /></div><div><span>In the hand</span><Flap text={s.hand || " "} /></div><div><span>Screen</span><Flap text={s.screen || " "} /></div>
        </div>
      </div>
      <div className="pad" style={{ paddingTop: 0 }}>
        <p className="lab-says" aria-live="polite">{valid ? s.say : "Put a whole number from 0 to 9999 in place 1."}</p>
        <div className="row"><button type="button" className="btn main" disabled={!valid || s.over} onClick={next}>{s.phase === "fetch" ? "Read the instruction" : "Do it"}</button><button type="button" className="btn" disabled={!n} onClick={() => setN(0)}>Run it again</button></div>
        <Goals items={TINY_GOALS} won={won} />
      </div>
    </section>
  );
}

export const bits = (c: string) => c.charCodeAt(0).toString(2).padStart(8, "0");
/** Shows how a letter is kept in memory. Only letters and signs that C also keeps in one byte. */
export function LetterBits() {
  const [c, setC] = useState("A");
  return (
    <section className="box turn lab" aria-label="From letter to switches">
      <div className="head">From letter to switches</div>
      <div className="pad">
        <label>Type one letter or sign <input type="text" className="mono" value={c} maxLength={2} autoComplete="off" onChange={(e) => { const x = e.target.value.slice(-1); if (/^[ -~]$/.test(x)) setC(x); }} /></label>
        <div className="bits" aria-hidden><Flap text={c} /><span>is</span><Flap text={String(c.charCodeAt(0))} /><span>is</span><span className="eight">{[...bits(c)].map((b, i) => <Flap key={i} text={b} className={b === "1" ? "lit" : ""} />)}</span></div>
        <p className="lab-says" aria-live="polite">{c === " " ? "A space" : `"${c}"`} is stored as the number {c.charCodeAt(0)}. In memory, that is {bits(c)}: eight switches, where 1 means on and 0 means off.</p>
      </div>
    </section>
  );
}

/* ---------- Your first program: what \n does ---------- */
const PIECES = ["Welcome", "Insert your card", "Thank you"];
export const printed = (ends: boolean[]) => PIECES.map((p, i) => p + (ends[i] ? "\n" : "")).join("");
const NEWLINE_GOALS = [["lines", "Put every text on its own line."], ["glued", "Put all three texts on one line."], ["first", "Keep Welcome alone on the first line, with the rest glued together below it."]] as const;
export function NewlineLab() {
  const [ends, setEnds] = useState([true, false, true]);
  const [won, setWon] = useState(new Set<string>());
  const flip = (i: number) => {
    const next = ends.map((e, k) => (k === i ? !e : e));
    setEnds(next);
    const goal = next[0] && next[1] ? "lines" : !next[0] && !next[1] ? "glued" : next[0] ? "first" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="New line lab">
      <div className="head"><span>New line lab</span>{count(won, NEWLINE_GOALS)}</div>
      <div className="pad">
        {PIECES.map((p, i) => <div key={p} className="line newline"><span>printf("{p}</span><button type="button" className="btn" aria-pressed={ends[i]} aria-label={`New line after ${p}`} onClick={() => flip(i)}>{ends[i] ? "\\n" : "nothing"}</button><span>");</span></div>)}
        <pre tabIndex={0} className="out" role="group" aria-label="Screen" aria-live="polite">{printed(ends)}</pre>
        <Goals items={NEWLINE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- From text to running program: where does each mistake stop? ---------- */
const STAGES = ["Preprocessor", "Compiler", "Linker", "Run"] as const;
const FAULTS = [
  { id: "none", name: "No mistake", line: '    printf("Machine ready\\n");', stop: 4, say: "Every station passes it on. The screen shows: Machine ready" },
  { id: "header", name: "stido.h instead of stdio.h", line: "#include <stido.h>", stop: 0, say: "The preprocessor must fetch this file, and there is no file with that name. Nothing after this station happens." },
  { id: "semi", name: "A missing semicolon", line: '    printf("Machine ready\\n")', stop: 1, say: "The compiler checks the grammar of C. It cannot translate a sentence that does not end." },
  { id: "name", name: "prinft instead of printf", line: '    prinft("Machine ready\\n");', stop: 2, say: "The grammar is fine, so this compiler only warns. The linker must find the real function prinft, and it does not exist anywhere." },
  { id: "words", name: "Wrong words in the quotes", line: '    printf("Machine raedy\\n");', stop: 5, say: "Nobody stops it. The program runs and shows: Machine raedy. No tool knows what you wanted to say. Only you can find this one." },
] as const;

export function Pipeline() {
  const [n, setN] = useState(0);
  const [seen, setSeen] = useState(new Set<string>());
  const [guess, setGuess] = useState<number | null>(null);
  const f = FAULTS[n];
  const answer = f.stop > 3 ? 4 : f.stop;
  const pick = (g: number) => { setGuess(g); setSeen((s) => new Set(s).add(f.id)); };
  return (
    <section className="box turn" aria-label="Where does it stop?">
      <div className="head"><span>Where does it stop?</span><small className="muted">{seen.size} of {FAULTS.length} programs tried</small></div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="Choose a program">{FAULTS.map((x, i) => <button key={x.id} type="button" aria-pressed={i === n} onClick={() => { setN(i); setGuess(null); }}>{x.name}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{`  ${f.line}`}</code></pre>
        <ol className="stations" aria-label="Stations">{STAGES.map((s, i) => { const state = guess === null ? "" : i < f.stop ? "passed" : i === f.stop ? "stopped" : "idle"; return <li key={s} className={state}><b>{s}</b><span>{state === "passed" ? "passes it on" : state === "stopped" ? "stops here" : state === "idle" ? "never reached" : "?"}</span></li>; })}</ol>
        {guess === null ? <><p>Guess first: which station stops this program?</p><div className="row">{[...STAGES.slice(0, 3), "None of them"].map((s, i) => <button key={s} type="button" className="btn" onClick={() => pick(i === 3 ? 4 : i)}>{s}</button>)}</div></>
          : <div className={`result${guess === answer ? " good" : ""}`} role="status"><b>{guess === answer ? "Right." : "Not quite."}</b><p>{f.say}</p></div>}
      </div>
    </section>
  );
}

/* ---------- Reading errors: a message has five parts ---------- */
const MESSAGE = [
  ["main.c", "The file. With one file this is always the same. In a project with hundreds of files, it is the first thing you read."],
  ["4", "The line. Go there first, and also look at the line above it."],
  ["30", "The column: how many characters from the left. Here the compiler is at the end of the line, where the semicolon should stand."],
  ["error", "How serious it is. An error means: no program was made. A warning means: a program was made, but something looks wrong."],
  ["expected ‘;’ before ‘return’", "What the compiler was waiting for, and what it found instead. Read it as: I needed a semicolon, but then I already saw the word return."],
] as const;
export function MessageParts() {
  const [n, setN] = useState<number | null>(null);
  const [seen, setSeen] = useState(new Set<number>());
  const pick = (i: number) => { setN(i); setSeen((s) => new Set(s).add(i)); };
  return (
    <section className="box turn" aria-label="The parts of a message">
      <div className="head"><span>Choose each part of the message</span><small className="muted">{seen.size} of {MESSAGE.length} parts read</small></div>
      <div className="message" role="group" aria-label="Message">{MESSAGE.map(([t], i) => <span key={t}><button type="button" aria-pressed={n === i} className={seen.has(i) ? "seen" : ""} onClick={() => pick(i)}>{t}</button>{i < 4 && ":"}{(i === 2 || i === 3) && " "}</span>)}</div>
      <p className="say-step" aria-live="polite">{n === null ? "What does each part tell you? Guess first, then choose it." : <><b>{MESSAGE[n][0]}</b><br />{MESSAGE[n][1]}</>}</p>
    </section>
  );
}
