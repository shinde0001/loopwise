"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Bits and bytes". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/** The three ways to write a byte. */
export const bin8 = (n: number) => (n & 255).toString(2).padStart(8, "0");
export const hex2 = (n: number) => "0x" + (n & 255).toString(16).toUpperCase().padStart(2, "0");
export const bitOf = (n: number, i: number) => (n >> i) & 1;
export const flip = (n: number, i: number) => (n ^ (1 << i)) & 255;

/** A row of eight buttons, bit 7 on the left. */
function BitRow({ value, onFlip, label }: { value: number; onFlip: (i: number) => void; label: string }) {
  return (
    <div className="bt-row" role="group" aria-label={label}>
      {[7, 6, 5, 4, 3, 2, 1, 0].map((i) => (
        <button key={i} type="button" className={`btn bt-bit ${bitOf(value, i) ? "main" : ""}`} aria-pressed={bitOf(value, i) === 1}
          aria-label={`Bit ${i}, worth ${1 << i}, is ${bitOf(value, i) ? "on" : "off"}`} onClick={() => onFlip(i)}>
          <span className="bt-cap">{1 << i}</span>{bitOf(value, i)}
        </button>
      ))}
    </div>
  );
}

/* ---------- Lesson 1: press the bits ---------- */
const BITS_GOALS = [["card", "Make 45, the byte from the card reader."], ["full", "Turn every bit on."], ["zero", "Turn every bit off."], ["left", "Turn on only the left-most bit."]] as const;
export function BitsLab() {
  const [n, setN] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const press = (i: number) => {
    const v = flip(n, i);
    setN(v);
    add(setWon, [v === 45 && "card", v === 255 && "full", v === 0 && "zero", v === 128 && "left"]);
  };
  return (
    <section className="box turn lab" aria-label="Bits lab">
      <div className="head"><span>Press the bits</span>{count(won, BITS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each button is one place of a byte. The small number is its value. A lit place is a 1.</p>
        <BitRow value={n} onFlip={press} label="The eight bits of a byte" />
        <pre tabIndex={0} className="out" role="group" aria-label="The same number in three ways" aria-live="polite">{`decimal  ${n}\nbinary   ${bin8(n)}\nhex      ${hex2(n)}`}</pre>
        <p className="lab-says">Add the values of the lit places, and you get the decimal number. Each hex digit stands for four bits.</p>
        <Goals items={BITS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 2: and, or, xor, not ---------- */
export type Op = "&" | "|" | "^" | "~";
export const OPS: readonly Op[] = ["&", "|", "^", "~"];
/** The result of `a op b` for bytes, cut back to eight bits. `~` ignores b. */
export function operate(a: number, b: number, op: Op): number {
  const x = a & 255, y = b & 255;
  return (op === "&" ? x & y : op === "|" ? x | y : op === "^" ? x ^ y : ~x) & 255;
}
export const OP_START = 0x2d;
const OP_GOALS = [["and", "Use & to get 13 (hex 0D) from 45."], ["or", "Use | to turn all eight bits on."], ["xor", "Use ^ to get 0."], ["not", "Use ~ and read the result."]] as const;
export function OperatorLab() {
  const [b, setB] = useState(0x0f);
  const [op, setOp] = useState<Op>("&");
  const [won, setWon] = useState(new Set<string>());
  const a = OP_START;
  const update = (nb: number, nop: Op) => {
    setB(nb); setOp(nop);
    const r = operate(a, nb, nop);
    add(setWon, [nop === "&" && r === 13 && "and", nop === "|" && r === 255 && "or", nop === "^" && r === 0 && "xor", nop === "~" && "not"]);
  };
  const r = operate(a, b, op);
  return (
    <section className="box turn lab" aria-label="Operator lab">
      <div className="head"><span>Two numbers, one operator</span>{count(won, OP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The first number is the status byte 0x2D. Press the bits of the second number, and choose an operator.</p>
        <div className="row" role="group" aria-label="Operator">
          {OPS.map((o) => <button key={o} type="button" className={`btn mono ${op === o ? "main" : ""}`} aria-pressed={op === o} onClick={() => update(b, o)}>{o}</button>)}
        </div>
        <BitRow value={b} onFlip={(i) => update(flip(b, i), op)} label="The bits of the second number" />
        <pre tabIndex={0} className="out" role="group" aria-label="Result" aria-live="polite">{op === "~"
          ? `a   ${bin8(a)}  ${hex2(a)}\n~a  ${bin8(r)}  ${hex2(r)}   (${r})`
          : `a        ${bin8(a)}  ${hex2(a)}\nb        ${bin8(b)}  ${hex2(b)}\na ${op} b    ${bin8(r)}  ${hex2(r)}   (${r})`}</pre>
        <p className="lab-says">{op === "&" ? "Keeps a 1 only where both numbers have a 1."
          : op === "|" ? "Gives a 1 where at least one number has a 1."
          : op === "^" ? "Gives a 1 only where the two numbers are different."
          : "Turns every bit around. The second number is not used."}</p>
        <Goals items={OP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 3: the status byte ---------- */
export const FLAGS = [
  { name: "CARD_INSIDE", bit: 0 },
  { name: "CHIP_READABLE", bit: 1 },
  { name: "STRIPE_DAMAGED", bit: 2 },
  { name: "CARD_LOCKED", bit: 3 },
] as const;
export type Move = "set" | "clear" | "toggle" | "assign";
export const MOVE_TEXT: Record<Move, (m: string) => string> = {
  set: (m) => `status |= ${m};`,
  clear: (m) => `status &= ~${m};`,
  toggle: (m) => `status ^= ${m};`,
  assign: (m) => `status = ${m};`,
};
/** Applies a move for the flag at place `bit` to a status byte. */
export function move(status: number, bit: number, m: Move): number {
  const mask = 1 << bit;
  return (m === "set" ? status | mask : m === "clear" ? status & ~mask : m === "toggle" ? status ^ mask : mask) & 255;
}
const STATUS_GOALS = [["set", "Set a flag that was off."], ["clear", "Clear a flag that was on."], ["toggle", "Toggle a flag, and toggle it back."], ["wipe", "Use the wrong move, status = MASK, and watch the other flags disappear."]] as const;
export function StatusLab() {
  const [status, setStatus] = useState(0x05);
  const [pick, setPick] = useState(3);
  const [line, setLine] = useState("");
  const [won, setWon] = useState(new Set<string>());
  const go = (m: Move) => {
    const next = move(status, pick, m), was = bitOf(status, pick) === 1;
    setStatus(next); setLine(MOVE_TEXT[m](FLAGS[pick].name));
    add(setWon, [m === "set" && !was && "set", m === "clear" && was && "clear", m === "toggle" && "toggle", m === "assign" && status !== 1 << pick && status !== 0 && "wipe"]);
  };
  return (
    <section className="box turn lab" aria-label="Status byte lab">
      <div className="head"><span>The status byte</span>{count(won, STATUS_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Flag">
          {FLAGS.map((f) => <button key={f.name} type="button" className={`btn mono ${pick === f.bit ? "main" : ""}`} aria-pressed={pick === f.bit} onClick={() => setPick(f.bit)}>{f.name}</button>)}
        </div>
        <div className="row" role="group" aria-label="Move">
          <button type="button" className="btn" onClick={() => go("set")}>Set</button>
          <button type="button" className="btn" onClick={() => go("clear")}>Clear</button>
          <button type="button" className="btn" onClick={() => go("toggle")}>Toggle</button>
          <button type="button" className="btn" onClick={() => go("assign")}>Wrong: assign</button>
          <button type="button" className="btn" onClick={() => { setStatus(0x05); setLine(""); }}>Start again</button>
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="Status" aria-live="polite">{`${line || "(choose a flag and a move)"}\nstatus ${bin8(status)}  ${hex2(status)}\n${FLAGS.map((f) => `${bitOf(status, f.bit) ? "[x]" : "[ ]"} ${f.name}`).join("\n")}`}</pre>
        <p className="lab-says">The flags start as CARD_INSIDE and STRIPE_DAMAGED. Watch that a good move changes exactly one place.</p>
        <Goals items={STATUS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 4: the order of bytes ---------- */
export type Order = "little" | "big";
/** The bytes of an unsigned number with `size` bytes, in the order of the chosen end first. Position 0 is the lowest address. */
export function bytesOf(value: number, size: number, order: Order): number[] {
  const out: number[] = [];
  let v = BigInt(value);
  for (let i = 0; i < size; i++) { out.push(Number(v & 255n)); v >>= 8n; }
  return order === "little" ? out : out.reverse();
}
/** The number that these bytes mean, read in the given order. */
export function valueOf(bytes: readonly number[], order: Order): number {
  const seq = order === "little" ? [...bytes].reverse() : [...bytes];
  return Number(seq.reduce((a, b) => (a << 8n) | BigInt(b), 0n));
}
export const NUMBERS = [258, 0x12345678, 1000000] as const;
const ORDER_GOALS = [["both", "See the same number in both orders."], ["read", "Make the reader read bytes in the wrong order, and see another number."], ["cut", "Store 1000000 in 2 bytes, and see that it does not fit."], ["big", "Show 0x12345678 in big endian."]] as const;
export function EndianLab() {
  const [value, setValue] = useState<number>(258);
  const [size, setSize] = useState(4);
  const [order, setOrder] = useState<Order>("little");
  const [readAs, setReadAs] = useState<Order>("little");
  const [seen, setSeen] = useState(new Set<Order>());
  const [won, setWon] = useState(new Set<string>());
  const upd = (v: number, s: number, o: Order, r: Order) => {
    setValue(v); setSize(s); setOrder(o); setReadAs(r);
    const sn = new Set(seen).add(o); setSeen(sn);
    const b = bytesOf(v, s, o);
    add(setWon, [sn.size === 2 && "both", r !== o && valueOf(b, r) !== v && "read", s === 2 && v === 1000000 && "cut", v === 0x12345678 && o === "big" && "big"]);
  };
  const bytes = bytesOf(value % 2 ** (size * 8), size, order);
  const shown = value % 2 ** (size * 8);
  const got = valueOf(bytes, readAs);
  return (
    <section className="box turn lab" aria-label="Byte order lab">
      <div className="head"><span>Bytes in memory</span>{count(won, ORDER_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Number">
          {NUMBERS.map((n) => <button key={n} type="button" className={`btn mono ${value === n ? "main" : ""}`} aria-pressed={value === n} onClick={() => upd(n, size, order, readAs)}>{n === 0x12345678 ? "0x12345678" : n}</button>)}
        </div>
        <div className="row" role="group" aria-label="Size">
          {[2, 4].map((s) => <button key={s} type="button" className={`btn ${size === s ? "main" : ""}`} aria-pressed={size === s} onClick={() => upd(value, s, order, readAs)}>{s} bytes</button>)}
        </div>
        <div className="row" role="group" aria-label="How the computer stores it">
          {(["little", "big"] as const).map((o) => <button key={o} type="button" className={`btn ${order === o ? "main" : ""}`} aria-pressed={order === o} onClick={() => upd(value, size, o, readAs)}>Stores {o} endian</button>)}
        </div>
        <div className="row" role="group" aria-label="How the reader reads it">
          {(["little", "big"] as const).map((o) => <button key={o} type="button" className={`btn ${readAs === o ? "main" : ""}`} aria-pressed={readAs === o} onClick={() => upd(value, size, order, o)}>Reads {o} endian</button>)}
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="Memory" aria-live="polite">{`number   ${shown} (0x${shown.toString(16).toUpperCase()})\n${bytes.map((b, i) => `address +${i}   ${hex2(b)}`).join("\n")}\nread back: ${got}${got === shown ? "" : "   (not the same!)"}`}</pre>
        <p className="lab-says">{order === "little" ? "Little endian puts the least significant byte, the smallest part of the number, at the lowest address." : "Big endian puts the most significant byte, the biggest part of the number, at the lowest address."}</p>
        <Goals items={ORDER_GOALS} won={won} />
      </div>
    </section>
  );
}
