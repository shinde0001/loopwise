"use client";
import { useState } from "react";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the module "Files". The rules are exported, so they can be tested against real C. */

const END = "\0";
const face = (c: string) => (c === END ? "\\0" : c === "\n" ? "\\n" : c === " " ? "␣" : c);
const spoken = (c: string) => (c === END ? "end mark" : c === "\n" ? "Enter" : c === " " ? "space" : c);
const show = (s: string) => s.replaceAll("\n", "\\n");
const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- fgets: a bookmark that moves through the file ---------- */
export const FILE_TEXT = "Nora 240\nBen 75\nAlexandra 1200\n";
export const SIZES = [5, 8, 10, 16] as const;
export interface Reader { pos: number; eof: boolean; line: string[] }
export const reader = (size: number): Reader => ({ pos: 0, eof: false, line: Array<string>(size).fill(END) });
/** One call of fgets(line, size, in). piece is null when fgets returns NULL. */
export function fgetsStep(text: string, r: Reader): { piece: string | null; next: Reader } {
  const n = r.line.length;
  if (r.eof || r.pos >= text.length) return { piece: null, next: { ...r, eof: true } };
  let end = r.pos;
  while (end < text.length && end - r.pos < n - 1) if (text[end++] === "\n") break;
  const piece = text.slice(r.pos, end);
  // fgets meets the end of the file only when it wanted more and found nothing.
  const eof = end === text.length && !piece.endsWith("\n") && piece.length < n - 1;
  const line = r.line.map((c, i) => (i < piece.length ? piece[i] : i === piece.length ? END : c));
  return { piece, next: { pos: end, eof, line } };
}
const FGETS_GOALS = [["split", "Read one line in two or more pieces."], ["enter", "Get a piece that holds nothing but the Enter."], ["end", "Read until fgets returns NULL."], ["three", "Read all three lines with exactly three calls that return text."]] as const;

export function FgetsLab() {
  const [size, setSize] = useState<number>(8);
  const [r, setR] = useState(() => reader(8));
  const [pieces, setPieces] = useState<string[]>([]);
  const [last, setLast] = useState<string | null | undefined>(undefined);
  const [won, setWon] = useState(new Set<string>());
  const restart = (n: number) => { setSize(n); setR(reader(n)); setPieces([]); setLast(undefined); };
  const call = () => {
    const { piece, next } = fgetsStep(FILE_TEXT, r);
    setR(next); setLast(piece);
    if (piece !== null) setPieces([...pieces, piece]);
    const all = piece === null ? pieces : [...pieces, piece];
    add(setWon, [
      piece !== null && !piece.endsWith("\n") && "split",
      piece === "\n" && "enter",
      piece === null && "end",
      piece === null && all.length === 3 && "three",
    ]);
  };
  const file = [...FILE_TEXT];
  return (
    <section className="box turn lab" aria-label="fgets lab">
      <div className="head"><span>fgets lab</span>{count(won, FGETS_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The file holds three customers. Choose the size of <code>line</code>, then call <code>fgets</code> again and again.</p>
        <div className="row" role="group" aria-label="Size of line">
          {SIZES.map((n) => <button key={n} type="button" className="btn mono" aria-pressed={size === n} onClick={() => restart(n)}>char line[{n}]</button>)}
        </div>
        <div className="char-groups file-lab">
          <div className="char-group">
            <span className="mono small">customers.txt</span>
            <div className="chars" role="img" aria-label={`The file. ${r.pos} of ${file.length} signs are read. Next: ${r.pos < file.length ? spoken(file[r.pos]) : "nothing, the file is over"}.`}>
              {file.map((c, i) => <span key={i} className={`char ${i === r.pos ? "here" : ""}`}><Flap text={face(c)} className={i < r.pos ? "done" : ""} /><small>{i}</small></span>)}
            </div>
          </div>
          <div className="char-group">
            <span className="mono small">char line[{size}]</span>
            <div className="chars" role="img" aria-label={`line: ${r.line.map(spoken).join(", ")}`}>
              {r.line.map((c, i) => <span key={i} className="char"><Flap text={face(c)} className={c === END ? "end" : ""} /><small>{i}</small></span>)}
            </div>
          </div>
        </div>
        <p className="build mono">fgets(line, {size}, in) returns {last === undefined ? "…" : last === null ? "NULL" : "line"}; feof(in) is {r.eof ? 1 : 0}</p>
        <p className="lab-says" aria-live="polite">
          {last === undefined ? "Nothing is read yet. The bookmark of the file stands at sign 0."
            : last === null ? `Nothing was left to read. fgets returns NULL, and the end-of-file mark is set, so feof(in) now says 1. A loop with fgets(...) != NULL stops here, after ${pieces.length} pieces.`
            : last.endsWith("\n") ? `fgets copied "${show(last)}": ${last.length} signs, and stopped after the Enter. It put the end mark behind them. The bookmark now stands at sign ${r.pos}.`
            : `fgets copied "${last}" and stopped, because line has ${size} places and the end mark needs the last one. The rest of this line waits in the file for the next call.`}
        </p>
        <pre tabIndex={0} className="out" role="group" aria-label="What printf(&quot;%s&quot;, line) after each call has shown">{pieces.join("") || " "}</pre>
        <div className="row">
          <button type="button" className="btn main" disabled={last === null} onClick={call}>Call fgets</button>
          <button type="button" className="btn" disabled={last === undefined} onClick={() => restart(size)}>Start again</button>
        </div>
        <Goals items={FGETS_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- When files fail: which call notices, and what errno says ---------- */
export type Step = "fopen" | "read" | "write" | "fclose";
export const SITUATIONS = [
  { id: "missing", label: "The file does not exist", path: "customers.txt", mode: "r", fails: "fopen", message: "No such file or directory" },
  { id: "folder", label: "Its folder does not exist", path: "old/customers.txt", mode: "w", fails: "fopen", message: "No such file or directory" },
  { id: "secret", label: "Nobody may read it", path: "secret.txt", mode: "r", fails: "fopen", message: "Permission denied" },
  { id: "many", label: "61 files are open already", path: "customers.txt", mode: "r", fails: "fopen", message: "Too many open files" },
  { id: "directory", label: "It is a folder, not a file", path: ".", mode: "r", fails: "read", message: "Is a directory" },
  { id: "full", label: "The disk is full", path: "/dev/full", mode: "w", fails: "fclose", message: "No space left on device" },
] as const satisfies readonly { id: string; label: string; path: string; mode: "r" | "w"; fails: Step; message: string }[];
export type Situation = (typeof SITUATIONS)[number];
/** The three calls of the program, in order, and what each returns. After the first failure, nothing else runs. */
export function calls(s: Situation): { step: Step; code: string; result: string; ok: boolean }[] {
  const work: Step = s.mode === "r" ? "read" : "write";
  const all = [
    { step: "fopen" as Step, code: `FILE *f = fopen("${s.path}", "${s.mode}");`, ok: s.fails !== "fopen", result: s.fails === "fopen" ? "NULL" : "a handle" },
    { step: work, code: work === "read" ? "fgets(line, sizeof line, f)" : "fprintf(f, \"Nora 240\\n\")", ok: s.fails !== "read", result: work === "read" ? s.fails === "read" ? "NULL, and ferror(f) is true" : "line" : "9: the text went into the buffer" },
    { step: "fclose" as Step, code: "fclose(f)", ok: s.fails !== "fclose", result: s.fails === "fclose" ? "EOF" : "0" },
  ];
  const stop = all.findIndex((c) => !c.ok);
  return stop < 0 ? all : all.slice(0, stop + 1);
}
const FAIL_GOALS = [["late", "Find a problem that fopen does not notice."], ["close", "Make fclose fail, although the write before it worked."], ["same", "Find two different problems with the same message."], ["all", "Try all six situations."]] as const;

export function FailLab() {
  const [id, setId] = useState<Situation["id"] | null>(null);
  const [seen, setSeen] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const s = SITUATIONS.find((x) => x.id === id);
  const pick = (x: Situation) => {
    const next = new Set([...seen, x.id]);
    setId(x.id); setSeen(next);
    add(setWon, [x.fails !== "fopen" && "late", x.fails === "fclose" && "close", next.has("missing") && next.has("folder") && "same", next.size === SITUATIONS.length && "all"]);
  };
  const steps = s ? calls(s) : [];
  const failed = steps.at(-1);
  return (
    <section className="box turn lab" aria-label="Failure lab">
      <div className="head"><span>Failure lab</span>{count(won, FAIL_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what is wrong with the file. The program opens it, reads or writes once, and closes it. Each call is checked.</p>
        <div className="row" role="group" aria-label="What is wrong">
          {SITUATIONS.map((x) => <button key={x.id} type="button" className="btn" aria-pressed={id === x.id} onClick={() => pick(x)}>{x.label}</button>)}
        </div>
        {s && failed && <>
          <ol className="fail-steps mono" aria-label="The calls">
            {steps.map((c) => <li key={c.step} className={c.ok ? "ok" : "bad"}>{c.code} <span>returns {c.result}</span></li>)}
          </ol>
          <pre tabIndex={0} className="out" role="group" aria-label="What perror writes to stderr">{`${s.path}: ${s.message}`}</pre>
        </>}
        <p className="lab-says" aria-live="polite">
          {!s ? "Nothing is chosen yet."
            : s.fails === "fopen" ? `fopen notices it at once and returns NULL. errno now holds the reason, and perror("${s.path}") turns it into the text below.${s.id === "many" ? " Each process may have only a limited number of files open. Here the limit is 64, and stdin, stdout and stderr use three." : ""}`
            : s.fails === "read" ? "fopen succeeds: on Linux, a folder can be opened for reading. Only the first read fails. fgets returns NULL, exactly as at the end of a file, so only ferror(f) tells you that this was an error."
            : "fopen succeeds, and so does fprintf, because the text only went into the buffer. The disk is asked for the first time when fclose writes the buffer out. That is the moment the error appears. /dev/full is a special file on Linux that is always full, made for such tests."}
        </p>
        <Goals items={FAIL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- strtok: it writes into the line, and it skips empty fields ---------- */
export const CSV_LINES = ["Nora,240", "Ben,,75", "Tom Rivers,-5", ",15,"] as const;
export interface Splitter { cells: string[]; next: number; calls: number }
export const splitter = (line: string): Splitter => ({ cells: [...line, END], next: 0, calls: 0 });
/** One call of strtok(first ? line : NULL, ","). token is null when strtok returns NULL. */
export function strtokStep(s: Splitter): { token: string | null; start: number; next: Splitter } {
  const { cells } = s;
  let i = s.next;
  while (cells[i] === ",") i++;
  if (cells[i] === END) return { token: null, start: i, next: { ...s, next: i, calls: s.calls + 1 } };
  let j = i;
  while (cells[j] !== END && cells[j] !== ",") j++;
  const token = cells.slice(i, j).join("");
  if (cells[j] === END) return { token, start: i, next: { cells, next: j, calls: s.calls + 1 } };
  return { token, start: i, next: { cells: cells.map((c, k) => (k === j ? END : c)), next: j + 1, calls: s.calls + 1 } };
}
const SPLIT_GOALS = [["vanish", "Make an empty field disappear without a trace."], ["space", "Get a field that contains a space."], ["wrote", "Make strtok write an end mark into the line."], ["null", "Call strtok until it returns NULL."]] as const;

export function SplitLab() {
  const [line, setLine] = useState<string>(CSV_LINES[1]);
  const [s, setS] = useState(() => splitter(CSV_LINES[1]));
  const [tokens, setTokens] = useState<string[]>([]);
  const [last, setLast] = useState<{ token: string | null; start: number; skipped: number; wrote: boolean } | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const restart = (l: string) => { setLine(l); setS(splitter(l)); setTokens([]); setLast(null); };
  const call = () => {
    const r = strtokStep(s);
    const skipped = r.start - s.next, wrote = r.token !== null && s.cells[r.start + r.token.length] === ",";
    setS(r.next); setLast({ token: r.token, start: r.start, skipped, wrote });
    if (r.token !== null) setTokens([...tokens, r.token]);
    add(setWon, [r.token !== null && skipped > 0 && "vanish", r.token?.includes(" ") === true && "space", wrote && "wrote", r.token === null && "null"]);
  };
  const done = last?.token === null;
  const gone = last && last.skipped > 0 ? ` First it skipped ${last.skipped === 1 ? "a comma" : `${last.skipped} commas`}, so the empty field there vanished. Nothing tells you that it was there.` : "";
  return (
    <section className="box turn lab" aria-label="strtok lab">
      <div className="head"><span>strtok lab</span>{count(won, SPLIT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose a line, then call <code>strtok</code> with the separator <code>","</code>. Watch what it does to the line itself.</p>
        <div className="row" role="group" aria-label="The line">
          {CSV_LINES.map((l) => <button key={l} type="button" className="btn mono" aria-pressed={line === l} onClick={() => restart(l)}>{l}</button>)}
        </div>
        <div className="char-groups file-lab">
          <div className="char-group">
            <span className="mono small">char line[{line.length + 1}]</span>
            <div className="chars" role="img" aria-label={`line: ${s.cells.map(spoken).join(", ")}. strtok goes on at place ${s.next}.`}>
              {s.cells.map((c, i) => <span key={i} className={`char ${i === s.next && !done ? "here" : ""}`}><Flap text={face(c)} className={c === END ? "end" : last && last.token !== null && i >= last.start && i < last.start + last.token.length ? "token" : ""} /><small>{i}</small></span>)}
            </div>
          </div>
        </div>
        <p className="build mono">strtok({s.calls === 0 ? "line" : "NULL"}, ",") {last ? <>returned {last.token === null ? "NULL" : <>&quot;{last.token}&quot;</>}</> : ""}</p>
        <p className="lab-says" aria-live="polite">
          {!last ? "Nothing has happened yet. The first call gets the line. Every later call gets NULL, which means: go on where you stopped. strtok remembers that place itself."
            : last.token === null ? `No field is left, so strtok returns NULL.${gone} It found ${tokens.length === 1 ? "1 field" : `${tokens.length} fields`}: ${tokens.map((t) => `"${t}"`).join(", ")}.${line === "Ben,,75" ? " The line had three fields, one of them empty. strtok cannot tell you that." : ""}`
            : `strtok returns a pointer to place ${last.start}.${gone} ${last.wrote ? "It wrote an end mark over the comma behind the field, so the line itself is changed now." : "This field ends at the end mark of the line."}`}
        </p>
        <div className="row">
          <button type="button" className="btn main" disabled={done} onClick={call}>Call strtok</button>
          <button type="button" className="btn" disabled={!last} onClick={() => restart(line)}>Start again</button>
        </div>
        <Goals items={SPLIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Binary records: fseek jumps, fread reads 24 bytes ---------- */
export const RECORD = 24;
export const PEOPLE = [{ name: "Nora", balance: 240 }, { name: "Ben", balance: 75 }, { name: "Ada", balance: 1200 }] as const;
/** The bytes that fwrite writes for a zeroed struct customer { char name[20]; int balance; } on a little-endian machine with 4-byte int. */
export function recordBytes(name: string, balance: number): number[] {
  const b = Array<number>(RECORD).fill(0);
  [...name].forEach((ch, i) => { b[i] = ch.charCodeAt(0); });
  for (let i = 0; i < 4; i++) b[20 + i] = (balance >>> (8 * i)) & 0xff;
  return b;
}
export const SEEKS = ["fseek(f, 0, SEEK_SET)", "fseek(f, 24, SEEK_SET)", "fseek(f, 48, SEEK_SET)", "fseek(f, -24, SEEK_CUR)", "fseek(f, 0, SEEK_END)"] as const;
export type Move = (typeof SEEKS)[number] | "fread";
export interface Bookmark { pos: number; result: number | null; read: number | null }
/** What the call returns, and where the bookmark stands afterwards. read is the record that fread filled c with. */
export function move(b: Bookmark, m: Move): Bookmark {
  const size = PEOPLE.length * RECORD;
  if (m === "fread") return b.pos + RECORD <= size ? { pos: b.pos + RECORD, result: 1, read: b.pos / RECORD } : { pos: size, result: 0, read: null };
  const to = m === "fseek(f, 0, SEEK_SET)" ? 0 : m === "fseek(f, 24, SEEK_SET)" ? 24 : m === "fseek(f, 48, SEEK_SET)" ? 48 : m === "fseek(f, 0, SEEK_END)" ? size : b.pos - RECORD;
  return to < 0 ? { pos: b.pos, result: -1, read: null } : { pos: to, result: 0, read: null };
}
const hex = (n: number) => n.toString(16).padStart(2, "0");
const RECORD_GOALS = [["ada", "Read Ada without reading anybody before her."], ["zero", "Make fread return 0."], ["twice", "Read the same customer twice in a row."], ["fail", "Make fseek fail."]] as const;

export function RecordLab() {
  const [b, setB] = useState<Bookmark>({ pos: 0, result: null, read: null });
  const [lastMove, setLastMove] = useState<Move | null>(null);
  const [c, setC] = useState<number | null>(null);
  const [reads, setReads] = useState<number[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const go = (m: Move) => {
    const n = move(b, m);
    setB(n); setLastMove(m);
    if (n.read !== null) setC(n.read);
    const nextReads = m === "fread" ? (n.read === null ? reads : [...reads, n.read]) : reads;
    setReads(nextReads);
    add(setWon, [n.read === 2 && reads.length === 0 && "ada", m === "fread" && n.result === 0 && "zero", n.read !== null && reads.at(-1) === n.read && "twice", n.result === -1 && "fail"]);
  };
  const p = c === null ? null : PEOPLE[c];
  return (
    <section className="box turn lab" aria-label="Record lab">
      <div className="head"><span>Record lab</span>{count(won, RECORD_GOALS)}</div>
      <div className="pad">
        <p className="lead-in"><code>customers.dat</code> holds three customers of 24 bytes each: 20 for the name, 4 for the balance. Move the bookmark, then read.</p>
        <ol className="record-rows mono" aria-label="The bytes of the file">
          {PEOPLE.map((x, i) => {
            const bytes = recordBytes(x.name, x.balance);
            return <li key={x.name} className={b.pos === i * RECORD ? "here" : ""}>
              <small>byte {i * RECORD}</small>
              <span aria-label={`${x.name} and ${20 - x.name.length} zero bytes`}>{[...x.name].join(" ")} <i>00 ×{20 - x.name.length}</i></span>
              <span aria-label={`balance ${x.balance}`}>{bytes.slice(20).map(hex).join(" ")}</span>
            </li>;
          })}
          <li className={b.pos === PEOPLE.length * RECORD ? "here" : ""}><small>byte 72</small><span>end of the file</span></li>
        </ol>
        <div className="moves" role="group" aria-label="Calls">
          {SEEKS.map((m) => <button key={m} type="button" className="btn mono" onClick={() => go(m)}>{m}</button>)}
          <button type="button" className="btn main mono" onClick={() => go("fread")}>fread(&amp;c, 24, 1, f)</button>
        </div>
        <p className="build mono">ftell(f) is {b.pos}{lastMove ? `; ${lastMove === "fread" ? "fread" : "fseek"} returned ${b.result}` : ""}{p ? `; c is ${p.name}, ${p.balance}` : ""}</p>
        <p className="lab-says" aria-live="polite">
          {!lastMove ? "The file was just opened, so the bookmark stands at byte 0, at the start of Nora."
            : lastMove === "fread" ? b.result === 1 ? `fread copied 24 bytes into c: ${p!.name}, ${p!.balance} cents. It returns 1, one whole record, and the bookmark moved 24 bytes on, to byte ${b.pos}.` : "There were no 24 bytes left. fread returns 0 records, and c is unchanged. feof(f) would now be true."
            : b.result === -1 ? "The bookmark would land before byte 0. fseek refuses, returns -1, and the bookmark stays where it was."
            : `fseek returns 0 and only moves the bookmark, to byte ${b.pos}. Nothing is read. That is why jumping to customer 150,000 costs no more than jumping to customer 2.`}
        </p>
        <Goals items={RECORD_GOALS} won={won} />
      </div>
    </section>
  );
}
