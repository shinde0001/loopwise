"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust module "Functions and ownership" and the module after it.
   The programs and rules are exported, so they can be tested against the real compiler. */

const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

/* ---------- Why functions: you are the computer ---------- */
export const CALLS_RS = `fn main() {
    println!("Ferry in");
    arrive();
    println!("All on board");
}

fn arrive() {
    println!("Ropes tied");
    gate();
}

fn gate() {
    println!("Gate open");
}
`;
/** The lines in the order the computer carries them out, with what each one writes. */
export const CALL_STEPS: readonly { line: number; out?: string; say: string }[] = [
  { line: 2, out: "Ferry in", say: "The program begins in main, at its first statement. It writes Ferry in." },
  { line: 3, say: "A call. The computer notes: come back to line 3 later. Then it jumps into arrive." },
  { line: 8, out: "Ropes tied", say: "The first line of arrive. It writes Ropes tied." },
  { line: 9, say: "Another call, from inside arrive. Note: come back to line 9. Jump into gate." },
  { line: 13, out: "Gate open", say: "The only line of gate. It writes Gate open." },
  { line: 14, say: "gate ends here. The top note says line 9, so the computer goes back into arrive." },
  { line: 10, say: "Nothing is left in arrive after line 9. arrive ends, and the note says line 3: back to main." },
  { line: 4, out: "All on board", say: "main goes on with the line after the call. It writes All on board." },
  { line: 5, say: "main ends, and with it the program." },
];
/** The screen after the step with this index. */
export const callScreen = (i: number) => CALL_STEPS.slice(0, i + 1).filter((s) => s.out).map((s) => s.out).join("\n");
const CALL_GOALS = [["end", "Follow the program to its last line."], ["clean", "Get there with at most one wrong line."]] as const;

export function CallsLabRs() {
  const [i, setI] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [say, setSay] = useState(CALL_STEPS[0].say);
  const done = i === CALL_STEPS.length - 1;
  const won = new Set<string>();
  if (done) won.add("end");
  if (done && wrong <= 1) won.add("clean");
  const pick = (n: number) => {
    if (done) return;
    const next = CALL_STEPS[i + 1];
    if (n === next.line) { setI(i + 1); setSay(`Right. ${next.say}`); return; }
    setWrong(wrong + 1);
    setSay(n === CALL_STEPS[i].line + 1 || n > CALL_STEPS[i].line
      ? `Not line ${n}. Is the current line a call, or the end of a function? Where does that lead?`
      : `Not line ${n}. The computer does not go back to the top. Which function is it in now?`);
  };
  return (
    <section className="box turn lab" aria-label="Follow the calls">
      <div className="head"><span>You are the computer</span>{count(won, CALL_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The marked line has just run. Press the line that runs <b>next</b>.</p>
        <CodeView code={CALLS_RS} language="rust" active={CALL_STEPS[i].line} onLine={pick} label="The program. Press the line that runs next." />
        <p className="lab-says" aria-live="polite">{say}</p>
        <p className="muted">The screen so far:</p>
        <pre tabIndex={0} className="out" style={wrap}>{callScreen(i) || " "}</pre>
        <div className="row">
          {!done && <button type="button" className="btn" onClick={() => { setI(i + 1); setSay(`Shown: line ${CALL_STEPS[i + 1].line}. ${CALL_STEPS[i + 1].say}`); setWrong(wrong + 1); }}>Show me the next line</button>}
          <button type="button" className="btn" onClick={() => { setI(0); setWrong(0); setSay(CALL_STEPS[0].say); }}>Start again</button>
        </div>
        <Goals items={CALL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Where a name is known: which names may a new line use? ---------- */
export const SCOPE_RS = `const LIMIT: u32 = 40;

fn main() {
    let wind = 35;
    if wind < LIMIT {
        let margin = LIMIT - wind;
        println!("Margin: {}", margin);
    }
    report(wind);
}

fn report(speed: u32) {
    let gusts = speed + 10;
    println!("Gusts: {}", gusts);
}
`;
export const SCOPE_NAMES = ["LIMIT", "wind", "margin", "speed", "gusts"] as const;
/** A new line could go right after each of these lines. */
export const SCOPE_PLACES = [3, 4, 6, 8, 12, 13] as const;
/** Is the name known on a new line right after line `after`, and why? */
export function scopeWhy(after: number, name: (typeof SCOPE_NAMES)[number]): { known: boolean; why: string } {
  const inMain = after < 11;
  switch (name) {
    case "LIMIT": return { known: true, why: "A const at the top of the file, outside of every function, is known everywhere in the file." };
    case "wind":
      if (!inMain) return { known: false, why: "wind belongs to main. report cannot see the names of main: it got the value as speed." };
      return after >= 4 ? { known: true, why: "Made in line 4, in the block of main. It is known until main ends in line 10, also inside the if." } : { known: false, why: "Not yet. A name exists only from its let onwards, and the let of wind is in line 4." };
    case "margin":
      if (!inMain) return { known: false, why: "margin belongs to main, and only to the block of the if." };
      return after === 6 ? { known: true, why: "Made in line 6, inside the block of the if. Here we are still inside that block." } : after < 6 ? { known: false, why: "Not yet: margin is made in line 6, inside the if." } : { known: false, why: "Its block ended with the } in line 8. With it, margin and its value are gone." };
    case "speed": return inMain ? { known: false, why: "speed is the parameter of report. It exists only inside report, while report runs." } : { known: true, why: "A parameter is known in the whole block of its function." };
    case "gusts":
      if (inMain) return { known: false, why: "gusts belongs to report. main cannot see inside other functions." };
      return after >= 13 ? { known: true, why: "Made in line 13, in the block of report." } : { known: false, why: "Not yet: the let of gusts is in line 13." };
  }
}
/** The program with one more line after `after` that uses the name. Used by the test against the compiler. */
export const scopeProbe = (after: number, name: string) => { const l = SCOPE_RS.split("\n"); l.splice(after, 0, `    println!("{}", ${name});`); return l.join("\n"); };
const SCOPE_GOALS = [["three", "Get three places completely right at the first try."], ["all", "Check all six places."]] as const;

export function ScopeLabRs() {
  const [at, setAt] = useState<number>(4);
  const [mine, setMine] = useState<Set<string>>(new Set());
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [shown, setShown] = useState(false);
  const won = new Set<string>();
  if (Object.values(checked).filter(Boolean).length >= 3) won.add("three");
  if (Object.keys(checked).length === SCOPE_PLACES.length) won.add("all");
  const choose = (n: number) => { if ((SCOPE_PLACES as readonly number[]).includes(n)) { setAt(n); setMine(new Set()); setShown(false); } };
  const flip = (name: string) => { const m = new Set(mine); if (m.has(name)) m.delete(name); else m.add(name); setMine(m); setShown(false); };
  const check = () => {
    const right = SCOPE_NAMES.every((n) => scopeWhy(at, n).known === mine.has(n));
    if (!(at in checked)) setChecked({ ...checked, [at]: right });
    setShown(true);
  };
  return (
    <section className="box turn lab" aria-label="Which names are known here">
      <div className="head"><span>Which names are known here?</span>{count(won, SCOPE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Imagine a new line right after the marked line. Which names could it use? Choose a place: lines {SCOPE_PLACES.join(", ")}.</p>
        <CodeView code={SCOPE_RS} language="rust" active={at} onLine={choose} label="The program. Press a line to put the new line after it." />
        <p>A new line after line <b>{at}</b> could use:</p>
        <div className="row" role="group" aria-label="Names you think are known">{SCOPE_NAMES.map((n) => <button key={n} type="button" className="btn" aria-pressed={mine.has(n)} onClick={() => flip(n)}><code>{n}</code></button>)}</div>
        <div className="row"><button type="button" className="btn" onClick={check}>Check</button></div>
        <div aria-live="polite">{shown && (() => {
          const all = SCOPE_NAMES.every((n) => scopeWhy(at, n).known === mine.has(n));
          return <div className={`result${all ? " good" : ""}`}>
            <b>{all ? "All five right." : "Not quite. Look at the names marked wrong."}</b>
            <ul className="log">{SCOPE_NAMES.map((n) => { const w = scopeWhy(at, n); return <li key={n}><code>{n}</code>: {w.known ? "known" : "not known"}{w.known !== mine.has(n) ? " (you chose wrong)" : ""}. {w.why}</li>; })}</ul>
          </div>;
        })()}</div>
        <Goals items={SCOPE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Ownership: who owns each value after each line? ---------- */
export const OWNER_RS = `fn main() {
    let ferry = String::from("Lake Spirit");
    let speed = 18;
    let log_speed = speed;
    let board = ferry;
    announce(board);
    let spare = String::from("Swan");
    let ticket = spare.clone();
    println!("{} {} {} {}", speed, log_speed, spare, ticket);
}

fn announce(name: String) {
    println!("Now boarding: {}", name);
}
`;
export const OWNER_OUTPUT = "Now boarding: Lake Spirit\n18 18 Swan Swan\n";
type Ask = { q: string; options: readonly string[]; right: number; why: string };
/** Each step: the line that runs, what each name holds afterwards, and sometimes a question first. */
export const OWNER_STEPS: readonly { line: number; holds: readonly [string, string][]; out?: string; say: string; ask?: Ask }[] = [
  { line: 2, holds: [["ferry", "owns \"Lake Spirit\""]], say: "String::from makes a String. ferry is its owner: the one name that holds it." },
  { line: 3, holds: [["ferry", "owns \"Lake Spirit\""], ["speed", "18"]], say: "A number. speed holds it." },
  { line: 4, holds: [["ferry", "owns \"Lake Spirit\""], ["speed", "18"], ["log_speed", "18"]], say: "A number is copied. Now there are two 18s, one for each name.",
    ask: { q: "After this line, may the program still use speed?", options: ["Yes", "No, it moved to log_speed"], right: 0, why: "Numbers are copied. Both names hold their own 18. The test program printed speed at the end, and Rust accepted it." } },
  { line: 5, holds: [["ferry", "moved to board"], ["speed", "18"], ["log_speed", "18"], ["board", "owns \"Lake Spirit\""]], say: "A String is not copied. It moves: board is the new owner, and ferry is empty.",
    ask: { q: "Who owns the text \"Lake Spirit\" after this line?", options: ["ferry", "board", "both of them"], right: 1, why: "A String has exactly one owner. let board = ferry hands it over. If a later line used ferry, Rust would say: borrow of moved value: `ferry`." } },
  { line: 6, holds: [["ferry", "moved to board"], ["speed", "18"], ["log_speed", "18"], ["board", "moved into announce"]], say: "Passing a String to a function moves it too. The parameter name becomes the owner.",
    ask: { q: "After this call, may main still use board?", options: ["Yes, the function only printed it", "No, it moved into announce"], right: 1, why: "What the function does with the value does not matter. The value moved at the call. Using board later would be refused." } },
  { line: 13, holds: [["name (in announce)", "owns \"Lake Spirit\""]], out: "Now boarding: Lake Spirit", say: "Inside announce, name owns the text. The names of main are not visible here." },
  { line: 14, holds: [["name (in announce)", "thrown away"]], say: "announce ends. Its owner name ends, and with it the text is thrown away. Its memory is free again.",
    ask: { q: "announce ends here. What happens to the text \"Lake Spirit\"?", options: ["It goes back to board", "It is thrown away", "It stays until main ends"], right: 1, why: "The owner of the text was name, and name ends with its block. Nothing gives the text back, because announce returns nothing." } },
  { line: 7, holds: [["ferry", "moved to board"], ["speed", "18"], ["log_speed", "18"], ["board", "moved into announce"], ["spare", "owns \"Swan\""]], say: "Back in main. A new String, owned by spare." },
  { line: 8, holds: [["ferry", "moved to board"], ["speed", "18"], ["log_speed", "18"], ["board", "moved into announce"], ["spare", "owns \"Swan\""], ["ticket", "owns its own \"Swan\""]], say: "clone makes a second, separate text. Each name owns one.",
    ask: { q: "How many texts \"Swan\" are in memory after this line?", options: ["One, shared by two names", "Two"], right: 1, why: "clone copies the text itself. Each copy has one owner. Changing one would not change the other." } },
  { line: 9, holds: [["ferry", "moved to board"], ["speed", "18"], ["log_speed", "18"], ["board", "moved into announce"], ["spare", "owns \"Swan\""], ["ticket", "owns its own \"Swan\""]], out: "18 18 Swan Swan", say: "All four names still hold a value, so all four may be printed." },
  { line: 10, holds: [["spare", "thrown away"], ["ticket", "thrown away"]], say: "main ends. Its owners end, and their texts are thrown away. ferry and board hold nothing any more, so there is nothing to throw away for them. Each text is freed exactly once." },
];
/** What the real compiler says if a line right after `after` prints the name. Tested in the unit test. */
export const OWNER_PROBES: readonly { after: number; name: string; ok: boolean }[] = [
  { after: 4, name: "speed", ok: true }, { after: 5, name: "ferry", ok: false }, { after: 6, name: "board", ok: false }, { after: 8, name: "spare", ok: true },
];
const OWNER_GOALS = [["end", "Follow every line to the end of main."], ["answers", "Answer four questions right at the first try."]] as const;

export function OwnerLabRs() {
  const [i, setI] = useState(0);
  const [answer, setAnswer] = useState<Record<number, number>>({});
  const step = OWNER_STEPS[i];
  const asked = step.ask && !(i in answer);
  const won = new Set<string>();
  if (i === OWNER_STEPS.length - 1) won.add("end");
  if (OWNER_STEPS.filter((s, k) => s.ask && answer[k] === s.ask.right).length >= 4) won.add("answers");
  const screen = OWNER_STEPS.slice(0, asked ? i : i + 1).filter((s) => s.out).map((s) => s.out).join("\n");
  const shown = asked ? (OWNER_STEPS[i - 1]?.holds ?? []) : step.holds;
  return (
    <section className="box turn lab" aria-label="Who owns what">
      <div className="head"><span>Who owns what?</span>{count(won, OWNER_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Go through the program one line at a time. After each line, the table shows what each name holds.</p>
        <CodeView code={OWNER_RS} language="rust" active={step.line} label="The program" />
        <div aria-live="polite">
          {asked ? <div>
            <p><b>Line {step.line}.</b> {step.ask!.q}</p>
            <div className="row" role="group" aria-label="Your answer">{step.ask!.options.map((o, k) => <button key={o} type="button" className="btn" onClick={() => setAnswer({ ...answer, [i]: k })}>{o}</button>)}</div>
          </div> : <div>
            {step.ask && <div className={`result${answer[i] === step.ask.right ? " good" : ""}`}><b>{answer[i] === step.ask.right ? "Right." : `Not quite. The answer: ${step.ask.options[step.ask.right]}.`}</b><p>{step.ask.why}</p></div>}
            <p className="lab-says"><b>Line {step.line}.</b> {step.say}</p>
          </div>}
        </div>
        <table>
          <caption className="sr">What each name holds after line {step.line}</caption>
          <thead><tr><th scope="col">Name</th><th scope="col">Holds</th></tr></thead>
          <tbody>{shown.map(([n, h]) => <tr key={n}><td><code>{n}</code></td><td>{h}</td></tr>)}</tbody>
        </table>
        <p className="muted">The screen so far:</p>
        <pre tabIndex={0} className="out" style={wrap}>{screen || " "}</pre>
        <div className="row">
          <button type="button" className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>Back one line</button>
          <button type="button" className="btn" disabled={i === OWNER_STEPS.length - 1 || !!asked} onClick={() => setI(i + 1)}>Next line</button>
          <button type="button" className="btn" onClick={() => { setI(0); setAnswer({}); }}>Start again</button>
        </div>
        <Goals items={OWNER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Borrowing and &mut: will Rust accept it? ---------- */
type Case = { id: string; name: string; code: string; says?: string; shows?: string; why: string };
const SHOW_FN = "\n\nfn show(name: &String) {\n    println!(\"{}\", name);\n}\n";
export const BORROW_CASES: readonly Case[] = [
  { id: "twice", name: "Lend it twice", code: `fn main() {\n    let ferry = String::from("Swan");\n    show(&ferry);\n    show(&ferry);\n    println!("Owner: {}", ferry);\n}${SHOW_FN}`, shows: "Swan\nSwan\nOwner: Swan\n", why: "Each & lends the text for the call and gets it back at the end. ferry stays the owner the whole time." },
  { id: "moved", name: "Move, then lend", code: `fn main() {\n    let ferry = String::from("Swan");\n    let board = ferry;\n    show(&ferry);\n    println!("{}", board);\n}${SHOW_FN}`, says: "borrow of moved value: `ferry`", why: "You can only lend what you own. After the move, ferry is empty, so there is nothing to lend." },
  { id: "readers", name: "Three readers at once", code: `fn main() {\n    let ferry = String::from("Swan");\n    let a = &ferry;\n    let b = &ferry;\n    let c = &ferry;\n    println!("{} {} {}", a, b, c);\n}\n`, shows: "Swan Swan Swan\n", why: "Any number of & borrows may exist at the same time. Readers do not disturb each other." },
  { id: "change", name: "Change through &", code: `fn main() {\n    let mut ferry = String::from("Swan");\n    shout(&ferry);\n    println!("{}", ferry);\n}\n\nfn shout(name: &String) {\n    name.push_str("!");\n}\n`, says: "cannot borrow `*name` as mutable, as it is behind a `&` reference", why: "A & borrow is for looking only. To change the value, the function needs a different kind of borrow: &mut, in the next lesson." },
  { id: "move-while-lent", name: "Move while it is lent", code: `fn main() {\n    let ferry = String::from("Swan");\n    let look = &ferry;\n    let board = ferry;\n    println!("{} {}", look, board);\n}\n`, says: "cannot move out of `ferry` because it is borrowed", why: "look still needs the text in the last line. If the text moved away, look would point at nothing. Rust does not allow that." },
  { id: "after-last-use", name: "Move after the last look", code: `fn main() {\n    let ferry = String::from("Swan");\n    let look = &ferry;\n    println!("{}", look);\n    let board = ferry;\n    println!("{}", board);\n}\n`, shows: "Swan\nSwan\n", why: "A borrow lasts only until its last use. look is used for the last time in line 4, so in line 5 the text is free to move." },
  { id: "str", name: "A String and a fixed text, both as &str", code: `fn main() {\n    let ferry = String::from("Swan");\n    tell(&ferry);\n    tell("Osprey");\n}\n\nfn tell(name: &str) {\n    println!("{}", name);\n}\n`, shows: "Swan\nOsprey\n", why: "&str is a borrowed text. &ferry can be lent as a &str, and a text in quotes is a &str already. So one function takes both." },
];
export const MUT_CASES: readonly Case[] = [
  { id: "one", name: "One &mut", code: `fn main() {\n    let mut board = String::from("Swan");\n    late(&mut board);\n    println!("{}", board);\n}\n\nfn late(text: &mut String) {\n    text.push_str(" (late)");\n}\n`, shows: "Swan (late)\n", why: "One changing borrow at a time is fine. After the call, the owner sees the change." },
  { id: "no-mut", name: "&mut of a name without mut", code: `fn main() {\n    let board = String::from("Swan");\n    late(&mut board);\n    println!("{}", board);\n}\n\nfn late(text: &mut String) {\n    text.push_str(" (late)");\n}\n`, says: "cannot borrow `board` as mutable, as it is not declared as mutable", why: "Only a name made with let mut may be changed, also through a borrow." },
  { id: "two-mut", name: "Two &mut at the same time", code: `fn main() {\n    let mut board = String::from("Swan");\n    let a = &mut board;\n    let b = &mut board;\n    a.push_str("!");\n    b.push_str("?");\n    println!("{}", board);\n}\n`, says: "cannot borrow `board` as mutable more than once at a time", why: "a is still used in line 5 when b is made. Two writers at once could get in each other's way, so Rust refuses." },
  { id: "one-after-other", name: "Two &mut, one after the other", code: `fn main() {\n    let mut board = String::from("Swan");\n    let a = &mut board;\n    a.push_str("!");\n    let b = &mut board;\n    b.push_str("?");\n    println!("{}", board);\n}\n`, shows: "Swan!?\n", why: "a is used for the last time in line 4. Its borrow has ended before b is made. One after the other is fine." },
  { id: "read-while-write", name: "Read while it is lent for changing", code: `fn main() {\n    let mut board = String::from("Swan");\n    let w = &mut board;\n    println!("{}", board);\n    w.push_str("!");\n}\n`, says: "cannot borrow `board` as immutable because it is also borrowed as mutable", why: "w still needs its borrow in line 5. While a writer holds the value, nobody may read it, not even the owner." },
  { id: "read-then-write", name: "Read, then change", code: `fn main() {\n    let mut board = String::from("Swan");\n    let r = &board;\n    println!("{}", r);\n    board.push_str("!");\n    println!("{}", board);\n}\n`, shows: "Swan\nSwan!\n", why: "The reader r is finished after line 4. Then the owner may change the value again." },
  { id: "change-while-read", name: "Change while someone reads", code: `fn main() {\n    let mut board = String::from("Swan");\n    let r = &board;\n    board.push_str("!");\n    println!("{}", r);\n}\n`, says: "cannot borrow `board` as mutable because it is also borrowed as immutable", why: "r still reads in line 5. Changing the text under its eyes is not allowed. Use r first, then change." },
];
const CASE_GOALS = [["all", "Try every case."], ["five", "Predict five cases right at the first try."]] as const;

function CaseLab({ title, cases }: { title: string; cases: readonly Case[] }) {
  const [id, setId] = useState(cases[0].id);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const c = cases.find((x) => x.id === id)!;
  const tried = id in first;
  const won = new Set<string>();
  if (cases.every((x) => x.id in first)) won.add("all");
  if (Object.values(first).filter(Boolean).length >= 5) won.add("five");
  return (
    <section className="box turn lab" aria-label={title}>
      <div className="head"><span>{title}</span>{count(won, CASE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a case. Read the program, and predict: does Rust accept it?</p>
        <div className="row" role="group" aria-label="Choose a case">{cases.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}{x.id in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={c.code} language="rust" label={`Case: ${c.name}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !c.says })}>Rust accepts it</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !!c.says })}>Rust refuses it</button></div>}
        <div aria-live="polite">{tried && <div className={`result${first[id] ? " good" : ""}`}>
          <b>{first[id] ? "You predicted it." : "It is the other way round."}</b>
          <p>{c.says ? "Rust refuses, and no program is made. It says:" : "Rust accepts it. The program shows:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{c.says ? `error: ${c.says}` : c.shows}</pre>
          <p>{c.why}</p>
        </div>}</div>
        <Goals items={CASE_GOALS} won={won} />
      </div>
    </section>
  );
}
export const BorrowLabRs = () => <CaseLab title="Lend it, or not?" cases={BORROW_CASES} />;
export const MutBorrowLabRs = () => <CaseLab title="Who may change it, and when?" cases={MUT_CASES} />;

/* ---------- Lists: Vec. Push, then ask for a position ---------- */
export const INDEX_START = [450, 250, 900] as const;
const INDEX_MORE = [300, 120, 680];
/** What `fares[i]` gives for this list: the value, or the panic message of the real program. */
export function indexRs(list: readonly number[], i: number): { value?: number; panic?: string } {
  return i < list.length ? { value: list[i] } : { panic: `index out of bounds: the len is ${list.length} but the index is ${i}` };
}
/** The program that the lab stands for. The test runs it with the real compiler. */
export const indexProgram = (list: readonly number[], i: number) =>
  `fn main() {\n    let fares = vec![${list.join(", ")}];\n    let i: usize = "${i}".parse().unwrap();\n    println!("{}", fares[i]);\n}\n`;
const INDEX_GOALS = [["panic", "Make the program panic once."], ["grow", "Push until the list has six fares, and read position 5."]] as const;

export function IndexLabRs() {
  const [list, setList] = useState<number[]>([...INDEX_START]);
  const [i, setI] = useState<number | null>(null);
  const [panicked, setPanicked] = useState(false);
  const [six, setSix] = useState(false);
  const r = i === null ? null : indexRs(list, i);
  const won = new Set<string>();
  if (panicked) won.add("panic");
  if (six) won.add("grow");
  const ask = (n: number) => { setI(n); if (n >= list.length) setPanicked(true); if (n === 5 && list.length === 6) setSix(true); };
  const code = `let mut fares = vec![${INDEX_START.join(", ")}];\n${list.slice(INDEX_START.length).map((x) => `fares.push(${x});`).join("\n")}${list.length > INDEX_START.length ? "\n" : ""}println!("{}", fares.len());   // ${list.length}${i === null ? "" : `\nprintln!("{}", fares[${i}]);`}`;
  return (
    <section className="box turn lab" aria-label="Positions in a Vec">
      <div className="head"><span>Positions in a Vec</span>{count(won, INDEX_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Push fares onto the list, then ask for a position. Positions start at 0.</p>
        <CodeView code={code} language="rust" label="The program so far" />
        <ol start={0} className="log" aria-label="The list">{list.map((x, k) => <li key={k}>position {k}: <b>{x}</b></li>)}</ol>
        <div className="row">
          <button type="button" className="btn" disabled={list.length >= 6} onClick={() => { setList([...list, INDEX_MORE[list.length - INDEX_START.length]]); setI(null); }}>Push {INDEX_MORE[list.length - INDEX_START.length] ?? "more"}</button>
          <button type="button" className="btn" onClick={() => { setList([...INDEX_START]); setI(null); }}>Start again</button>
        </div>
        <div className="row" role="group" aria-label="Ask for a position">{[0, 1, 2, 3, 4, 5].map((n) => <button key={n} type="button" className="btn" aria-pressed={i === n} onClick={() => ask(n)}>fares[{n}]</button>)}</div>
        <div aria-live="polite">{r && <div className={`result${r.panic ? "" : " good"}`}>
          <b>{r.panic ? "The program panicked." : `fares[${i}] is ${r.value}.`}</b>
          <p>{r.panic ? `The list has ${list.length} fares, so the last position is ${list.length - 1}. Rust checks every position while the program runs, and stops it rather than read memory that is not part of the list:` : `Position ${i} is fare number ${i! + 1}. The list has ${list.length} fares, at positions 0 to ${list.length - 1}.`}</p>
          {r.panic && <pre tabIndex={0} className="out" style={wrap}>{`The program panicked: ${r.panic}`}</pre>}
        </div>}</div>
        <Goals items={INDEX_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Going through a Vec: which loop, and what is left afterwards? ---------- */
const loopCase = (mut: boolean, head: string, body: string) => `fn main() {\n    let ${mut ? "mut " : ""}fares = vec![450, 250, 900];\n    for ${head} {\n        ${body}\n    }\n    println!("{:?}", fares);\n}\n`;
export const LOOP_CASES: readonly Case[] = [
  { id: "look", name: "for fare in &fares, then print", code: loopCase(false, "fare in &fares", 'println!("{}", fare);'), shows: "450\n250\n900\n[450, 250, 900]\n", why: "&fares lends the list to the loop. Each turn, fare borrows one value. After the loop, the owner still has its list." },
  { id: "take", name: "for fare in fares, then print", code: loopCase(false, "fare in fares", 'println!("{}", fare);'), says: "borrow of moved value: `fares`", why: "Without &, the loop takes the list. Each value moves into fare and is thrown away after its turn. Nothing is left to print." },
  { id: "change", name: "for fare in &mut fares, add 50", code: loopCase(true, "fare in &mut fares", "*fare += 50;"), shows: "[500, 300, 950]\n", why: "&mut fares lends the list for changing. *fare is the value in the list, so the list itself changes." },
  { id: "change-look", name: "for fare in &fares, add 50", code: loopCase(true, "fare in &fares", "*fare += 50;"), says: "cannot assign to `*fare`, which is behind a `&` reference", why: "& lends for looking only. To change the values, the loop needs &mut fares." },
  { id: "no-star", name: "for fare in &mut fares, add 50 without *", code: loopCase(true, "fare in &mut fares", "fare += 50;"), says: "binary assignment operation `+=` cannot be applied to type `&mut {integer}`", why: "fare is the borrow, not the number. *fare reaches the number in the list." },
  { id: "position", name: "for i in 0..fares.len(), add 50", code: loopCase(true, "i in 0..fares.len()", "fares[i] += 50;"), shows: "[500, 300, 950]\n", why: "A loop over positions works too. It is longer, and it can go wrong at the end of the list, so use it only when you need the position." },
];
export const LoopLabRs = () => <CaseLab title="Which loop, and what is left?" cases={LOOP_CASES} />;

/* ---------- Working with text: one messy line, many tools ---------- */
export const TEXT_LINE = "  Old Mill  2 1 ";
/** Each tool, the exact expression, and what `println!("{:?}", ...)` shows for it. Tested against the real compiler. */
export const TEXT_TOOLS: readonly { id: string; expr: string; shows: string; why: string }[] = [
  { id: "trim", expr: "line.trim()", shows: '"Old Mill  2 1"', why: "trim takes away the spaces at the start and at the end. The two spaces in the middle stay." },
  { id: "upper", expr: "line.to_uppercase()", shows: '"  OLD MILL  2 1 "', why: "A new String with capital letters. Spaces and digits stay as they are." },
  { id: "len", expr: "line.len()", shows: "16", why: "The length counts every byte, also the spaces. For these letters, one character is one byte." },
  { id: "trim-len", expr: "line.trim().len()", shows: "13", why: "First trim, then count: three spaces less." },
  { id: "words", expr: "line.split_whitespace().collect::<Vec<&str>>()", shows: '["Old", "Mill", "2", "1"]', why: "split_whitespace cuts at every group of spaces and ignores the spaces at the ends. collect puts the pieces into a list, and ::<Vec<&str>> says which kind of list." },
  { id: "split", expr: "line.split(' ').collect::<Vec<&str>>()", shows: '["", "", "Old", "Mill", "", "2", "1", ""]', why: "split(' ') cuts at every single space. Between two spaces, it finds an empty piece. That is why split_whitespace is better for words." },
  { id: "contains", expr: "line.contains(\"mill\")", shows: "false", why: "contains looks for exactly these characters. A small m is not a capital M." },
  { id: "lower-contains", expr: "line.to_lowercase().contains(\"mill\")", shows: "true", why: "Change to small letters first, then search. Now the case does not matter." },
  { id: "starts", expr: "line.starts_with(\"Old\")", shows: "false", why: "The line starts with two spaces, not with Old." },
  { id: "trim-starts", expr: "line.trim().starts_with(\"Old\")", shows: "true", why: "After trim, the first characters are Old." },
  { id: "replace", expr: "line.trim().replace(\" \", \"_\")", shows: '"Old_Mill__2_1"', why: "replace makes a new String with every space changed. The two spaces in the middle become two _." },
];
export const textProgram = (expr: string) => `fn main() {\n    let line = "${TEXT_LINE}";\n    println!("{:?}", ${expr});\n}\n`;
const TEXT_GOALS = [["six", "Try six tools."], ["all", "Try every tool."]] as const;

export function TextLabRs() {
  const [id, setId] = useState<string | null>(null);
  const [tried, setTried] = useState<Set<string>>(new Set());
  const t = TEXT_TOOLS.find((x) => x.id === id);
  const won = new Set<string>();
  if (tried.size >= 6) won.add("six");
  if (tried.size === TEXT_TOOLS.length) won.add("all");
  const pick = (k: string) => { setId(k); const s = new Set(tried); s.add(k); setTried(s); };
  return (
    <section className="box turn lab" aria-label="Tools for text">
      <div className="head"><span>One messy line, many tools</span>{count(won, TEXT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Pim typed this line at the window. The quotes show where it begins and ends. Choose a tool, and say aloud what you expect before you look.</p>
        <pre tabIndex={0} className="out" style={wrap}>{`let line = "${TEXT_LINE}";`}</pre>
        <div className="row" role="group" aria-label="Choose a tool">{TEXT_TOOLS.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => pick(x.id)}><code>{x.expr.replace("::<Vec<&str>>", "")}</code></button>)}</div>
        <div aria-live="polite">{t && <div className="result good">
          <b><code>{`println!("{:?}", ${t.expr});`}</code></b>
          <pre tabIndex={0} className="out" style={wrap}>{t.shows}</pre>
          <p>{t.why}</p>
        </div>}</div>
        <Goals items={TEXT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- HashMap: count tickets by port ---------- */
export type MapOp = { kind: "sell"; port: string } | { kind: "remove"; port: string } | { kind: "set"; port: string; n: number };
export const MAP_PORTS = ["Reed Point", "Ash Bay", "Old Mill"] as const;
/** The line of Rust for one action. */
export const mapLine = (op: MapOp) =>
  op.kind === "sell" ? `*counts.entry("${op.port}").or_insert(0) += 1;` : op.kind === "remove" ? `counts.remove("${op.port}");` : `counts.insert("${op.port}", ${op.n});`;
/** The table after all actions, sorted by key, as the program prints it. */
export function mapAfter(ops: readonly MapOp[]): [string, number][] {
  const m = new Map<string, number>();
  for (const op of ops) {
    if (op.kind === "sell") m.set(op.port, (m.get(op.port) ?? 0) + 1);
    else if (op.kind === "remove") m.delete(op.port);
    else m.set(op.port, op.n);
  }
  return [...m.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
}
export const mapProgram = (ops: readonly MapOp[]) =>
  `use std::collections::HashMap;\n\nfn main() {\n    let mut counts: HashMap<&str, u32> = HashMap::new();\n${ops.map((o) => `    ${mapLine(o)}\n`).join("")}    let mut ports: Vec<&&str> = counts.keys().collect();\n    ports.sort();\n    for port in ports {\n        println!("{}: {}", port, counts[port]);\n    }\n}\n`;
const MAP_GOALS = [["three", "Have all three ports in the table."], ["gone", "Remove a port, then sell to it again."]] as const;

export function MapLabRs() {
  const [ops, setOps] = useState<MapOp[]>([]);
  const [say, setSay] = useState("The table is empty. Sell a ticket.");
  const table = mapAfter(ops);
  const won = new Set<string>();
  if (table.length === 3) won.add("three");
  if (ops.some((o, k) => o.kind === "remove" && ops.slice(k + 1).some((p) => p.kind === "sell" && p.port === o.port))) won.add("gone");
  const act = (op: MapOp) => {
    const before = new Map(mapAfter(ops));
    setOps([...ops, op]);
    if (op.kind === "sell") setSay(before.has(op.port) ? `${op.port} was in the table, so entry found it, and += 1 made it ${before.get(op.port)! + 1}.` : `${op.port} was not in the table. or_insert(0) put it in with 0, then += 1 made it 1.`);
    else if (op.kind === "remove") setSay(before.has(op.port) ? `${op.port} and its count are gone from the table.` : `${op.port} was not in the table. remove does nothing then, and does not panic.`);
    else setSay(`insert puts ${op.n} for ${op.port}. ${before.has(op.port) ? `The old value ${before.get(op.port)} is replaced.` : "The key was new."}`);
  };
  return (
    <section className="box turn lab" aria-label="Counting with a HashMap">
      <div className="head"><span>Counting tickets by port</span>{count(won, MAP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each button runs one line of Rust on the table <code>counts</code>. The table is shown sorted by name, as a good program prints it.</p>
        <div className="row" role="group" aria-label="Sell a ticket">{MAP_PORTS.map((p) => <button key={p} type="button" className="btn" onClick={() => act({ kind: "sell", port: p })}>Sell: {p}</button>)}</div>
        <div className="row" role="group" aria-label="Other actions">
          {MAP_PORTS.map((p) => <button key={p} type="button" className="btn" onClick={() => act({ kind: "remove", port: p })}>Remove {p}</button>)}
          <button type="button" className="btn" onClick={() => act({ kind: "set", port: "Ash Bay", n: 10 })}>Insert Ash Bay: 10</button>
          <button type="button" className="btn" onClick={() => { setOps([]); setSay("The table is empty. Sell a ticket."); }}>Start again</button>
        </div>
        {ops.length > 0 && <CodeView code={mapLine(ops[ops.length - 1])} language="rust" numbers={false} label="The last line that ran" />}
        <p className="lab-says" aria-live="polite">{say}</p>
        <table>
          <caption className="sr">The table, sorted by port</caption>
          <thead><tr><th scope="col">Key (port)</th><th scope="col">Value (tickets)</th></tr></thead>
          <tbody>{table.length ? table.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>) : <tr><td colSpan={2}>(empty)</td></tr>}</tbody>
        </table>
        <Goals items={MAP_GOALS} won={won} />
      </div>
    </section>
  );
}
