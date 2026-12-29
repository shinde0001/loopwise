"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Text and addresses". The rules are exported, so they can be tested against real C. */

/** The end mark, as one sign. On the screen it is shown as \0. */
export const END = "\0";
/** What printf("%s") shows when it begins at the first cell. null: there is no end mark in this piece of memory. */
export function readText(cells: readonly string[]) {
  const i = cells.indexOf(END);
  return i < 0 ? null : cells.slice(0, i).join("");
}
const face = (c: string) => (c === END ? "\\0" : c === "\n" ? "\\n" : c === " " ? "␣" : c);
const spoken = (c: string) => (c === END ? "end mark" : c === "\n" ? "Enter" : c === " " ? "space" : c);
const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/** A row of places with one sign each. `used` places belong to the text, `bad` places were overwritten by mistake. */
function Row({ title, cells, mark }: { title: string; cells: readonly string[]; mark?: (i: number) => string }) {
  return (
    <div className="char-group">
      <span className="mono small">{title}</span>
      <div className="chars" role="img" aria-label={`${title}: ${cells.map(spoken).join(", ")}`}>
        {cells.map((c, i) => <span key={i} className="char"><Flap text={face(c)} className={`${c === END ? "end" : ""} ${mark?.(i) ?? ""}`} /><small>{i}</small></span>)}
      </div>
    </div>
  );
}

/* ---------- Strings: the end mark decides where a text is over ---------- */
export const NAME_LETTERS = ["N", "o", "r", "a", "!", "!"];
export const PIN_CELLS = ["4", "7", "1", "1", END];
/** name has six places, and pin stands directly behind it. */
export const endCells = (marks: ReadonlySet<number>) => [...NAME_LETTERS.map((c, i) => (marks.has(i) ? END : c)), ...PIN_CELLS];
const END_GOALS = [["No", "Make printf show only No."], ["", "Make printf show nothing at all."], ["Nora!", "Use all six places in the best way: five signs and the end mark."], ["leak", "Remove every end mark from name. What does printf show now?"]] as const;

export function EndMarkLab() {
  const [marks, setMarks] = useState<ReadonlySet<number>>(new Set([4, 5]));
  const [won, setWon] = useState(new Set<string>());
  const cells = endCells(marks), text = readText(cells)!, leak = marks.size === 0;
  const flip = (i: number) => {
    const next = new Set(marks);
    if (!next.delete(i)) next.add(i);
    setMarks(next);
    const t = readText(endCells(next))!;
    add(setWon, [next.size === 0 ? "leak" : END_GOALS.some(([g]) => g === t) && t]);
  };
  return (
    <section className="box turn lab" aria-label="End mark lab">
      <div className="head"><span>End mark lab</span>{count(won, END_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a place in <code>name</code> to put an end mark there, or to take it away.</p>
        <div className="char-groups">
          <div className="char-group">
            <span className="mono small">char name[6]</span>
            <div className="chars" role="group" aria-label="The six places of name">
              {NAME_LETTERS.map((_c, i) => <button key={i} type="button" className="char" aria-pressed={marks.has(i)} aria-label={`Place ${i}, ${spoken(cells[i])}. ${marks.has(i) ? "Take the end mark away" : "Put an end mark here"}`} onClick={() => flip(i)}><Flap text={face(cells[i])} className={marks.has(i) ? "end" : i < text.length ? "read" : ""} /><small>{i}</small></button>)}
            </div>
          </div>
          <Row title="char pin[5]" cells={PIN_CELLS} mark={(i) => (i + 6 < text.length ? "bad" : "")} />
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="Screen">{text || " "}</pre>
        <p className="lab-says" aria-live="polite">
          {leak ? `printf finds no end mark in name, so it does not stop. It walks into the neighbour and shows ${text}. Here the PIN stands directly behind the name. In a real program, nobody knows what stands there: this is undefined behaviour.`
            : text === "" ? "The very first place holds the end mark. The text is empty, and its length is 0. The other letters are still in memory, but nobody looks at them."
            : `printf shows ${text} and stops at place ${text.length}. The length is ${text.length}, and the size is still 6.${[...marks].every((m) => m <= text.length) && text.length < 5 ? " The letters behind the mark are still there, but they no longer belong to the text." : ""}`}
        </p>
        <Goals items={END_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Overflow: a copy that runs into the neighbour ---------- */
export const COPY_NAMES = ["Ben", "Nora", "Clara", "Florian", "Alexandra"] as const;
export const TOOLS = ["strcpy", "snprintf"] as const;
export const CARD = 5;
export const cardStart = () => [...Array<string>(CARD).fill(END), ...PIN_CELLS];
/** Ten places: five for card, and directly behind them five for pin. */
export function copyInto(cells: readonly string[], name: string, tool: (typeof TOOLS)[number]) {
  const put = [...(tool === "strcpy" ? name : name.slice(0, CARD - 1)), END];
  return cells.map((c, i) => put[i] ?? c);
}
const COPY_GOALS = [["full", "Fill card completely, without any damage."], ["harm", "Put letters into the PIN, although no line mentions pin."], ["silent", "Make the PIN empty, while card looks perfectly right."], ["safe", "Copy a name that is too long, and keep the PIN alive."]] as const;

export function OverflowLab() {
  const [cells, setCells] = useState(cardStart);
  const [name, setName] = useState<string>("Ben");
  const [tool, setTool] = useState<(typeof TOOLS)[number]>("strcpy");
  const [did, setDid] = useState<{ name: string; tool: string } | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const card = readText(cells)!, pin = readText(cells.slice(CARD))!, hurt = pin !== "4711";
  const copy = () => {
    const c = copyInto(cardStart(), name, tool), p = readText(c.slice(CARD))!;
    setCells(c); setDid({ name, tool });
    add(setWon, [name.length === CARD - 1 && "full", /[a-z]/.test(p) && "harm", p === "" && "silent", tool === "snprintf" && name.length >= CARD && "safe"]);
  };
  return (
    <section className="box turn lab" aria-label="Overflow lab">
      <div className="head"><span>Overflow lab</span>{count(won, COPY_GOALS)}</div>
      <div className="pad">
        <div className="settings">
          <label>The name <select value={name} onChange={(e) => setName(e.target.value)}>{COPY_NAMES.map((x) => <option key={x}>{x}</option>)}</select></label>
          <label>The tool <select className="mono" value={tool} onChange={(e) => setTool(e.target.value as typeof tool)}>{TOOLS.map((x) => <option key={x}>{x}</option>)}</select></label>
        </div>
        <p className="build mono">{tool === "strcpy" ? `strcpy(card, "${name}");` : `snprintf(card, 5, "%s", "${name}");`}</p>
        <div className="char-groups">
          <Row title="char card[5]" cells={cells.slice(0, CARD)} />
          <Row title="char pin[5]" cells={cells.slice(CARD)} mark={(i) => (cells[CARD + i] !== PIN_CELLS[i] ? "bad" : "")} />
        </div>
        <p className="lab-says" aria-live="polite">
          {!did ? "card is empty, and pin holds 4711. Choose a name and copy it."
            : hurt ? `${did.name} needs ${did.name.length + 1} places, and card has 5. strcpy did not count. It wrote on into pin. Now card shows ${card}, and pin shows ${pin || "nothing"}. The customer types 4711, and the machine says: wrong PIN.`
            : did.tool === "snprintf" && did.name.length >= CARD ? `snprintf stopped in time. card shows ${card}, with an end mark, and the PIN is safe. It also reports ${did.name.length}, the length that the whole name would need.`
            : `${did.name} needs ${did.name.length + 1} places, with the end mark. That fits into 5, and pin still holds 4711.`}
        </p>
        <div className="row"><button type="button" className="btn main" onClick={copy}>Copy</button><button type="button" className="btn" disabled={!did} onClick={() => { setCells(cardStart()); setDid(null); }}>Start again</button></div>
        <Goals items={COPY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Pointers: a map of memory with an arrow ---------- */
type Place = "left" | "right";
export interface Map2 { left: number; right: number; p: Place | null }
export const MAP_START: Map2 = { left: 10, right: 99, p: "left" };
/** Only for the drawing: small addresses that are easy to read. */
export const ADDRESS = { left: 140, right: 144, p: 152 } as const;
export const POINTER_ORDERS = ["p = &left;", "p = &right;", "*p = 5;", "*p = *p + 1;", "left = *p;", "p = NULL;"] as const;
/** null means: the order follows a pointer that holds NULL. */
export function obey(m: Map2, order: (typeof POINTER_ORDERS)[number]): Map2 | null {
  if (order === "p = &left;") return { ...m, p: "left" };
  if (order === "p = &right;") return { ...m, p: "right" };
  if (order === "p = NULL;") return { ...m, p: null };
  if (!m.p) return null;
  if (order === "left = *p;") return { ...m, left: m[m.p] };
  return { ...m, [m.p]: order === "*p = 5;" ? 5 : m[m.p] + 1 };
}
const MAP_GOALS = [["far", "Change the value in right, without any order that names right on its left side."], ["five", "Make both places hold 5."], ["copy", "Bring the 99 into left."], ["null", "Follow a pointer that points nowhere."]] as const;

export function PointerMap() {
  const [m, setM] = useState<Map2>(MAP_START);
  const [say, setSay] = useState("p holds 140, the address of left. So the arrow leads to left.");
  const [down, setDown] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const run = (o: (typeof POINTER_ORDERS)[number]) => {
    const n = obey(m, o);
    if (!n) { setDown(true); setSay(`${o} wants to go to the address in p. But p holds NULL, so there is no place to go to. A real program usually stops here.`); return add(setWon, ["null"]); }
    setM(n);
    setSay(o.startsWith("p =") ? n.p ? `Only p has changed. It now holds ${ADDRESS[n.p]}, the address of ${n.p}. The numbers in left and right are the same as before.` : "p now holds NULL. It points to no place at all."
      : o === "left = *p;" ? `Go to the place at ${ADDRESS[m.p!]}, read ${m[m.p!]}, and put it into left.`
      : `p holds ${ADDRESS[m.p!]}. Go there: it is ${m.p}. ${m.p} changes from ${m[m.p!]} to ${n[m.p!]}, and p itself stays the same.`);
    add(setWon, [n.right !== m.right && "far", n.left === 5 && n.right === 5 && "five", n.left === 99 && m.left !== 99 && "copy"]);
  };
  const y = { left: 46, right: 150 }, to = m.p ? y[m.p] : 98;
  const place = (n: Place) => (
    <g key={n} className={m.p === n ? "goal" : ""}><text x="212" y={y[n] - 32} className="label">{n}</text><text x="348" y={y[n] - 32} textAnchor="end" className="address">{ADDRESS[n]}</text><rect x="212" y={y[n] - 24} width="136" height="48" rx="3" /><text x="280" y={y[n] + 9} textAnchor="middle" className="value">{m[n]}</text></g>
  );
  return (
    <section className="box turn lab" aria-label="A map of memory">
      <div className="head"><span>A map of memory</span>{count(won, MAP_GOALS)}</div>
      <div className="pad">
        <svg className="pointer-map" viewBox="0 0 360 184" role="img" aria-label={`left at address 140 holds ${m.left}. right at address 144 holds ${m.right}. p at address 152 ${m.p ? `holds ${ADDRESS[m.p]}, so it points to ${m.p}` : "holds NULL, so it points nowhere"}.`}>
          <defs><marker id="pointer-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" /></marker></defs>
          <g><text x="12" y="66" className="label">p</text><text x="128" y="66" textAnchor="end" className="address">{ADDRESS.p}</text><rect x="12" y="74" width="116" height="48" rx="3" className="pointer" /><text x="70" y="107" textAnchor="middle" className="value">{m.p ? ADDRESS[m.p] : "NULL"}</text></g>
          {place("left")}{place("right")}
          {m.p ? <path className="arrow" d={`M128 98 C 170 98, 168 ${to}, 206 ${to}`} markerEnd="url(#pointer-tip)" /> : <path className="arrow off" d="M128 98 H164 M156 90 172 106 M172 90 156 106" />}
        </svg>
        <p className="lab-says" aria-live="polite">{say}</p>
        <div className="moves" role="group" aria-label="Orders">{POINTER_ORDERS.map((o) => <button key={o} type="button" className="btn mono" disabled={down || Math.abs(m.left) > 998 || Math.abs(m.right) > 998} onClick={() => run(o)}>{o}</button>)}</div>
        <button type="button" className="btn quiet" onClick={() => { setM(MAP_START); setDown(false); setSay("left holds 10, right holds 99, and p points to left again."); }}>Start over</button>
        <Goals items={MAP_GOALS} won={won} />
      </div>
    </section>
  );
}
