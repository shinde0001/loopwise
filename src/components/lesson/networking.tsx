"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Network programming". The rules are exported, so they can be tested (and compared with real C). */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/* ---------- Sockets: the calls of a server and a client, in any order ---------- */
export type Call = "socket" | "bind" | "listen" | "accept" | "connect";
export interface Door { socket: boolean; bound: boolean; listening: boolean; waiting: number; served: number }
export type Kind = "ok" | "error" | "wait";
export const DOOR0: Door = { socket: false, bound: false, listening: false, waiting: 0, served: 0 };
export const CALLS: readonly { call: Call; side: "server" | "client"; text: string }[] = [
  { call: "socket", side: "server", text: "socket()" },
  { call: "bind", side: "server", text: "bind()" },
  { call: "listen", side: "server", text: "listen()" },
  { call: "accept", side: "server", text: "accept()" },
  { call: "connect", side: "client", text: "connect()" },
];

/** What one call does. The error texts are those that Linux gives (checked with real C). */
export function step(d: Door, call: Call): { door: Door; kind: Kind; say: string } {
  if (call === "socket") {
    if (d.socket) return { door: d, kind: "ok", say: "The server has its socket already. Another one would only be a second door." };
    return { door: { ...d, socket: true }, kind: "ok", say: "A socket exists. It has no address yet, and nobody can reach it." };
  }
  if (call === "bind") {
    if (!d.socket) return { door: d, kind: "error", say: "bind failed: Bad file descriptor. There is no socket to give an address to." };
    if (d.bound) return { door: d, kind: "error", say: "bind failed: Invalid argument. The socket has an address already." };
    return { door: { ...d, bound: true }, kind: "ok", say: "The door has an address: 127.0.0.1 and a port." };
  }
  if (call === "listen") {
    if (!d.socket) return { door: d, kind: "error", say: "listen failed: Bad file descriptor. There is no socket." };
    if (d.listening) return { door: d, kind: "ok", say: "The door is switched on already." };
    const note = d.bound ? "The door is switched on. Visitors may now connect." : "It works, but without bind the system chooses a port, and nobody knows which. Normally, you call bind first.";
    return { door: { ...d, bound: true, listening: true }, kind: "ok", say: note };
  }
  if (call === "accept") {
    if (!d.socket) return { door: d, kind: "error", say: "accept failed: Bad file descriptor. There is no socket." };
    if (!d.listening) return { door: d, kind: "error", say: "accept failed: Invalid argument. The door is not switched on: call listen first." };
    if (d.waiting === 0) return { door: d, kind: "wait", say: "accept waits here. The thread sleeps until a client connects." };
    return { door: { ...d, waiting: d.waiting - 1, served: d.served + 1 }, kind: "ok", say: `accept returns a new socket for visitor ${d.served + 1}. The door stays open.` };
  }
  if (!d.listening) return { door: d, kind: "error", say: "connect failed: Connection refused. Nobody is listening at this address." };
  return { door: { ...d, waiting: d.waiting + 1 }, kind: "ok", say: "connect returns 0: the line stands. The system keeps it in the queue until the server calls accept." };
}
const SOCKET_GOALS = [["served", "Let a visitor connect, and accept them."], ["refused", "See connect fail because nobody listens."], ["invalid", "See accept fail because listen was not called."], ["wait", "Make accept wait for a visitor who has not come."]] as const;

export function SocketLab() {
  const [door, setDoor] = useState<Door>(DOOR0);
  const [log, setLog] = useState<{ call: Call; kind: Kind; say: string }[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const press = (call: Call) => {
    const r = step(door, call);
    setDoor(r.door);
    setLog((l) => [...l.slice(-5), { call, kind: r.kind, say: r.say }]);
    add(setWon, [r.door.served > 0 && "served", r.say.startsWith("connect failed") && "refused", r.say.startsWith("accept failed: Invalid") && "invalid", r.kind === "wait" && "wait"]);
  };
  const state = [door.socket && "socket", door.bound && "address", door.listening && "switched on"].filter(Boolean).join(", ") || "nothing yet";
  return (
    <section className="box turn lab" aria-label="Socket lab">
      <div className="head"><span>Door lab: one server, one counter</span>{count(won, SOCKET_GOALS)}</div>
      <div className="pad">
        <div className="net-cols">
          <div role="group" aria-label="Server calls"><b className="small">The bank (server)</b>
            <div className="row">{CALLS.filter((c) => c.side === "server").map((c) => <button key={c.call} type="button" className="btn" onClick={() => press(c.call)}>{c.text}</button>)}</div></div>
          <div role="group" aria-label="Client call"><b className="small">The counter (client)</b>
            <div className="row">{CALLS.filter((c) => c.side === "client").map((c) => <button key={c.call} type="button" className="btn" onClick={() => press(c.call)}>{c.text}</button>)}</div></div>
        </div>
        <p className="mono small">The door has: {state}. Waiting in the queue: {door.waiting}. Accepted: {door.served}.</p>
        <ol className="net-log" aria-live="polite" aria-label="What happened">
          {log.length === 0 && <li className="muted">Press a call. Nothing has happened yet.</li>}
          {log.map((l, i) => <li key={i} className={l.kind}><code>{l.call}()</code> {l.say}</li>)}
        </ol>
        <button type="button" className="btn" onClick={() => { setDoor(DOOR0); setLog([]); }}>Start again</button>
        <Goals items={SOCKET_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Protocols: where does a message end? ---------- */
export type Framing = "line" | "length";
export const REPLIES = ["OK 240", "OK 190"] as const;
/** The stream as the bank writes it. In "length" mode, two digits give the length of the text that follows. */
export function encode(msgs: readonly string[], mode: Framing) {
  return msgs.map((m) => (mode === "line" ? `${m}\n` : `${String(m.length).padStart(2, "0")}${m}`)).join("");
}
/** The network cuts the stream into pieces. The sizes repeat when the stream is longer. */
export function cutInto(stream: string, sizes: readonly number[]) {
  const out: string[] = [];
  for (let at = 0, i = 0; at < stream.length; i++) {
    const n = Math.max(1, sizes[i % sizes.length]);
    out.push(stream.slice(at, at + n));
    at += n;
  }
  return out;
}
/** A receiver that collects bytes and cuts out every complete message. `rest` is what is still waiting for more bytes. */
export function collect(chunks: readonly string[], mode: Framing) {
  const messages: string[] = [];
  let buf = "";
  for (const c of chunks) {
    buf += c;
    for (;;) {
      if (mode === "line") {
        const i = buf.indexOf("\n");
        if (i < 0) break;
        messages.push(buf.slice(0, i)); buf = buf.slice(i + 1);
      } else {
        if (buf.length < 2) break;
        const n = Number(buf.slice(0, 2));
        if (buf.length < 2 + n) break;
        messages.push(buf.slice(2, 2 + n)); buf = buf.slice(2 + n);
      }
    }
  }
  return { messages, rest: buf };
}
export const CUTS = [
  { id: "whole", label: "All in one piece" },
  { id: "border", label: "One message per piece" },
  { id: "half", label: "Cut inside the first message" },
  { id: "three", label: "Pieces of 3 bytes" },
  { id: "one", label: "One byte at a time" },
] as const;
/** The sizes of the pieces for one of the cuts. */
export function sizesFor(cut: number, mode: Framing): number[] {
  return [[99], [encode([REPLIES[0]], mode).length], [4, 99], [3], [1]][cut];
}
/** What a naive reader (one read = one answer) believes it has got. */
export const naive = (chunks: readonly string[], mode: Framing) => chunks.map((x) => (mode === "line" ? x.replace(/\n$/, "") : x.slice(2)));
/** "luck" if the naive reader is right, "glued" if two answers arrive in one piece, otherwise "split". */
export function verdict(chunks: readonly string[], mode: Framing): "luck" | "glued" | "split" {
  const good = collect(chunks, mode).messages, n = naive(chunks, mode);
  if (n.length === good.length && n.every((x, i) => x === good[i])) return "luck";
  return chunks.length < good.length ? "glued" : "split";
}
const show = (s: string) => s.replace(/\n/g, "⏎");
const FRAME_GOALS = [["glued", "Make the naive reader see two messages as one."], ["split", "Make the naive reader see half a message."], ["luck", "Find the cut where the naive reader is right by luck."], ["all", "Try all five cuts with the collecting reader."]] as const;

export function FrameLab() {
  const [mode, setMode] = useState<Framing>("line");
  const [cut, setCut] = useState(0);
  const [tried, setTried] = useState(new Set<number>());
  const [won, setWon] = useState(new Set<string>());
  const view = (m: Framing, c: number) => {
    const stream = encode(REPLIES, m);
    const chunks = cutInto(stream, sizesFor(c, m));
    return { stream, chunks, naive: naive(chunks, m), good: collect(chunks, m).messages };
  };
  const pick = (m: Framing, c: number) => {
    setMode(m); setCut(c);
    const v = view(m, c);
    const t = new Set(tried); t.add(c); setTried(t);
    const w = verdict(v.chunks, m);
    add(setWon, [w === "glued" && "glued", w === "split" && "split", w === "luck" && "luck", t.size === CUTS.length && "all"]);
  };
  const v = view(mode, cut);
  return (
    <section className="box turn lab" aria-label="Message border lab">
      <div className="head"><span>Border lab: the bank sends two answers</span>{count(won, FRAME_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="How a message ends">
          <button type="button" className="btn" aria-pressed={mode === "line"} onClick={() => pick("line", cut)}>End with a newline</button>
          <button type="button" className="btn" aria-pressed={mode === "length"} onClick={() => pick("length", cut)}>Two digits of length first</button>
        </div>
        <div className="row" role="group" aria-label="How the network cuts the stream">
          {CUTS.map((c, i) => <button key={c.id} type="button" className="btn" aria-pressed={cut === i} onClick={() => pick(mode, i)}>{c.label}</button>)}
        </div>
        <p className="small">The stream: <code className="mono">{show(v.stream)}</code></p>
        <div className="net-chunks" role="img" aria-label={`Pieces that arrive: ${v.chunks.map(show).join(", ")}`}>{v.chunks.map((c, i) => <span key={i} className="net-chunk">{show(c)}</span>)}</div>
        <p className="small"><b>Naive reader</b> (one read = one answer): {v.naive.map((x, i) => <code key={i} className="mono net-said">{show(x) || "(empty)"}</code>)}</p>
        <p className="small"><b>Collecting reader</b> (keeps bytes until the border): {v.good.map((x, i) => <code key={i} className="mono net-said good">{x}</code>)}</p>
        <p className="lab-says" aria-live="polite">{v.naive.join("|") === v.good.join("|") ? "Here the two readers agree. The naive one is only lucky: each read held exactly one answer." : v.chunks.length < REPLIES.length ? "Two answers arrive glued together. The naive reader takes them as one." : "The pieces do not match the answers. The naive reader shows halves. The collecting reader waits for the border, and shows the same two answers as always."}</p>
        <Goals items={FRAME_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Serving many: three ways to serve clients ---------- */
export interface Job { name: string; arrive: number; think: number; cpu: number }
export type Mode = "one" | "threads" | "poll";
export interface Seg { kind: "queue" | "think" | "cpu"; from: number; to: number }
export const COUNTERS: readonly Job[] = [
  { name: "Counter A", arrive: 0, think: 5, cpu: 1 }, { name: "Counter B", arrive: 0, think: 2, cpu: 1 },
  { name: "Counter C", arrive: 1, think: 5, cpu: 1 }, { name: "Counter D", arrive: 2, think: 5, cpu: 1 },
];
export const REPORTS: readonly Job[] = [
  { name: "Report A", arrive: 0, think: 0, cpu: 4 }, { name: "Report B", arrive: 0, think: 0, cpu: 3 },
  { name: "Report C", arrive: 1, think: 0, cpu: 4 }, { name: "Report D", arrive: 2, think: 0, cpu: 2 },
];
/**
 * Schedules the jobs. "one": a server that serves one client from start to end. "threads": at most `limit`
 * threads, each with one client (as many cores as threads are assumed). "poll": one thread that only works
 * while a client has something to say: the waiting of the clients overlaps.
 */
export function schedule(jobs: readonly Job[], mode: Mode, limit: number): Seg[][] {
  const order = jobs.map((_, i) => i).sort((a, b) => jobs[a].arrive - jobs[b].arrive || a - b);
  const out: Seg[][] = jobs.map(() => []);
  if (mode === "poll") {
    let free = 0;
    for (const i of order.slice().sort((a, b) => jobs[a].arrive + jobs[a].think - (jobs[b].arrive + jobs[b].think) || a - b)) {
      const j = jobs[i], ready = j.arrive + j.think, start = Math.max(ready, free);
      if (j.think) out[i].push({ kind: "think", from: j.arrive, to: ready });
      if (start > ready) out[i].push({ kind: "queue", from: ready, to: start });
      out[i].push({ kind: "cpu", from: start, to: start + j.cpu });
      free = start + j.cpu;
    }
    return out;
  }
  const slots = Array<number>(mode === "one" ? 1 : Math.max(1, Math.min(limit, jobs.length))).fill(0);
  for (const i of order) {
    const j = jobs[i];
    let s = 0;
    for (let k = 1; k < slots.length; k++) if (slots[k] < slots[s]) s = k;
    const start = Math.max(j.arrive, slots[s]);
    if (start > j.arrive) out[i].push({ kind: "queue", from: j.arrive, to: start });
    if (j.think) out[i].push({ kind: "think", from: start, to: start + j.think });
    out[i].push({ kind: "cpu", from: start + j.think, to: start + j.think + j.cpu });
    slots[s] = start + j.think + j.cpu;
  }
  return out;
}
export const finish = (s: Seg[]) => s[s.length - 1].to;
/** Time in the queue, in the made-up time units of the lab. */
export const queued = (s: Seg[]) => s.filter((x) => x.kind === "queue").reduce((a, x) => a + x.to - x.from, 0);
export const averageEnd = (jobs: readonly Job[], plan: Seg[][]) => plan.reduce((a, s, i) => a + finish(s) - jobs[i].arrive, 0) / jobs.length;
const SERVE_GOALS = [["threads", "Let every counter get its own thread, and see that no one has to queue."], ["limit", "Give the server only 2 threads, and see a counter wait in the queue."], ["poll", "Serve the counters with one thread and poll, and be as fast as with a thread each."], ["busy", "Find the work where poll is no better than serving one by one."]] as const;

export function ServeLab() {
  const [kind, setKind] = useState(0);
  const [mode, setMode] = useState<Mode>("one");
  const [limit, setLimit] = useState(2);
  const [won, setWon] = useState(new Set<string>());
  const sets = [COUNTERS, REPORTS];
  const go = (k: number, m: Mode, l: number) => {
    setKind(k); setMode(m); setLimit(l);
    const jobs = sets[k], plan = schedule(jobs, m, l);
    const none = plan.every((s) => queued(s) === 0);
    const avg = averageEnd(jobs, plan);
    add(setWon, [k === 0 && m === "threads" && l >= 4 && none && "threads", k === 0 && m === "threads" && l === 2 && !none && "limit",
      k === 0 && m === "poll" && avg === averageEnd(jobs, schedule(jobs, "threads", 4)) && "poll",
      k === 1 && m === "poll" && avg === averageEnd(jobs, schedule(jobs, "one", 1)) && "busy"]);
  };
  const jobs = sets[kind], plan = schedule(jobs, mode, limit);
  const end = Math.max(...plan.map(finish));
  return (
    <section className="box turn lab" aria-label="Server lab">
      <div className="head"><span>Server lab: four clients (made-up time units)</span>{count(won, SERVE_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Kind of work">
          <button type="button" className="btn" aria-pressed={kind === 0} onClick={() => go(0, mode, limit)}>Counters: mostly waiting for people</button>
          <button type="button" className="btn" aria-pressed={kind === 1} onClick={() => go(1, mode, limit)}>Reports: the server computes</button>
        </div>
        <div className="row" role="group" aria-label="How the server works">
          <button type="button" className="btn" aria-pressed={mode === "one"} onClick={() => go(kind, "one", limit)}>One at a time</button>
          <button type="button" className="btn" aria-pressed={mode === "threads"} onClick={() => go(kind, "threads", limit)}>A thread per client</button>
          <button type="button" className="btn" aria-pressed={mode === "poll"} onClick={() => go(kind, "poll", limit)}>One thread with poll</button>
        </div>
        {mode === "threads" && <div className="row" role="group" aria-label="Thread limit">{[1, 2, 3, 4].map((n) => <button key={n} type="button" className="btn" aria-pressed={limit === n} onClick={() => go(kind, mode, n)}>{n} {n === 1 ? "thread" : "threads"}</button>)}</div>}
        <ul className="net-rows" aria-label="Plan of the server">
          {jobs.map((j, i) => (
            <li key={j.name}>
              <span className="net-name">{j.name}</span>
              <span className="net-track" aria-hidden="true">
                {plan[i].map((s, k) => <span key={k} className={`net-seg ${s.kind}`} style={{ left: `${(s.from / end) * 100}%`, width: `${((s.to - s.from) / end) * 100}%` }} />)}
              </span>
              <span className="small mono">done at {finish(plan[i])}, in the queue {queued(plan[i])}</span>
            </li>
          ))}
        </ul>
        <p className="small"><span className="net-key queue" /> waiting in a queue <span className="net-key think" /> the client is thinking or typing <span className="net-key cpu" /> the server works</p>
        <p className="lab-says" aria-live="polite">Average time from arrival to the end: <b>{averageEnd(jobs, plan).toFixed(2)}</b>. {kind === 1 ? "Here the server itself has to compute. Waiting cannot be overlapped, and only more threads on more cores would help." : mode === "poll" ? "One thread is enough, because the clients spend their time thinking, and the thread only works when someone has something to say." : mode === "one" ? "Everybody waits for the one before them, although the server mostly sleeps." : "Every client has a thread of its own, up to the limit. More threads cost memory, and a real system has a limit."}</p>
        <Goals items={SERVE_GOALS} won={won} />
      </div>
    </section>
  );
}
