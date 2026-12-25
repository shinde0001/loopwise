"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { count, Goals } from "./start";

/* Interactive parts for the first Rust lessons. The rules are exported, so they can be tested against the real compiler. */

const wrap = { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

/* ---------- Your first program: take one part away ---------- */
export const WHOLE_RS = 'fn main() {\n    println!("Wind: calm");\n    println!("Ferry: on time");\n}\n';
/** `says` is the first error of the compiler. Without it, the program runs and shows `shows`. */
export const PARTS_RS: readonly { id: string; name: string; cut: string; put: string; says?: string; shows?: string; why: string }[] = [
  { id: "bang", name: "The ! in line 2", cut: 'println!("Wind', put: 'println("Wind', says: "cannot find function `println` in this scope", why: "println! is a macro, and the ! is part of its name. Without it, Rust looks for an ordinary function called println, and there is none." },
  { id: "ln", name: "The ln in line 2", cut: 'println!("Wind', put: 'print!("Wind', shows: "Wind: calmFerry: on time\n", why: "print! is a real macro too: it writes the text and stays on the line. To the compiler this is not a mistake. It only looks wrong on the board." },
  { id: "quotes", name: "The quotes in line 2", cut: '"Wind: calm"', put: "Wind: calm", says: "expected identifier, found `:`", why: "Without quotes, Rust tries to read Wind as code, as the name of something. The colon makes no sense there. Quotes mark text that Rust only copies." },
  { id: "semicolon", name: "The ; in line 2", cut: 'calm");', put: 'calm")', says: "expected `;`, found `println`", why: "The end of a line in your file does not end a statement. Only the semicolon does. So Rust reads on, meets the next println, and is surprised." },
  { id: "last", name: "The ; in line 3", cut: 'time");', put: 'time")', shows: "Wind: calm\nFerry: on time\n", why: "The last line of a block may go without a semicolon. You will learn why in the lessons about functions. Until then, write it everywhere: it never hurts." },
  { id: "main", name: "The name main", cut: "fn main", put: "fn start", says: "`main` function not found in crate `main` (consider adding a `main` function to `main.rs`)", why: "Every program begins at the function called main. With another name, Rust does not know where to start." },
  { id: "brace", name: "The last }", cut: ";\n}", put: ";", says: "this file contains an unclosed delimiter", why: "The { after main opened a block. The file ended, and the block was still open." },
];
export const withoutRs = (id: string) => { const p = PARTS_RS.find((x) => x.id === id)!; return WHOLE_RS.replace(p.cut, () => p.put); };
const PART_GOALS = [["two", "Find the two parts that the compiler does not miss."], ["five", "Predict five parts correctly at the first try."]] as const;

export function PartsLabRs() {
  const [id, setId] = useState<string>(PARTS_RS[0].id);
  const [first, setFirst] = useState<Record<string, boolean>>({});
  const p = PARTS_RS.find((x) => x.id === id)!;
  const tried = id in first, right = first[id];
  const won = new Set<string>();
  if (PARTS_RS.every((x) => x.says || x.id in first)) won.add("two");
  if (Object.values(first).filter(Boolean).length >= 5) won.add("five");
  return (
    <section className="box turn lab" aria-label="Take one part away">
      <div className="head"><span>Take one part away</span>{count(won, PART_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose one part. It disappears from the program. Predict what happens.</p>
        <div className="row" role="group" aria-label="Choose the part to take away">{PARTS_RS.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.name}{x.id in first && <span className="sr"> (tried)</span>}</button>)}</div>
        <CodeView code={withoutRs(id)} language="rust" label={`The program without this part: ${p.name}`} />
        {!tried && <div className="row" role="group" aria-label="Your prediction"><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !p.says })}>It still runs</button><button type="button" className="btn" onClick={() => setFirst({ ...first, [id]: !!p.says })}>The compiler refuses</button></div>}
        <div aria-live="polite">{tried && <div className={`result${right ? " good" : ""}`}>
          <b>{right ? "You predicted it." : "It is the other way round."}</b>
          <p>{p.says ? "The compiler refuses, and no program is made. It says:" : "The program runs. The board shows:"}</p>
          <pre tabIndex={0} className="out" style={wrap}>{p.says ? `error: ${p.says}` : p.shows}</pre>
          <p>{p.why}</p>
        </div>}</div>
        <Goals items={PART_GOALS} won={won} />
      </div>
    </section>
  );
}
