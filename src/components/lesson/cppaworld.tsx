"use client";
import { useState } from "react";
import { CodeView } from "../CodeView";
import { Flap } from "../Flap";
import { count, Goals } from "./start";

/* Interactive parts for the C++ Advanced modules "Talking to the world" and "Proof and speed". The rules are exported, so they can be tested against the real compiler. */

type Won = Set<string>;
const add = (set: (f: (w: Won) => Won) => void, goal: string | null) => { if (goal) set((w) => new Set(w).add(goal)); };

/* ---------- Sockets: who speaks first, and what does the counter see? ---------- */
export const SERVER_PLANS = { answer: "answers at once", "read-answer": "reads the order, then answers", "read-hang": "reads the order, then hangs up" } as const;
export const COUNTER_PLANS = { "write-read": "writes the order, then reads", read: "only reads" } as const;
export interface Line { listen: boolean; server: keyof typeof SERVER_PLANS; counter: keyof typeof COUNTER_PLANS }
export function lineProgram(l: Line) {
  const serverReads = l.server !== "answer";
  return [
    "#include <cerrno>", "#include <cstring>", "#include <iostream>", "#include <string>", "#include <thread>",
    "#include <arpa/inet.h>", "#include <sys/socket.h>", "#include <unistd.h>", "",
    "// Short on purpose: plain numbers, closed by hand. In real code, use the class Socket.",
    "int main() {", "    int door = ::socket(AF_INET, SOCK_STREAM, 0);", "    sockaddr_in address{};", "    address.sin_family = AF_INET;",
    "    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);", "    auto* general = reinterpret_cast<sockaddr*>(&address);",
    "    ::bind(door, general, sizeof address);", ...(l.listen ? ["    ::listen(door, 8);"] : []),
    "    socklen_t size = sizeof address;", "    ::getsockname(door, general, &size);", "",
    "    std::thread server([door] {", "        int line = ::accept(door, nullptr, nullptr);", "        std::string buffer(64, '\\0');",
    ...(serverReads ? ["        ::read(line, buffer.data(), buffer.size());"] : []),
    ...(l.server !== "read-hang" ? ["        ::write(line, \"seat 12\", 7);", "        while (::read(line, buffer.data(), buffer.size()) > 0) {", "        }"] : []),
    "        ::close(line);", "    });", "",
    "    int counter = ::socket(AF_INET, SOCK_STREAM, 0);", "    if (::connect(counter, general, sizeof address) < 0) {",
    "        std::cout << \"connect: \" << std::strerror(errno) << \"\\n\";", "    } else {",
    ...(l.counter === "write-read" ? ["        std::string order = \"book lift 4\";", "        ::write(counter, order.data(), order.size());"] : []),
    "        std::string reply(64, '\\0');", "        ssize_t n = ::read(counter, reply.data(), reply.size());",
    "        if (n > 0) {", "            std::cout << \"counter heard: \" << reply.substr(0, n) << \"\\n\";",
    "        } else {", "            std::cout << \"read gave \" << n << \"\\n\";", "        }", "    }",
    "    ::close(counter);", "    server.join();", "    ::close(door);", "    return 0;", "}",
  ].join("\n");
}
export type LineKind = "refused" | "reply" | "hung" | "wait";
export function lineResult(l: Line): { kind: LineKind; screen: string } {
  if (!l.listen) return { kind: "refused", screen: "connect: Connection refused" };
  if (l.server === "answer") return { kind: "reply", screen: "counter heard: seat 12" };
  if (l.counter === "read") return { kind: "wait", screen: "(nothing: the program waits until the sandbox stops it)" };
  return l.server === "read-answer" ? { kind: "reply", screen: "counter heard: seat 12" } : { kind: "hung", screen: "read gave 0" };
}
const LINE_SAY: Record<LineKind, (l: Line) => string> = {
  refused: () => "The door has an address, but it does not listen. The system of the server says no at once. The server thread also gives up: accept fails on a door that does not listen.",
  reply: (l) => l.server === "answer" ? `The server speaks first, so it does not matter what the counter does first.${l.counter === "write-read" ? " The order of the counter waits in the buffer of the server until the server reads it." : ""}` : "The counter speaks first, the server answers. Both follow the same plan.",
  hung: () => "The server read the order and closed its line without a word. read gives 0: the end. The counter knows that no answer will ever come.",
  wait: () => "The server waits for an order, and the counter waits for an answer. Nobody writes. Nothing crashes, nothing happens, for ever.",
};
const LINE_GOALS = [["reply", "Let the counter hear seat 12."], ["refused", "Get the message Connection refused."], ["hung", "Let read give back 0."], ["wait", "Make both sides wait for ever."], ["first", "Hear seat 12 although the counter never writes."]] as const;
export function PhoneLineLabCpp() {
  const [l, setL] = useState<Line>({ listen: true, server: "read-answer", counter: "write-read" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Line>) => {
    const n = { ...l, ...part }, r = lineResult(n);
    setL(n); add(setWon, r.kind);
    if (r.kind === "reply" && n.counter === "read") add(setWon, "first");
  };
  const r = lineResult(l);
  return (
    <section className="box turn lab wide" aria-label="Who speaks first?">
      <div className="head"><span>Who speaks first?</span>{count(won, LINE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what the server and the counter do. Say what the counter sees before you look.</p>
        <div className="settings">
          <label>The server <select value={l.server} onChange={(e) => change({ server: e.target.value as Line["server"] })}>{Object.entries(SERVER_PLANS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          <label>The counter <select value={l.counter} onChange={(e) => change({ counter: e.target.value as Line["counter"] })}>{Object.entries(COUNTER_PLANS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        </div>
        <div className="row cif-gap"><button type="button" className="btn" aria-pressed={l.listen} onClick={() => change({ listen: !l.listen })}>The server calls listen: {l.listen ? "yes" : "no"}</button></div>
        <div className="cif-gap"><CodeView code={lineProgram(l)} language="cpp" label="The program" /></div>
        <pre className="out" role="group" aria-label="What the counter sees">{r.screen}</pre>
        <p className="lab-says" aria-live="polite">{LINE_SAY[r.kind](l)}</p>
        <Goals items={LINE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Protocols: where does an order end? ---------- */
export const FRAME_TEXT = "BOOK 3\nFREE\nBOOK 9\n";
export type FrameMode = "read" | "line";
export interface FrameStep { piece: string; found: string[]; waiting: string }
/** Cuts the text after the given positions. Each piece is what one read gave. */
export const framePieces = (text: string, cuts: readonly number[]) => {
  const at = [...new Set(cuts)].filter((c) => c > 0 && c < text.length).sort((a, b) => a - b), out: string[] = [];
  let from = 0;
  for (const c of [...at, text.length]) { out.push(text.slice(from, c)); from = c; }
  return out;
};
export function frame(text: string, cuts: readonly number[], mode: FrameMode): FrameStep[] {
  let buffer = "";
  return framePieces(text, cuts).map((piece) => {
    if (mode === "read") return { piece, found: [piece], waiting: "" };
    buffer += piece;
    const found: string[] = [];
    for (let end = buffer.indexOf("\n"); end >= 0; end = buffer.indexOf("\n")) { found.push(buffer.slice(0, end)); buffer = buffer.slice(end + 1); }
    return { piece, found, waiting: buffer };
  });
}
/** The real LineReader of the lesson, fed with the same pieces. */
export const frameProgram = (pieces: readonly string[]) => [
  "#include <iostream>", "#include <string>", "#include <vector>", "",
  "class LineReader {", "public:", "    void feed(const std::string& bytes) { buffer_ += bytes; }", "    bool next(std::string& line) {",
  "        std::size_t end = buffer_.find('\\n');", "        if (end == std::string::npos) {", "            return false;", "        }",
  "        line = buffer_.substr(0, end);", "        buffer_.erase(0, end + 1);", "        return true;", "    }",
  "    std::string waiting() const { return buffer_; }", "", "private:", "    std::string buffer_;", "};", "",
  "int main() {", `    std::vector<std::string> pieces = {${pieces.map((p) => JSON.stringify(p)).join(", ")}};`, "    LineReader reader;",
  "    for (const std::string& piece : pieces) {", "        reader.feed(piece);", "        std::string line;",
  "        while (reader.next(line)) {", "            std::cout << \"[\" << line << \"]\";", "        }",
  "        std::cout << \" waiting [\" << reader.waiting() << \"]\\n\";", "    }", "    return 0;", "}",
].join("\n");
const show = (s: string) => s.replace(/\n/g, "⏎");
const ANSWER: Record<string, string> = { "BOOK 3": "OK", FREE: "FREE 7", "BOOK 9": "ERR full" };
const FRAME_GOALS = [["glue", "Let one read give two orders at once."], ["split", "Cut an order into two reads, and let the line reader still find it."], ["garbage", "Make the server, which trusts one read per order, answer ERR bad order."], ["many", "Cut the stream into five or more reads, with every order still right."]] as const;
export function FramingLabCpp() {
  const [cuts, setCuts] = useState<number[]>([7, 12]);
  const [mode, setMode] = useState<FrameMode>("read");
  const [won, setWon] = useState<Won>(new Set());
  const check = (c: number[], m: FrameMode) => {
    const steps = frame(FRAME_TEXT, c, m), pieces = framePieces(FRAME_TEXT, c);
    if (pieces.some((p) => (p.match(/\n/g) ?? []).length >= 2)) add(setWon, "glue");
    if (m === "line" && pieces.some((p) => !p.endsWith("\n"))) add(setWon, "split");
    if (m === "read" && steps.some((s) => s.found.some((f) => !(f.replace(/\n$/, "") in ANSWER)))) add(setWon, "garbage");
    if (m === "line" && pieces.length >= 5) add(setWon, "many");
  };
  const toggle = (i: number) => { const n = cuts.includes(i) ? cuts.filter((c) => c !== i) : [...cuts, i]; setCuts(n); check(n, mode); };
  const pick = (m: FrameMode) => { setMode(m); check(cuts, m); };
  const steps = frame(FRAME_TEXT, cuts, mode);
  return (
    <section className="box turn lab wide" aria-label="Where does an order end?">
      <div className="head"><span>Where does an order end?</span>{count(won, FRAME_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The counter sends three orders. The network cuts the bytes where it likes. Press between two letters to cut there: each piece is what one read gives.</p>
        <div className="row" role="group" aria-label="The bytes, with cuts">{[...FRAME_TEXT].map((ch, i) => (
          <span key={i} className="caw-byte"><span className="mono">{show(ch)}</span>{i < FRAME_TEXT.length - 1 && <button type="button" className={`btn caw-cut${cuts.includes(i + 1) ? " on" : ""}`} aria-pressed={cuts.includes(i + 1)} aria-label={`Cut after byte ${i + 1}`} onClick={() => toggle(i + 1)}>|</button>}</span>))}</div>
        <div className="row cif-gap" role="group" aria-label="How the server reads">
          <button type="button" className="btn" aria-pressed={mode === "read"} onClick={() => pick("read")}>Server: one read is one order</button>
          <button type="button" className="btn" aria-pressed={mode === "line"} onClick={() => pick("line")}>Server: a line reader, the end mark is ⏎</button>
        </div>
        <pre className="out cif-gap" role="group" aria-label="What the server does">{steps.map((s, i) => `read ${i + 1}: [${show(s.piece)}]\n` + s.found.map((f) => `   order [${show(f)}] -> ${ANSWER[f] ?? "ERR bad order"}\n`).join("") + (mode === "line" ? `   waiting: [${show(s.waiting)}]\n` : "")).join("")}</pre>
        <p className="lab-says" aria-live="polite">{mode === "read" ? "This server takes every piece as one order. It works only when the network happens to cut exactly at the end marks." : "The line reader keeps the bytes that came, and gives out an order only when its end mark is there. How the network cut the bytes no longer matters."}</p>
        <Goals items={FRAME_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- SQLite: ask the table a question ---------- */
export interface BookingRow { id: number; name: string; lift: number; seats: number }
export const BOOKINGS: readonly BookingRow[] = [
  { id: 1, name: "Weber", lift: 4, seats: 2 }, { id: 2, name: "Okafor", lift: 1, seats: 4 }, { id: 3, name: "Lund", lift: 4, seats: 1 },
  { id: 4, name: "Weber", lift: 2, seats: 3 }, { id: 5, name: "Silva", lift: 1, seats: 2 }, { id: 6, name: "Okafor", lift: 4, seats: 5 },
];
export const SELECTS = { all: "*", sum: "COUNT(*), SUM(seats)" } as const;
export const WHERES = { none: "", lift: "lift = 4", seats: "seats >= 3", name: "name = 'Weber'" } as const;
export const ORDERS = { id: "id", big: "seats DESC", name: "name, id" } as const;
export interface Query { select: keyof typeof SELECTS; where: keyof typeof WHERES; order: keyof typeof ORDERS }
export const querySql = (q: Query) => `SELECT ${SELECTS[q.select]} FROM booking${q.where !== "none" ? ` WHERE ${WHERES[q.where]}` : ""}${q.select === "all" ? ` ORDER BY ${ORDERS[q.order]}` : ""}`;
export function queryRows(q: Query): string[][] {
  const keep = BOOKINGS.filter((b) => q.where === "none" || (q.where === "lift" ? b.lift === 4 : q.where === "seats" ? b.seats >= 3 : b.name === "Weber"));
  if (q.select === "sum") return [[String(keep.length), String(keep.reduce((a, b) => a + b.seats, 0))]];
  const sorted = [...keep].sort((a, b) => q.order === "id" ? a.id - b.id : q.order === "big" ? b.seats - a.seats : a.name.localeCompare(b.name) || a.id - b.id);
  return sorted.map((b) => [String(b.id), b.name, String(b.lift), String(b.seats)]);
}
/** A real program that asks SQLite the same question and prints every row as a|b|c. */
export const queryProgram = (q: Query) => [
  "#include <iostream>", "#include <string>", "#include <sqlite3.h>", "", "int main() {", "    sqlite3* db = nullptr;", "    sqlite3_open(\":memory:\", &db);",
  "    sqlite3_exec(db, \"CREATE TABLE booking (id INTEGER PRIMARY KEY, name TEXT, lift INTEGER, seats INTEGER)\", nullptr, nullptr, nullptr);",
  `    sqlite3_exec(db, "INSERT INTO booking VALUES ${BOOKINGS.map((b) => `(${b.id}, '${b.name}', ${b.lift}, ${b.seats})`).join(", ")}", nullptr, nullptr, nullptr);`,
  "    sqlite3_stmt* s = nullptr;", `    sqlite3_prepare_v2(db, ${JSON.stringify(querySql(q))}, -1, &s, nullptr);`,
  "    while (sqlite3_step(s) == SQLITE_ROW) {", "        for (int i = 0; i < sqlite3_column_count(s); i++) {",
  "            std::cout << (i ? \"|\" : \"\") << reinterpret_cast<const char*>(sqlite3_column_text(s, i));", "        }", "        std::cout << \"\\n\";", "    }",
  "    sqlite3_finalize(s);", "    sqlite3_close(db);", "    return 0;", "}",
].join("\n");
const SELECT_GOALS = [["lift", "Show every booking of lift 4."], ["big", "Show the bookings of 3 seats or more, the largest first."], ["weber", "Find out how many seats Weber has booked in all."], ["one", "Get an answer of exactly one row that is not a count."]] as const;
export function SelectLabCpp() {
  const [q, setQ] = useState<Query>({ select: "all", where: "none", order: "id" });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Query>) => {
    const n = { ...q, ...part }, rows = queryRows(n);
    setQ(n);
    if (n.select === "all" && n.where === "lift") add(setWon, "lift");
    if (n.select === "all" && n.where === "seats" && n.order === "big") add(setWon, "big");
    if (n.select === "sum" && n.where === "name") add(setWon, "weber");
    if (n.select === "all" && rows.length === 1) add(setWon, "one");
  };
  const rows = queryRows(q), head = q.select === "all" ? ["id", "name", "lift", "seats"] : ["COUNT(*)", "SUM(seats)"];
  const pick = <K extends keyof Query>(what: string, key: K, all: Record<string, string>) => (
    <label>{what} <select className="mono" value={q[key]} onChange={(e) => change({ [key]: e.target.value } as Partial<Query>)}>{Object.entries(all).map(([k, v]) => <option key={k} value={k}>{v || "(no WHERE)"}</option>)}</select></label>);
  return (
    <section className="box turn lab wide" aria-label="Ask the table">
      <div className="head"><span>Ask the table</span>{count(won, SELECT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The table booking has six rows. Build a question in SQL, and say which rows come back before you look.</p>
        <div className="settings">{pick("SELECT", "select", SELECTS)}{pick("WHERE", "where", WHERES)}{q.select === "all" && pick("ORDER BY", "order", ORDERS)}</div>
        <pre className="out cif-gap mono" aria-label="Your SQL">{querySql(q)}</pre>
        <table className="caw-table"><thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table>
        <p className="lab-says" aria-live="polite">{q.select === "sum" ? `COUNT and SUM squeeze the rows that WHERE keeps into one row: ${rows[0][0]} bookings with ${rows[0][1]} seats.` : `WHERE keeps ${rows.length} of ${BOOKINGS.length} rows. ORDER BY decides their order; without it, SQL promises no order at all.`}</p>
        <Goals items={SELECT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Transactions: all or nothing ---------- */
export interface Trip { transaction: boolean; seats: 1 | 2 | 3; crash: boolean }
export const TRIP_START = { up: 4, down: 2 } as const;
/** What the rides hold after the program has ended and the database is opened again. */
export function tripResult(t: Trip): { up: number; down: number; steps: string[] } {
  const steps: string[] = [];
  let up: number = TRIP_START.up, down: number = TRIP_START.down;
  if (t.transaction) steps.push("BEGIN");
  up -= t.seats; steps.push(`up: ${t.seats} seats taken, ${up} free`);
  if (t.crash) {
    steps.push("the power fails: the program ends here");
    return t.transaction ? { ...TRIP_START, steps: [...steps, "on the next start, SQLite throws away what was not committed"] } : { up, down, steps };
  }
  if (t.seats > down) {
    steps.push("down: refused, CHECK constraint failed");
    return t.transaction ? { ...TRIP_START, steps: [...steps, "ROLLBACK: the guard undoes the ride up"] } : { up, down, steps };
  }
  down -= t.seats; steps.push(`down: ${t.seats} seats taken, ${down} free`);
  if (t.transaction) steps.push("COMMIT");
  return { up, down, steps };
}
/** A real program: the crash is a database that is closed in the middle. Then it is opened again. */
export const tripProgram = (t: Trip) => [
  "#include <iostream>", "#include <sqlite3.h>", "",
  "int free_seats(sqlite3* db, const char* sql) {", "    sqlite3_stmt* s = nullptr;", "    sqlite3_prepare_v2(db, sql, -1, &s, nullptr);", "    sqlite3_step(s);",
  "    int n = sqlite3_column_int(s, 0);", "    sqlite3_finalize(s);", "    return n;", "}", "",
  "int main() {", "    sqlite3* db = nullptr;", "    sqlite3_open(\"/work/rides.db\", &db);",
  "    sqlite3_exec(db, \"CREATE TABLE ride (name TEXT PRIMARY KEY, free INTEGER NOT NULL CHECK (free >= 0))\", nullptr, nullptr, nullptr);",
  `    sqlite3_exec(db, "INSERT INTO ride VALUES ('up', ${TRIP_START.up}), ('down', ${TRIP_START.down})", nullptr, nullptr, nullptr);`,
  ...(t.transaction ? ["    sqlite3_exec(db, \"BEGIN\", nullptr, nullptr, nullptr);"] : []),
  `    sqlite3_exec(db, "UPDATE ride SET free = free - ${t.seats} WHERE name = 'up'", nullptr, nullptr, nullptr);`,
  ...(t.crash ? [] : [
    `    int ok = sqlite3_exec(db, "UPDATE ride SET free = free - ${t.seats} WHERE name = 'down'", nullptr, nullptr, nullptr);`,
    ...(t.transaction ? ["    sqlite3_exec(db, ok == SQLITE_OK ? \"COMMIT\" : \"ROLLBACK\", nullptr, nullptr, nullptr);"] : ["    (void)ok;"]),
  ]),
  "    sqlite3_close(db);", "", "    sqlite3_open(\"/work/rides.db\", &db);",
  "    std::cout << \"up: \" << free_seats(db, \"SELECT free FROM ride WHERE name = 'up'\") << \", down: \"",
  "              << free_seats(db, \"SELECT free FROM ride WHERE name = 'down'\") << \"\\n\";", "    sqlite3_close(db);", "    return 0;", "}",
].join("\n");
const TRIP_GOALS = [["whole", "Book a whole trip."], ["half", "Leave a family with half a trip."], ["undo", "Let a refused ride down undo the ride up."], ["crash", "Survive a power failure with nothing half done."]] as const;
export function AllOrNothingLabCpp() {
  const [t, setT] = useState<Trip>({ transaction: false, seats: 3, crash: false });
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Trip>) => {
    const n = { ...t, ...part }, r = tripResult(n), upTaken = r.up !== TRIP_START.up, downTaken = r.down !== TRIP_START.down;
    setT(n);
    if (upTaken && downTaken) add(setWon, "whole");
    if (upTaken !== downTaken) add(setWon, "half");
    if (n.transaction && !n.crash && n.seats > TRIP_START.down) add(setWon, "undo");
    if (n.transaction && n.crash) add(setWon, "crash");
  };
  const r = tripResult(t), half = (r.up !== TRIP_START.up) !== (r.down !== TRIP_START.down);
  return (
    <section className="box turn lab wide" aria-label="All or nothing">
      <div className="head"><span>All or nothing</span>{count(won, TRIP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A family books a ride up and a ride down. Up has {TRIP_START.up} free seats, down has {TRIP_START.down}. Choose, and say what the database holds afterwards.</p>
        <div className="row" role="group" aria-label="Seats">{([1, 2, 3] as const).map((s) => <button key={s} type="button" className="btn" aria-pressed={t.seats === s} onClick={() => change({ seats: s })}>{s} {s === 1 ? "seat" : "seats"}</button>)}</div>
        <div className="row cif-gap">
          <button type="button" className="btn" aria-pressed={t.transaction} onClick={() => change({ transaction: !t.transaction })}>Inside a transaction: {t.transaction ? "yes" : "no"}</button>
          <button type="button" className="btn" aria-pressed={t.crash} onClick={() => change({ crash: !t.crash })}>The power fails after the ride up: {t.crash ? "yes" : "no"}</button>
        </div>
        <pre className="out cif-gap" role="group" aria-label="What happens">{r.steps.join("\n")}</pre>
        <div className="two-places cif-gap"><div><span>up, free</span><Flap text={String(r.up)} /></div><div><span>down, free</span><Flap text={String(r.down)} /></div></div>
        <p className="lab-says" aria-live="polite">{half ? "Half a trip: the ride up is booked and stays booked, the ride down is not. Nobody will undo it." : r.up === TRIP_START.up ? "Nothing changed. The family gets a clear no, and can try another time." : "The whole trip is booked, both rows together."}</p>
        <Goals items={TRIP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Benchmarks: one number proves little ---------- */
/** A small random generator with a seed, so that a test sees the same "measurements" every time. */
export function noiseRandom(seed: number) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const TRUE_TIME = 100;
export interface Bench { rounds: 1 | 5 | 25; busy: boolean; warm: boolean; seed: number }
/** The measured times in microseconds: the true time, a little noise, a cold first round, and a neighbour that steals time. */
export function benchTimes(b: Bench): number[] {
  const r = noiseRandom(b.seed), out: number[] = [];
  for (let i = 0; i < b.rounds; i++) {
    let t = TRUE_TIME * (0.96 + r() * 0.1);
    if (i === 0 && !b.warm) t *= 1.6;
    if (b.busy && r() < 0.3) t *= 2.5 + r();
    out.push(Math.round(t));
  }
  return out;
}
export const mean = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
export function median(xs: readonly number[]) {
  const s = [...xs].sort((a, b) => a - b), m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}
const BENCH_GOALS = [["differ", "Measure one round twice, and get two different answers."], ["pulled", "Let a busy neighbour pull the mean at least 20% above the median."], ["steady", "With a busy neighbour, get a median within 10% of the true time."], ["cold", "Find a cold first round that is the slowest of all."]] as const;
export function NoiseLabCpp() {
  const [b, setB] = useState<Bench>({ rounds: 1, busy: false, warm: false, seed: 1 });
  const [last, setLast] = useState<number | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const change = (part: Partial<Bench>) => {
    const n = { ...b, ...part }, ts = benchTimes(n), me = median(ts), av = mean(ts);
    setB(n);
    if (n.rounds === 1 && part.seed !== undefined && last !== null && ts[0] !== last) add(setWon, "differ");
    setLast(n.rounds === 1 ? ts[0] : null);
    if (n.busy && av >= me * 1.2) add(setWon, "pulled");
    if (n.busy && n.rounds >= 5 && Math.abs(me - TRUE_TIME) <= TRUE_TIME * 0.1 && ts.some((t) => t > 200)) add(setWon, "steady");
    if (!n.warm && n.rounds > 1 && ts[0] === Math.max(...ts)) add(setWon, "cold");
  };
  const ts = benchTimes(b), top = Math.max(...ts);
  return (
    <section className="box turn lab wide" aria-label="One number proves little">
      <div className="head"><span>One number proves little</span>{count(won, BENCH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The work really takes about {TRUE_TIME} microseconds. The stopwatch does not know that. Measure, and see what each way of summing up tells you.</p>
        <div className="row" role="group" aria-label="Rounds">{([1, 5, 25] as const).map((n) => <button key={n} type="button" className="btn" aria-pressed={b.rounds === n} onClick={() => change({ rounds: n })}>{n} {n === 1 ? "round" : "rounds"}</button>)}</div>
        <div className="row cif-gap">
          <button type="button" className="btn" aria-pressed={b.busy} onClick={() => change({ busy: !b.busy })}>Another program is busy: {b.busy ? "yes" : "no"}</button>
          <button type="button" className="btn" aria-pressed={b.warm} onClick={() => change({ warm: !b.warm })}>One round to warm up first: {b.warm ? "yes" : "no"}</button>
          <button type="button" className="btn" onClick={() => change({ seed: b.seed + 1 })}>Measure again</button>
        </div>
        <pre className="out cif-gap" role="group" aria-label="The measured rounds">{ts.map((t, i) => `round ${String(i + 1).padStart(2)}: ${"#".repeat(Math.max(1, Math.round((t / top) * 30))).padEnd(30)} ${t} us`).join("\n")}</pre>
        <div className="two-places three cif-gap"><div><span>mean</span><Flap text={mean(ts).toFixed(0)} /></div><div><span>median</span><Flap text={median(ts).toFixed(0)} /></div><div><span>fastest</span><Flap text={String(Math.min(...ts))} /></div></div>
        <p className="lab-says" aria-live="polite">{b.rounds === 1 ? "One round is one number. Measure again, and it is another number. Which one is true?" : b.busy && mean(ts) > median(ts) * 1.1 ? "A few rounds were slowed down by the other program. They pull the mean up. The median looks at the middle round, so a few slow rounds hardly move it." : "Several rounds, and the middle one as the answer. Rounds that were disturbed land at the end of the sorted list, where the median does not look."}</p>
        <Goals items={BENCH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Cache: the order of the walk ---------- */
export const GRID = 8, LINE_INTS = 4;
export type WalkOrder = "rows" | "cols";
/** The cells in the order of the walk, and for each read whether it was a miss, in a cache that keeps the lines used last. */
export function cacheWalk(order: WalkOrder, capacity: number) {
  const cells: number[] = [];
  for (let a = 0; a < GRID; a++) for (let b = 0; b < GRID; b++) cells.push(order === "rows" ? a * GRID + b : b * GRID + a);
  let kept: number[] = [];
  const miss = cells.map((cell) => {
    const line = Math.floor(cell / LINE_INTS), hit = kept.includes(line);
    kept = [...kept.filter((l) => l !== line), line];
    if (kept.length > capacity) kept = kept.slice(1);
    return !hit;
  });
  return { cells, miss, misses: miss.filter(Boolean).length };
}
export const walkProgram = (order: WalkOrder, capacity: number) => `${[
  "#include <algorithm>", "#include <deque>", "#include <iostream>", "#include <string>", "",
  "int main() {", `    const std::size_t grid = ${GRID};`, `    const std::size_t capacity = ${capacity};`, "    std::deque<std::size_t> kept;", "    std::string pattern;",
  `    for (std::size_t a = 0; a < grid; a++) {`, "        for (std::size_t b = 0; b < grid; b++) {",
  `            std::size_t cell = ${order === "rows" ? "a * grid + b" : "b * grid + a"};`, `            std::size_t line = cell * sizeof(int) / ${LINE_INTS * 4};`,
  "            auto found = std::find(kept.begin(), kept.end(), line);", "            pattern += found == kept.end() ? 'M' : 'h';",
  "            if (found != kept.end()) {", "                kept.erase(found);", "            } else if (kept.size() == capacity) {", "                kept.pop_front();", "            }",
  "            kept.push_back(line);", "        }", "    }", "    std::cout << pattern << \"\\n\";", "    return 0;", "}"].join("\n")}`;
const WALK_GOALS = [["few", "Read all 64 values with only 16 misses."], ["all", "Make every single read a miss."], ["saved", "Walk by columns with only 16 misses."], ["compare", "Find the smallest cache with which both orders need the same number of misses."]] as const;
export function CacheWalkLabCpp() {
  const [order, setOrder] = useState<WalkOrder>("cols");
  const [capacity, setCapacity] = useState(2);
  const [won, setWon] = useState<Won>(new Set());
  const change = (o: WalkOrder, c: number) => {
    setOrder(o); setCapacity(c);
    const w = cacheWalk(o, c);
    if (w.misses === 16) add(setWon, "few");
    if (w.misses === 64) add(setWon, "all");
    if (o === "cols" && w.misses === 16) add(setWon, "saved");
    if (c === 8 && cacheWalk("rows", c).misses === cacheWalk("cols", c).misses && cacheWalk("rows", 4).misses !== cacheWalk("cols", 4).misses) add(setWon, "compare");
  };
  const w = cacheWalk(order, capacity), missAt = new Map(w.cells.map((c, i) => [c, w.miss[i]]));
  return (
    <section className="box turn lab wide" aria-label="Walk through the grid">
      <div className="head"><span>Walk through the grid</span>{count(won, WALK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">An 8 by 8 grid of numbers, stored row after row. One cache line holds 4 numbers. The cache keeps the lines used last. M marks a read that had to fetch a line from main memory.</p>
        <div className="row" role="group" aria-label="Order">
          <button type="button" className="btn" aria-pressed={order === "rows"} onClick={() => change("rows", capacity)}>Walk by rows</button>
          <button type="button" className="btn" aria-pressed={order === "cols"} onClick={() => change("cols", capacity)}>Walk by columns</button>
        </div>
        <div className="row cif-gap" role="group" aria-label="Cache size">{[2, 4, 8, 16].map((c) => <button key={c} type="button" className="btn" aria-pressed={capacity === c} onClick={() => change(order, c)}>Cache: {c} lines</button>)}</div>
        <pre className="out cif-gap mono" role="group" aria-label="Misses in the grid">{Array.from({ length: GRID }, (_, r) => Array.from({ length: GRID }, (_, c) => (missAt.get(r * GRID + c) ? "M" : ".") + ((c + 1) % LINE_INTS === 0 && c < GRID - 1 ? " |" : "")).join(" ")).join("\n")}</pre>
        <div className="kept cif-gap"><span>Misses in 64 reads</span><Flap text={String(w.misses)} /></div>
        <p className="lab-says" aria-live="polite">{order === "rows" ? "By rows, each line is fetched once and then used for its next three numbers. 16 lines, 16 misses, whatever the size of the cache." : w.misses === 16 ? "The cache can keep the 8 lines of one column until the walk reaches the next column, which uses the same lines. Real data is much larger than any cache, so do not count on this." : "By columns, the walk jumps a whole row ahead each time. By the time it comes back to a line, the line has been thrown out."}</p>
        <Goals items={WALK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Tests: what hand-written tests miss ---------- */
export const LAB_SEATS = 4;
/** The code under test of the lesson, with its bug: one cabin too many when the group fills its cabins exactly. */
export const buggyCabins = (guests: number) => Math.floor(guests / LAB_SEATS) + 1;
export const rightCabins = (guests: number) => Math.ceil(guests / LAB_SEATS);
export const cabinsFail = (guests: number) => buggyCabins(guests) !== rightCabins(guests);
export const HAND_CHOICES = [1, 3, 5, 6, 9, 10, 0, 4, 8, 12] as const;
/** Random groups of 0 to 30 guests, from a seed. */
export function randomGroups(seed: number, n: number) { const r = noiseRandom(seed); return Array.from({ length: n }, () => Math.floor(r() * 31)); }
/** The smallest group that still fails. */
export const shrinkGroup = (guests: number) => { for (let g = 0; g <= guests; g++) if (cabinsFail(g)) return g; return guests; };
const PROP_GOALS = [["blind", "Choose three hand tests that all pass, although the code is wrong."], ["hand", "Find the bug with a hand test."], ["random", "Let random groups find the bug."], ["shrink", "Shrink a failure to the smallest group."]] as const;
export function PropertyLabCpp() {
  const [hand, setHand] = useState<number[]>([]);
  const [seed, setSeed] = useState(0);
  const [found, setFound] = useState<number | null>(null);
  const [small, setSmall] = useState<number | null>(null);
  const [won, setWon] = useState<Won>(new Set());
  const toggle = (g: number) => {
    const n = hand.includes(g) ? hand.filter((x) => x !== g) : [...hand, g];
    setHand(n);
    if (n.length >= 3 && n.every((x) => !cabinsFail(x))) add(setWon, "blind");
    if (n.some(cabinsFail)) add(setWon, "hand");
  };
  const roll = () => {
    const s = seed + 1, groups = randomGroups(s, 20), bad = groups.find(cabinsFail);
    setSeed(s); setFound(bad ?? null); setSmall(null);
    if (bad !== undefined) add(setWon, "random");
  };
  const shrink = () => { if (found === null) return; setSmall(shrinkGroup(found)); add(setWon, "shrink"); };
  const groups = seed ? randomGroups(seed, 20) : [];
  return (
    <section className="box turn lab wide" aria-label="What the hand-written tests miss">
      <div className="head"><span>What the hand-written tests miss</span>{count(won, PROP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The code says: cabins = guests / {LAB_SEATS} + 1, for cabins of {LAB_SEATS} seats. The property: enough seats, and no cabin too many. Choose your own tests first.</p>
        <div className="row" role="group" aria-label="Hand-written tests">{HAND_CHOICES.map((g) => <button key={g} type="button" className="btn" aria-pressed={hand.includes(g)} onClick={() => toggle(g)}>{g} guests</button>)}</div>
        <pre className="out cif-gap" role="group" aria-label="Your tests">{hand.length ? hand.map((g) => `${String(g).padStart(2)} guests: ${buggyCabins(g)} cabins, ${cabinsFail(g) ? `FAIL, ${rightCabins(g)} would be enough` : "pass"}`).join("\n") : "(no tests yet)"}</pre>
        <div className="row cif-gap"><button type="button" className="btn" onClick={roll}>Try 20 random groups</button><button type="button" className="btn" disabled={found === null} onClick={shrink}>Shrink the failure</button></div>
        {seed > 0 && <pre className="out cif-gap" role="group" aria-label="Random groups">{groups.map((g) => (cabinsFail(g) ? `[${g}]` : String(g))).join(" ")}{"\n"}{found === null ? "no failure in these 20" : `first failure: ${found} guests`}{small !== null ? `\nsmallest failure: ${small} guests, ${buggyCabins(small)} cabin` : ""}</pre>}
        <p className="lab-says" aria-live="polite">{small !== null ? `The smallest failure is the empty group: 0 guests need 0 cabins, and the code says 1. A small case is easy to understand and to debug.` : found !== null ? "The random groups do not know your guesses about the code. Failures are in brackets." : hand.some(cabinsFail) ? "A group that fills its cabins exactly gets one cabin too many. Did you choose that test on purpose, or by luck?" : "Groups of 1, 3, 5 or 10 guests all pass. Tests chosen by the same person who wrote the code often miss the same cases."}</p>
        <Goals items={PROP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Code review: read a change like a reviewer ---------- */
export const REVIEW_CODE = [
  "#include <iostream>", "#include <string>", "#include <vector>", "", "struct Booking {", "    std::string name;", "    int seats = 0;", "};", "",
  "int total_seats(std::vector<Booking> list) {", "    int total = 0;", "    for (std::size_t i = 0; i <= list.size(); i++) {", "        total += list[i].seats;", "    }", "    return total;", "}", "",
  "std::string find_sql(const std::string& name) {", "    return \"SELECT * FROM booking WHERE name = '\" + name + \"'\";", "}", "",
  "int main() {", "    std::vector<Booking> list = {{\"Weber\", 2}, {\"Lund\", 3}};", "    int t = total_seats(list);",
  "    std::cout << t << \"\\n\" << find_sql(\"Weber\") << \"\\n\";", "    return 0;", "}",
] as const;
export const REVIEW_KINDS = { wrong: "wrong result or crash", safety: "safety", cost: "needless cost", nit: "small style point" } as const;
export type ReviewKind = keyof typeof REVIEW_KINDS;
/** The real findings: line number (from 1) and kind. */
export const REVIEW_FINDINGS: Record<number, ReviewKind> = { 10: "cost", 12: "wrong", 19: "safety", 24: "nit" };
const REVIEW_WHY: Record<number, string> = {
  10: "The vector is copied on every call. `const std::vector<Booking>&` reads the same data without a copy.",
  12: "`<=` goes one place past the end, and `list[i]` reads outside the vector: undefined behaviour. The memory check stops it. Write `<`, or a range for.",
  19: "The name is pasted into SQL. A name with a quote changes the question. Use `?` and bind.",
  24: "`t` says nothing. `seats` would tell the next reader what it is. Not wrong, so mark it as a small point.",
};
export function reviewScore(marks: Record<number, ReviewKind>) {
  const lines = Object.keys(marks).map(Number);
  return {
    found: lines.filter((l) => REVIEW_FINDINGS[l]).length, right: lines.filter((l) => REVIEW_FINDINGS[l] === marks[l]).length,
    false: lines.filter((l) => !REVIEW_FINDINGS[l]).length, total: Object.keys(REVIEW_FINDINGS).length,
  };
}
const REVIEW_GOALS = [["crash", "Find the line that reads outside the vector."], ["safety", "Find the safety problem."], ["all", "Find all four points, each with the right kind."], ["clean", "Check a review with all four points and no false alarm."]] as const;
export function ReviewLabCpp() {
  const [line, setLine] = useState<number | null>(null);
  const [marks, setMarks] = useState<Record<number, ReviewKind>>({});
  const [checked, setChecked] = useState(false);
  const [won, setWon] = useState<Won>(new Set());
  const mark = (kind: ReviewKind) => {
    if (line === null) return;
    const n = { ...marks, [line]: kind }, s = reviewScore(n);
    setMarks(n); setChecked(false);
    if (n[12] === "wrong") add(setWon, "crash");
    if (n[19] === "safety") add(setWon, "safety");
    if (s.right === s.total) add(setWon, "all");
  };
  const unmark = () => { if (line === null) return; const n = { ...marks }; delete n[line]; setMarks(n); setChecked(false); };
  const check = () => { setChecked(true); const s = reviewScore(marks); if (s.right === s.total && s.false === 0) add(setWon, "clean"); };
  const s = reviewScore(marks);
  return (
    <section className="box turn lab wide" aria-label="Review this change">
      <div className="head"><span>Review this change</span>{count(won, REVIEW_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">A colleague asks for a review. Choose a line, then say what kind of problem it has. Not every line has one.</p>
        <div className="caw-review" role="listbox" aria-label="The code, line by line">{REVIEW_CODE.map((text, i) => {
          const n = i + 1, m = marks[n];
          return <button key={n} type="button" role="option" aria-selected={line === n} className={`caw-line mono${line === n ? " on" : ""}`} onClick={() => setLine(n)}><span className="caw-no">{n}</span><span className="caw-text">{text || " "}</span>{m && <span className="caw-mark">{REVIEW_KINDS[m]}</span>}</button>;
        })}</div>
        <div className="row cif-gap" role="group" aria-label={line ? `Mark line ${line}` : "Choose a line first"}>{(Object.keys(REVIEW_KINDS) as ReviewKind[]).map((k) => <button key={k} type="button" className="btn" disabled={line === null} onClick={() => mark(k)}>{REVIEW_KINDS[k]}</button>)}<button type="button" className="btn" disabled={line === null || !marks[line]} onClick={unmark}>no problem here</button></div>
        <div className="row cif-gap"><button type="button" className="btn" onClick={check}>Check my review</button></div>
        <p className="lab-says" aria-live="polite">{checked ? `${s.right} of ${s.total} points found with the right kind${s.found > s.right ? `, ${s.found - s.right} found with another kind` : ""}${s.false ? `, and ${s.false} false ${s.false === 1 ? "alarm" : "alarms"}` : ""}. ${Object.entries(REVIEW_FINDINGS).filter(([l]) => marks[Number(l)]).map(([l]) => `Line ${l}: ${REVIEW_WHY[Number(l)]}`).join(" ")}` : line ? `Line ${line}: ${REVIEW_CODE[line - 1].trim() || "(empty)"}` : "Read the whole change once before you mark anything."}</p>
        <Goals items={REVIEW_GOALS} won={won} />
      </div>
    </section>
  );
}
