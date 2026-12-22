"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Linked lists". The rules are exported, so they can be tested against real C. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};

/** A drawn chain: boxes with a value and an arrow, then NULL. `marks` puts a label above a box (index = length means NULL). */
function Chain({ values, marks = {}, hot, label }: { values: readonly number[]; marks?: Record<number, string>; hot?: number; label: string }) {
  const tag = (i: number) => marks[i] ? <span className="ll-tag mono">{marks[i]}</span> : <span className="ll-tag" />;
  return (
    <div className="ll-chain" role="img" aria-label={`${label}: ${values.length ? values.join(", then ") : "empty"}, then NULL${Object.entries(marks).map(([i, m]) => `. ${m} is at ${Number(i) === values.length ? "NULL" : values[Number(i)]}`).join("")}`}>
      {values.map((v, i) => (
        <div key={v} className="ll-cell">
          {tag(i)}
          <span className={`ll-node mono ${hot === i ? "hot" : ""}`}><b>{v}</b><i>next</i></span>
        </div>
      ))}
      <div className="ll-cell">{tag(values.length)}<span className="ll-null mono">NULL</span></div>
    </div>
  );
}

/* ---------- Lesson 1: walk along a chain ---------- */
export const TICKETS = [101, 102, 103] as const;
export interface Walk { at: number; shown: number[]; crashed: boolean }
export const WALK_START: Walk = { at: 0, shown: [], crashed: false };
export type WalkOrder = "advance" | "show";
export const WALK_CODE: Record<WalkOrder, string> = { advance: "cur = cur->next;", show: 'printf("%d ", cur->ticket);' };
/** at === TICKETS.length means: cur holds NULL. Following NULL is the crash. */
export function walk(w: Walk, order: WalkOrder): Walk {
  if (w.crashed) return w;
  if (w.at >= TICKETS.length) return { ...w, crashed: true };
  return order === "advance" ? { ...w, at: w.at + 1 } : { ...w, shown: [...w.shown, TICKETS[w.at]] };
}
const WALK_GOALS = [["all", "Show all three tickets, in order, and stop at NULL."], ["null", "Move cur to NULL."], ["twice", "Show the same ticket twice."], ["crash", "Follow NULL, and see what the real program would do."]] as const;

export function NodeWalk() {
  const [w, setW] = useState<Walk>(WALK_START);
  const [log, setLog] = useState<WalkOrder[]>([]);
  const [won, setWon] = useState(new Set<string>());
  const go = (o: WalkOrder) => {
    const n = walk(w, o);
    setW(n); setLog([...log, o]);
    add(setWon, [n.shown.join() === TICKETS.join() && n.at === TICKETS.length && "all", n.at === TICKETS.length && !n.crashed && "null", new Set(n.shown).size < n.shown.length && "twice", n.crashed && "crash"]);
  };
  return (
    <section className="box turn lab" aria-label="Walk along a chain">
      <div className="head"><span>Walk along the chain</span>{count(won, WALK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The walker <code>cur</code> starts at the first node. Give it orders, one by one.</p>
        <Chain values={TICKETS} marks={{ 0: "head", [w.at]: w.at === 0 ? "head, cur" : "cur" }} hot={w.at} label="The chain" />
        <div className="row">
          <button type="button" className="btn main" disabled={w.crashed} onClick={() => go("show")}>{WALK_CODE.show}</button>
          <button type="button" className="btn" disabled={w.crashed} onClick={() => go("advance")}>{WALK_CODE.advance}</button>
          <button type="button" className="btn" onClick={() => { setW(WALK_START); setLog([]); }}>Start again</button>
        </div>
        <pre tabIndex={0} className="out" role="group" aria-label="Screen">{w.shown.join(" ") || " "}</pre>
        <p className="lab-says" aria-live="polite">
          {w.crashed ? "cur holds NULL, and this order follows it. The real program is stopped here: reading a member through NULL is undefined behaviour, and our runner reports it. Press Start again."
            : w.at === TICKETS.length ? "cur holds NULL now. The chain is over. Showing or moving from here would follow NULL."
            : `cur stands at the node with ${TICKETS[w.at]}. ${log.length ? `You gave ${log.length} order${log.length === 1 ? "" : "s"}.` : "Nothing has happened yet."}`}
        </p>
        <Goals items={WALK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 2: delete a node ---------- */
export const QUEUE_START = [101, 102, 103, 104] as const;
export type Method = "previous" | "link";
export interface Deleted { list: number[]; rewritten: string; lines: string[]; found: boolean }
/** What deleting `ticket` does to the list, and which lines of each method run. */
export function deleteTicket(list: readonly number[], ticket: number, method: Method): Deleted {
  const i = list.indexOf(ticket);
  if (i < 0) return { list: [...list], rewritten: "nothing", lines: ["The walk reaches NULL without a match.", "Nothing is changed."], found: false };
  const rest = list.filter((_, k) => k !== i);
  const rewritten = i === 0 ? "head" : `the next of ${list[i - 1]}`;
  const lines = method === "previous"
    ? i === 0
      ? ["previous is still NULL: the match is the first node.", "head = cur->next;", "free(cur);"]
      : [`previous is the node with ${list[i - 1]}.`, "previous->next = cur->next;", "free(cur);"]
    : i === 0
      ? ["link holds the address of head, and *link is the match.", "*link = (*link)->next;", "free(gone);"]
      : [`link holds the address of the next of ${list[i - 1]}, and *link is the match.`, "*link = (*link)->next;", "free(gone);"];
  return { list: rest, rewritten, lines, found: true };
}
const DEL_GOALS = [["first", "Delete the first node."], ["last", "Delete the last node."], ["middle", "Delete a node from the middle."], ["empty", "Delete every node, until the list is empty."]] as const;

export function DeleteLab() {
  const [list, setList] = useState<number[]>([...QUEUE_START]);
  const [method, setMethod] = useState<Method>("previous");
  const [last, setLast] = useState<Deleted | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const remove = (ticket: number) => {
    const r = deleteTicket(list, ticket, method), i = list.indexOf(ticket);
    setList(r.list); setLast(r);
    add(setWon, [i === 0 && "first", i === list.length - 1 && list.length > 1 && "last", i > 0 && i < list.length - 1 && "middle", r.list.length === 0 && "empty"]);
  };
  return (
    <section className="box turn lab" aria-label="Delete a node">
      <div className="head"><span>Delete a node</span>{count(won, DEL_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Method">
          <button type="button" className={`btn ${method === "previous" ? "main" : ""}`} aria-pressed={method === "previous"} onClick={() => setMethod("previous")}>With a previous pointer</button>
          <button type="button" className={`btn ${method === "link" ? "main" : ""}`} aria-pressed={method === "link"} onClick={() => setMethod("link")}>With a pointer to a pointer</button>
        </div>
        <Chain values={list} marks={{ 0: "head" }} label="The queue" />
        <div className="row" role="group" aria-label="Who leaves">
          {list.map((t) => <button key={t} type="button" className="btn" onClick={() => remove(t)}>Ticket {t} leaves</button>)}
          <button type="button" className="btn" onClick={() => { setList([...QUEUE_START]); setLast(null); }}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">
          {!last ? "Choose who leaves. Watch which arrow is rewritten, and which lines run."
            : last.list.length === 0 && last.found ? "The last node is gone, and head is NULL: an empty list. Both methods needed no extra code for this."
            : `The only arrow that changed: ${last.rewritten}.`}
        </p>
        {last && <ol className="ll-lines mono" aria-label="Lines that ran">{last.lines.map((l) => <li key={l}>{l}</li>)}</ol>}
        <Goals items={DEL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Lesson 3: a queue in a ring ---------- */
export const CAP = 5;
export interface Ring { cells: (number | null)[]; head: number; size: number; next: number; msg: string }
export const RING_START: Ring = { cells: Array<number | null>(CAP).fill(null), head: 0, size: 0, next: 201, msg: "" };
export type RingOrder = "add" | "serve";
/** The place where the next ticket is stored. */
export const tailOf = (r: Pick<Ring, "head" | "size">) => (r.head + r.size) % CAP;
export function ring(r: Ring, order: RingOrder): Ring {
  if (order === "add") {
    if (r.size === CAP) return { ...r, msg: "full" };
    const cells = [...r.cells];
    cells[tailOf(r)] = r.next;
    return { ...r, cells, size: r.size + 1, next: r.next + 1, msg: "" };
  }
  if (r.size === 0) return { ...r, msg: "empty" };
  const cells = [...r.cells];
  cells[r.head] = null;
  return { ...r, cells, head: (r.head + 1) % CAP, size: r.size - 1, msg: "" };
}
const RING_GOALS = [["fill", "Fill all five places."], ["full", "Try to add a ticket to a full ring."], ["empty", "Try to serve a customer from an empty ring."], ["wrap", "Make a ticket land in place 0 after the head has moved on."]] as const;

export function RingLab() {
  const [r, setR] = useState<Ring>(RING_START);
  const [won, setWon] = useState(new Set<string>());
  const go = (o: RingOrder) => {
    const n = ring(r, o);
    setR(n);
    add(setWon, [n.size === CAP && "fill", n.msg === "full" && "full", n.msg === "empty" && "empty", o === "add" && !n.msg && tailOf(r) === 0 && r.head > 0 && "wrap"]);
  };
  const tail = tailOf(r);
  return (
    <section className="box turn lab" aria-label="Ring buffer">
      <div className="head"><span>A queue in a ring of five places</span>{count(won, RING_GOALS)}</div>
      <div className="pad">
        <div className="ll-ring" role="img" aria-label={`Five places: ${r.cells.map((c, i) => `place ${i} ${c ?? "empty"}`).join(", ")}. The head is place ${r.head}. The next ticket goes to place ${tail}${r.size === CAP ? ", which is the head: the ring is full" : ""}.`}>
          {r.cells.map((c, i) => (
            <div key={i} className="ll-cell">
              <span className="ll-tag mono">{[r.size > 0 && i === r.head && "head", i === tail && r.size < CAP && "tail"].filter(Boolean).join(" ")}</span>
              <span className={`ll-node mono ${c === null ? "free" : ""}`}><b>{c ?? "-"}</b></span>
              <small className="mono">{i}</small>
            </div>
          ))}
        </div>
        <div className="row">
          <button type="button" className="btn main" onClick={() => go("add")}>Add ticket {r.next}</button>
          <button type="button" className="btn" onClick={() => go("serve")}>Serve the first customer</button>
          <button type="button" className="btn" onClick={() => setR(RING_START)}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">
          {r.msg === "full" ? "All five places are used. The ring refuses the new ticket. The program must say so, and must not overwrite the first customer."
            : r.msg === "empty" ? "Nobody is waiting. There is nothing to serve, and the program must check this."
            : `${r.size} waiting. The next ticket goes to place (head + size) % 5 = (${r.head} + ${r.size}) % 5 = ${tail}.`}
        </p>
        <Goals items={RING_GOALS} won={won} />
      </div>
    </section>
  );
}
