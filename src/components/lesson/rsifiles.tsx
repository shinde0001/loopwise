"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the Rust Intermediate modules "Programs in several files" and "Working with files".
   The programs and rules are exported, so tests/unit/rsifiles.test.ts can check them against the real compiler. */

const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

/* ---------- Modules and pub: which path does the compiler accept? ---------- */
export const PATH_TREE_RS = `mod fares {
    fn base() -> u32 {
        400
    }

    pub fn adult() -> u32 {
        base() + 50
    }

    pub mod night {
        pub fn adult() -> u32 {
            super::adult() + super::base() / 4
        }
    }

    mod staff {
        pub fn adult() -> u32 {
            0
        }
    }
}
`;
/** `says` is the first error of the compiler; without it, the program prints `shows`. */
export const PATH_CALLS: readonly { call: string; says?: string; shows?: string; why: string }[] = [
  { call: "fares::adult()", shows: "450", why: "adult is pub, and fares is at the top, next to main. Every step of the path is visible." },
  { call: "fares::base()", says: "function `base` is private", why: "base has no pub. Only fares and the modules inside it may call it, and main is outside." },
  { call: "fares::night::adult()", shows: "550", why: "night is a pub mod and its adult is pub. Inside, super::base() is allowed, because a child sees the private things of its parent." },
  { call: "fares::staff::adult()", says: "module `staff` is private", why: "The function is pub, but the room it lives in is not. Every step of a path must be visible from where you stand." },
  { call: "adult()", says: "cannot find function `adult` in this scope", why: "main lives at the top. There is no adult at the top, only inside fares. Without a path or a use line, the name is unknown." },
  { call: "crate::fares::adult()", shows: "450", why: "crate:: starts the walk at the top of the program. From main, that is the same place, so it is the same function." },
  { call: "night::adult()", says: "cannot find module or crate `night` in this scope", why: "night is not at the top, it is inside fares. A use fares::night; line would make this short path work." },
];
export const pathProgram = (call: string) => `${PATH_TREE_RS}\nfn main() {\n    println!("{}", ${call});\n}\n`;
const PATH_GOALS = [["refused", "Find three calls that the compiler refuses."], ["right", "Predict four calls correctly at the first try."]] as const;

export function PathLabRsi() {
  const [at, setAt] = useState(0);
  const [first, setFirst] = useState<Record<number, boolean>>({});
  const c = PATH_CALLS[at];
  const tried = at in first;
  const won = new Set<string>();
  if (Object.keys(first).filter((k) => PATH_CALLS[Number(k)].says).length >= 3) won.add("refused");
  if (Object.values(first).filter(Boolean).length >= 4) won.add("right");
  return (
    <section className="box turn lab" aria-label="Which path works">
      <div className="head"><span>Which path works?</span>{count(won, PATH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The module <code>fares</code> stays the same. Choose the call that main makes, and predict.</p>
        <div className="row" role="group" aria-label="Choose the call in main">{PATH_CALLS.map((x, i) => <button key={x.call} type="button" className="btn" aria-pressed={i === at} onClick={() => setAt(i)}><code>{x.call}</code>{i in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={pathProgram(c.call)} language="rust" label={`The program with the call ${c.call}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [at]: !c.says })}>It builds</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [at]: !!c.says })}>The compiler refuses</button></div>}
        <div aria-live="polite">{tried && <div className={`result${first[at] ? " good" : ""}`}>
          <b>{first[at] ? "You predicted it." : "It is the other way round."}</b>
          <p>{c.says ? "The compiler refuses. It says:" : "It builds, and the program prints:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{c.says ? `error: ${c.says}` : c.shows}</pre>
          <p>{c.why}</p>
        </div>}</div>
        <Goals items={PATH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Cargo: which versions does a requirement allow? ---------- */
type V = readonly [number, number, number];
const ver = (t: string): V => { const [a = 0, b = 0, c = 0] = t.split(".").map(Number); return [a, b, c]; };
const cmp = (a: V, b: V) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
/** The lowest allowed version and the first version that is too new (or the only one, for "="), as the Cargo book defines them. */
export function versionRange(req: string): { from: V; below: V | null; exact: boolean } {
  const op = /^[~=^]/.test(req) ? req[0] : "^";
  const body = req.replace(/^[~=^]/, "");
  const n = body.split(".").length;
  const from = ver(body);
  if (op === "=") return { from, below: null, exact: true };
  if (op === "~") return { from, below: n === 1 ? [from[0] + 1, 0, 0] : [from[0], from[1] + 1, 0], exact: false };
  if (from[0] > 0 || n === 1) return { from, below: [from[0] + 1, 0, 0], exact: false };
  if (from[1] > 0 || n === 2) return { from, below: [0, from[1] + 1, 0], exact: false };
  return { from, below: [0, 0, from[2] + 1], exact: false };
}
export function versionAllows(req: string, version: string) {
  const r = versionRange(req), v = ver(version);
  return r.exact ? cmp(v, r.from) === 0 : cmp(v, r.from) >= 0 && cmp(v, r.below!) < 0;
}
export const rangeText = (req: string) => { const r = versionRange(req); return r.exact ? `only ${r.from.join(".")}` : `from ${r.from.join(".")}, below ${r.below!.join(".")}`; };
export const VERSION_REQS = ["1.4.2", "1.4", "~1.4", "=1.4.2", "0.8", "0.0.3"] as const;
export const VERSION_FOUND: Record<(typeof VERSION_REQS)[number], readonly string[]> = {
  "1.4.2": ["1.4.1", "1.4.2", "1.10.0", "2.0.0"],
  "1.4": ["1.4.0", "1.5.3", "1.3.9", "2.1.0"],
  "~1.4": ["1.4.0", "1.4.9", "1.5.0", "2.4.0"],
  "=1.4.2": ["1.4.2", "1.4.3", "1.4.1", "2.4.2"],
  "0.8": ["0.8.0", "0.8.12", "0.9.0", "1.0.0"],
  "0.0.3": ["0.0.3", "0.0.4", "0.1.0", "0.0.2"],
};
const VERSION_GOALS = [["all", "Predict all four versions of one requirement correctly."], ["zero", "Predict a requirement below 1.0 correctly."]] as const;

export function VersionLabRsi() {
  const [req, setReq] = useState<(typeof VERSION_REQS)[number]>(VERSION_REQS[0]);
  const [guess, setGuess] = useState<Record<string, boolean>>({});
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const [won, setWon] = useState<Set<string>>(new Set());
  const found = VERSION_FOUND[req];
  const key = (v: string) => `${req}|${v}`;
  const ready = found.every((v) => key(v) in guess);
  const reveal = () => {
    setShown({ ...shown, [req]: true });
    if (found.every((v) => guess[key(v)] === versionAllows(req, v))) {
      const w = new Set(won); w.add("all"); if (req.startsWith("0")) w.add("zero"); setWon(w);
    }
  };
  return (
    <section className="box turn lab" aria-label="Which versions fit">
      <div className="head"><span>Which versions may Cargo use?</span>{count(won, VERSION_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the line in Cargo.toml. Then say for each version whether it fits, and check.</p>
        <div className="row" role="group" aria-label="Choose the requirement">{VERSION_REQS.map((r) => <button key={r} type="button" className="btn" aria-pressed={r === req} onClick={() => setReq(r)}><code>chrono = &quot;{r}&quot;</code></button>)}</div>
        {found.map((v) => {
          const g = guess[key(v)], ok = versionAllows(req, v);
          return (
            <div className="row" role="group" key={v} aria-label={`Version ${v}`}>
              <code>{v}</code>
              <button type="button" className="btn" aria-pressed={g === true} disabled={shown[req]} onClick={() => setGuess({ ...guess, [key(v)]: true })}>fits</button>
              <button type="button" className="btn" aria-pressed={g === false} disabled={shown[req]} onClick={() => setGuess({ ...guess, [key(v)]: false })}>does not fit</button>
              {shown[req] && <span>{ok ? "fits" : "does not fit"}{g === ok ? " (you were right)" : " (look again)"}</span>}
            </div>
          );
        })}
        <div className="row"><button type="button" className="btn" disabled={!ready || shown[req]} onClick={reveal}>Check</button></div>
        <p className="lab-says" aria-live="polite">{shown[req] ? `"${req}" allows ${rangeText(req)}.` : ready ? "Ready. Press Check." : "Choose fits or does not fit for each version."}</p>
        <Goals items={VERSION_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Testing: what does a failing check say? ---------- */
export const assertProgram = (check: string) => `fn fare(age: u32) -> u32 {
    if age < 16 { 250 } else { 450 }
}

fn main() {
    ${check};
    println!("The check passed");
}
`;
/** `panic` is the message after "The program panicked:", without the line; without it, the program prints "The check passed". */
export const ASSERT_CHECKS: readonly { check: string; panic?: string; why: string }[] = [
  { check: "assert_eq!(fare(15), 250)", why: "15 is below the border on both versions of the rule, so the old mistake is invisible here. This is the kind of check that Pim did by hand." },
  { check: "assert_eq!(fare(16), 250)", panic: "assertion `left == right` failed\n  left: 450\n right: 250", why: "The border. fare(16) gave 450, the check wanted 250. Left is what the code gave, right is what you wrote." },
  { check: "assert!(fare(16) == 250)", panic: "assertion failed: fare(16) == 250", why: "assert! only knows that the condition was false. It repeats the condition, but cannot show the value that fare gave." },
  { check: 'assert!(fare(16) == 250, "16 pays the child fare, got {}", fare(16))', panic: "16 pays the child fare, got 450", why: "With a message, the panic shows your words and the value. This is the message somebody reads at night when the build fails." },
  { check: "assert_ne!(fare(16), fare(30))", panic: "assertion `left != right` failed\n  left: 450\n right: 450", why: "assert_ne! wants two different values. 16 and 30 both pay 450 with the old mistake, so this check finds it too, from another side." },
  { check: "assert!(fare(70) > fare(10))", why: "Adults pay more than children: true on both versions of the rule. A check can hold and still miss a bug." },
];
const ASSERT_GOALS = [["fail", "Find three checks that catch the mistake."], ["right", "Predict five checks correctly at the first try."]] as const;

export function AssertLabRsi() {
  const [at, setAt] = useState(0);
  const [first, setFirst] = useState<Record<number, boolean>>({});
  const c = ASSERT_CHECKS[at];
  const tried = at in first;
  const won = new Set<string>();
  if (Object.keys(first).filter((k) => ASSERT_CHECKS[Number(k)].panic).length >= 3) won.add("fail");
  if (Object.values(first).filter(Boolean).length >= 5) won.add("right");
  return (
    <section className="box turn lab" aria-label="What a failing check says">
      <div className="head"><span>What does the check say?</span>{count(won, ASSERT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The function has the old mistake, <code>age &lt; 16</code>. Choose a check for line 6.</p>
        <div className="row" role="group" aria-label="Choose the check">{ASSERT_CHECKS.map((x, i) => <button key={x.check} type="button" className="btn" aria-pressed={i === at} onClick={() => setAt(i)}><code>{x.check.replace(/, ".*$/, ", \"...\")")}</code>{i in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={assertProgram(c.check)} language="rust" label={`The program with the check ${c.check}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [at]: !c.panic })}>It holds</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [at]: !!c.panic })}>It panics</button></div>}
        <div aria-live="polite">{tried && <div className={`result${first[at] ? " good" : ""}`}>
          <b>{first[at] ? "You predicted it." : "It is the other way round."}</b>
          <p>{c.panic ? "The program panicked:" : "The program prints:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{c.panic ?? "The check passed"}</pre>
          <p>{c.why}</p>
        </div>}</div>
        <Goals items={ASSERT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Reading files: a missing file, an empty file, and three ways to read ---------- */
export const READ_FILES = [
  { id: "three", name: "bookings.txt has 3 lines", data: "Swan,Ash Bay,3\nHeron,Old Mill,2\nSwan,Reed Point,1\n" },
  { id: "empty", name: "bookings.txt is empty", data: "" },
  { id: "none", name: "there is no bookings.txt", data: null },
] as const;
export const READ_WAYS = [
  { id: "unwrap", name: "unwrap", code: 'let text = fs::read_to_string("bookings.txt").unwrap();\n    println!("{} bookings", text.lines().count());' },
  { id: "expect", name: "expect", code: 'let text = fs::read_to_string("bookings.txt").expect("bookings.txt should be in the folder");\n    println!("{} bookings", text.lines().count());' },
  { id: "match", name: "match", code: 'match fs::read_to_string("bookings.txt") {\n        Ok(text) => println!("{} bookings", text.lines().count()),\n        Err(e) => println!("No bookings today: {}", e),\n    }' },
] as const;
type ReadFile = (typeof READ_FILES)[number]["id"];
type ReadWay = (typeof READ_WAYS)[number]["id"];
export function readProgram(file: ReadFile, way: ReadWay) {
  const f = READ_FILES.find((x) => x.id === file)!, w = READ_WAYS.find((x) => x.id === way)!;
  const main = `// file: main.rs\nuse std::fs;\n\nfn main() {\n    ${w.code}\n    println!("The office stays open");\n}\n`;
  return f.data === null ? main : `${main}# file: bookings.txt\n${f.data}`;
}
const NOT_FOUND = 'Os { code: 2, kind: NotFound, message: "No such file or directory" }';
/** What the real program prints, and the panic message if it panics. */
export function readOutcome(file: ReadFile, way: ReadWay): { stdout: string; panic?: string } {
  const n = file === "three" ? 3 : 0;
  if (file !== "none") return { stdout: `${n} bookings\nThe office stays open\n` };
  if (way === "match") return { stdout: "No bookings today: No such file or directory (os error 2)\nThe office stays open\n" };
  return { stdout: "", panic: way === "unwrap" ? `called \`Result::unwrap()\` on an \`Err\` value: ${NOT_FOUND}` : `bookings.txt should be in the folder: ${NOT_FOUND}` };
}
const READ_SAY: Record<ReadFile, string> = {
  three: "The file is there, so all three ways read it. The way only matters when something goes wrong.",
  empty: "An empty file is not an error. read_to_string gives Ok with an empty String, and lines() finds 0 lines. Even unwrap is happy.",
  none: "",
};
const READ_GOALS = [["calm", "Find the way that keeps the office open without the file."], ["empty", "Find out what an empty file gives."], ["all", "Try all nine combinations."]] as const;

export function FileReadLabRsi() {
  const [file, setFile] = useState<ReadFile>("three");
  const [way, setWay] = useState<ReadWay>("unwrap");
  const [seen, setSeen] = useState<Set<string>>(new Set([`three|unwrap`]));
  const o = readOutcome(file, way);
  const pick = (f: ReadFile, w: ReadWay) => { setFile(f); setWay(w); setSeen(new Set(seen).add(`${f}|${w}`)); };
  const won = new Set<string>();
  if (seen.has("none|match")) won.add("calm");
  if ([...seen].some((s) => s.startsWith("empty|"))) won.add("empty");
  if (seen.size === 9) won.add("all");
  const why = file !== "none" ? READ_SAY[file] : way === "match" ? "The Err arm runs, prints a sentence for people, and the program goes on." : way === "unwrap" ? "unwrap turns the missing file into a panic. The message is for programmers, and the office closes." : "expect panics too, but its message says what the program expected. Better for a quick tool, still wrong for the office.";
  return (
    <section className="box turn lab" aria-label="Three ways to read a file">
      <div className="head"><span>A file, and three ways to read it</span>{count(won, READ_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Choose the situation">{READ_FILES.map((f) => <button key={f.id} type="button" className="btn" aria-pressed={f.id === file} onClick={() => pick(f.id, way)}>{f.name}</button>)}</div>
        <div className="row" role="group" aria-label="Choose the way of reading">{READ_WAYS.map((w) => <button key={w.id} type="button" className="btn" aria-pressed={w.id === way} onClick={() => pick(file, w.id)}>{w.name}</button>)}</div>
        <CodeView code={readProgram(file, way)} language="rust" label="The program" />
        <div aria-live="polite">
          <p>{o.panic ? "The program panicked:" : "The program prints:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{o.panic ?? o.stdout}</pre>
          <p className="lab-says">{why}</p>
        </div>
        <Goals items={READ_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Writing files: which line keeps what was there? ---------- */
export type WriteOp = "write" | "create" | "append" | "appendCreate" | "remove";
export const WRITE_OPS: readonly { id: WriteOp; name: string; code: string }[] = [
  { id: "write", name: "fs::write Tuesday", code: 'fs::write("log.txt", "Tuesday\\n").unwrap();' },
  { id: "create", name: "File::create", code: 'File::create("log.txt").unwrap();' },
  { id: "append", name: "append Wednesday", code: 'match OpenOptions::new().append(true).open("log.txt") {\n        Ok(mut f) => writeln!(f, "Wednesday").unwrap(),\n        Err(e) => println!("append: {:?}", e.kind()),\n    }' },
  { id: "appendCreate", name: "append and create Thursday", code: '{\n        let mut f = OpenOptions::new().append(true).create(true).open("log.txt").unwrap();\n        writeln!(f, "Thursday").unwrap();\n    }' },
  { id: "remove", name: "remove the file", code: 'if let Err(e) = fs::remove_file("log.txt") {\n        println!("remove: {:?}", e.kind());\n    }' },
];
export function writeProgram(ops: readonly WriteOp[]) {
  const fsItems = ["self", ...(ops.includes("create") ? ["File"] : []), ...(ops.some((o) => o.startsWith("append")) ? ["OpenOptions"] : [])];
  const uses = `use std::fs${fsItems.length > 1 ? `::{${fsItems.join(", ")}}` : ""};\n${ops.some((o) => o.startsWith("append")) ? "use std::io::Write;\n" : ""}`;
  const body = ops.map((o) => `    ${WRITE_OPS.find((x) => x.id === o)!.code}\n`).join("");
  return `// file: main.rs\n${uses}\nfn main() {\n${body}    match fs::read_to_string("log.txt") {\n        Ok(text) => print!("{}", text),\n        Err(_) => println!("(no file)"),\n    }\n}\n# file: log.txt\nMonday\n`;
}
/** The file after the operations (null: no file), and what the program printed on the way. */
export function writeAfter(ops: readonly WriteOp[]) {
  let file: string | null = "Monday\n";
  let said = "";
  for (const o of ops) {
    if (o === "write") file = "Tuesday\n";
    else if (o === "create") file = "";
    else if (o === "append") { if (file === null) said += "append: NotFound\n"; else file += "Wednesday\n"; }
    else if (o === "appendCreate") file = (file ?? "") + "Thursday\n";
    else if (file === null) said += "remove: NotFound\n"; else file = null;
  }
  return { file, said, screen: said + (file === null ? "(no file)\n" : file) };
}
const WRITE_SAY: Record<WriteOp, string> = {
  write: "fs::write replaced everything with one line, whatever was there.",
  create: "File::create emptied the file. Nothing was written, so it stays empty.",
  append: "",
  appendCreate: "append with create(true) adds a line at the end, and makes the file first if it is missing.",
  remove: "",
};
const WRITE_GOALS = [["keep", "Add two lines without losing Monday."], ["missing", "Make append alone fail."], ["empty", "Make the file exist, but empty."]] as const;

export function FileWriteLabRsi() {
  const [ops, setOps] = useState<WriteOp[]>([]);
  const now = writeAfter(ops);
  const last = ops.at(-1);
  const won = new Set<string>();
  if (now.file !== null && now.file.startsWith("Monday\n") && now.file.split("\n").length >= 4) won.add("keep");
  if (now.said.includes("append: NotFound")) won.add("missing");
  if (now.file === "") won.add("empty");
  const before = last ? writeAfter(ops.slice(0, -1)).file : null;
  const say = !last ? "log.txt holds one line, Monday. Choose a line of Rust." : last === "append" ? (before === null ? "append(true) alone needs a file that exists. It is missing, so open gave Err with NotFound." : "append(true) added a line at the end. Everything before it stays.") : last === "remove" ? (before === null ? "There is no file to remove, so remove_file gave Err with NotFound." : "The file is gone. Try the two kinds of append now.") : WRITE_SAY[last];
  return (
    <section className="box turn lab" aria-label="Replace or add">
      <div className="head"><span>Replace, or add at the end?</span>{count(won, WRITE_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Run a line on log.txt">
          {WRITE_OPS.map((o) => <button key={o.id} type="button" className="btn" disabled={ops.length >= 10} onClick={() => setOps([...ops, o.id])}>{o.name}</button>)}
          <button type="button" className="btn" onClick={() => setOps([])}>Start again</button>
        </div>
        {last && <CodeView code={WRITE_OPS.find((o) => o.id === last)!.code.replace(/\n {4}/g, "\n")} language="rust" numbers={false} label="The last line that ran" />}
        <p className="lab-says" aria-live="polite">{say}</p>
        <p>log.txt now:</p>
        <pre tabIndex={0} className="out" style={wrap}>{now.file === null ? "(no file)" : now.file === "" ? "(empty file)" : now.file}</pre>
        <Goals items={WRITE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Parsing records: follow one line through the parser ---------- */
export const RECORD_PARSER_RS = `#[derive(Debug)]
enum LineError {
    WrongParts(usize),
    EmptyField,
    BadSeats(String),
}

#[derive(Debug)]
struct Booking {
    ferry: String,
    port: String,
    seats: u32,
}

fn parse_booking(line: &str) -> Result<Booking, LineError> {
    let parts: Vec<&str> = line.split(',').map(|p| p.trim()).collect();
    if parts.len() != 3 {
        return Err(LineError::WrongParts(parts.len()));
    }
    if parts.iter().any(|p| p.is_empty()) {
        return Err(LineError::EmptyField);
    }
    let seats = parts[2].parse().map_err(|_| LineError::BadSeats(String::from(parts[2])))?;
    Ok(Booking { ferry: String::from(parts[0]), port: String::from(parts[1]), seats })
}
`;
export const recordProgram = (line: string) => `${RECORD_PARSER_RS}\nfn main() {\n    println!("{:?}", parse_booking(${JSON.stringify(line)}));\n}\n`;
export const RECORD_LINES = ["Swan,Ash Bay,3", "Heron,Old Mill,two", "Swan,Ash Bay", " Wren , Stonehaven , 4 ", "Swan,,3", "Swan,Ash Bay,3,", "", "Kestrel,Reed Point,-1", "Kestrel,Reed Point,99999999999"] as const;
const q = (s: string) => JSON.stringify(s);
/** Each step of the parser for one line, and the Debug text of the result, as the real program prints it. */
export function recordSteps(line: string): { steps: string[]; result: string } {
  const raw = line.split(","), parts = raw.map((p) => p.trim());
  const steps = [`split(',') gives ${raw.length} part${raw.length === 1 ? "" : "s"}: [${raw.map(q).join(", ")}]`, `trim each part: [${parts.map(q).join(", ")}]`];
  if (parts.length !== 3) return { steps: [...steps, `parts.len() is ${parts.length}, not 3: stop.`], result: `Err(WrongParts(${parts.length}))` };
  steps.push("parts.len() is 3: go on.");
  if (parts.some((p) => p === "")) return { steps: [...steps, "a part is empty: stop."], result: "Err(EmptyField)" };
  steps.push("no part is empty: go on.");
  const ok = /^\+?\d+$/.test(parts[2]) && Number(parts[2].replace("+", "")) <= 4294967295;
  if (!ok) return { steps: [...steps, `${q(parts[2])} is not a u32: map_err makes BadSeats, and ? leaves the function.`], result: `Err(BadSeats(${q(parts[2])}))` };
  const n = Number(parts[2]);
  return { steps: [...steps, `${q(parts[2])} parses to ${n}: build the Booking.`], result: `Ok(Booking { ferry: ${q(parts[0])}, port: ${q(parts[1])}, seats: ${n} })` };
}
const RECORD_GOALS = [["three", "Find three different errors."], ["spaces", "Find a messy line that is still a good booking."]] as const;

export function RecordLabRsi() {
  const [line, setLine] = useState<string>(RECORD_LINES[0]);
  const [seen, setSeen] = useState<Set<string>>(new Set([RECORD_LINES[0]]));
  const s = recordSteps(line);
  const won = new Set<string>();
  const kinds = new Set([...seen].map((l) => recordSteps(l).result.match(/^Err\((\w+)/)?.[1]).filter(Boolean));
  if (kinds.size >= 3) won.add("three");
  if (seen.has(" Wren , Stonehaven , 4 ")) won.add("spaces");
  return (
    <section className="box turn lab" aria-label="Follow a line through the parser">
      <div className="head"><span>Follow a line through the parser</span>{count(won, RECORD_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The parser is the one of the demo above. Choose a line that a booking machine wrote.</p>
        <div className="row" role="group" aria-label="Choose the line">{RECORD_LINES.map((l) => <button key={l} type="button" className="btn" aria-pressed={l === line} onClick={() => { setLine(l); setSeen(new Set(seen).add(l)); }}><code>{l === "" ? "(empty line)" : q(l)}</code></button>)}</div>
        <ol aria-live="polite">{s.steps.map((x) => <li key={x}>{x}</li>)}</ol>
        <p>The real program prints <code>{"{:?}"}</code> of the result:</p>
        <pre tabIndex={0} className="out" style={wrap}>{s.result}</pre>
        <Goals items={RECORD_GOALS} won={won} />
      </div>
    </section>
  );
}
