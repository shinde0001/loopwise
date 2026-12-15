import { describe, expect, it } from "vitest";
import { CAP, deleteTicket, QUEUE_START, RING_START, ring, tailOf, TICKETS, walk, WALK_START, type Method, type RingOrder, type Walk, type WalkOrder } from "@/components/lesson/linking";
import { runner } from "@/lib/runner";

const NODE = `#include <stdio.h>\n#include <stdlib.h>\nstruct node { int ticket; struct node *next; };\n`;
const run = (code: string) => runner.run({ language: "c", code, stdin: "" });

describe("walk along a chain", () => {
  const seqs: WalkOrder[][] = [
    ["show", "advance", "show", "advance", "show", "advance"],
    ["show", "show", "advance", "advance", "show"],
    ["advance", "show", "advance", "advance"],
  ];
  it("matches the real program until NULL is reached", async () => {
    for (const seq of seqs) {
      let w: Walk = WALK_START;
      for (const o of seq) w = walk(w, o);
      expect(w.crashed).toBe(false);
      const body = seq.map((o) => (o === "advance" ? "cur = cur->next;" : 'printf("%d ", cur->ticket);')).join("\n");
      const r = await run(`${NODE}int main(void) {\nstruct node c = {103, NULL}, b = {102, &c}, a = {101, &b};\nstruct node *cur = &a;\n${body}\nprintf("|%d", cur == NULL);\nreturn 0;\n}`);
      expect(r.stdout.trim()).toBe(`${w.shown.join(" ")} |${w.at === TICKETS.length ? 1 : 0}`);
    }
  });
  it("crashes in the real program when NULL is followed", async () => {
    let w: Walk = WALK_START;
    for (let i = 0; i < 3; i++) w = walk(w, "advance");
    expect(walk(w, "show").crashed).toBe(true);
    expect(walk(w, "advance").crashed).toBe(true);
    const r = await run(`${NODE}int main(void) {\nstruct node c = {103, NULL}, b = {102, &c}, a = {101, &b};\nstruct node *cur = &a;\ncur = cur->next; cur = cur->next; cur = cur->next;\nprintf("%d", cur->ticket);\nreturn 0;\n}`);
    expect(r.stderr).toMatch(/null pointer/);
  });
  it("ignores orders after a crash", () => {
    let w: Walk = WALK_START;
    for (let i = 0; i < 4; i++) w = walk(w, "advance");
    expect(w.crashed).toBe(true);
    expect(walk(w, "show")).toBe(w);
  });
});

describe("delete from a list", () => {
  const cProgram = (ticket: number, method: Method) => {
    const find = method === "previous"
      ? `struct node *prev = NULL, *cur = head;\nwhile (cur != NULL && cur->ticket != ${ticket}) { prev = cur; cur = cur->next; }\nif (cur != NULL) { if (prev == NULL) head = cur->next; else prev->next = cur->next; free(cur); }`
      : `struct node **link = &head;\nwhile (*link != NULL && (*link)->ticket != ${ticket}) link = &(*link)->next;\nif (*link != NULL) { struct node *gone = *link; *link = gone->next; free(gone); }`;
    return `${NODE}int main(void) {\nstruct node *head = NULL;\nfor (int t = 104; t >= 101; t--) { struct node *n = malloc(sizeof *n); n->ticket = t; n->next = head; head = n; }\n${find}\nfor (struct node *c = head; c; c = c->next) printf("%d ", c->ticket);\nwhile (head) { struct node *x = head->next; free(head); head = x; }\nreturn 0;\n}`;
  };
  it("gives the same list as the real program, for both methods", async () => {
    for (const method of ["previous", "link"] as const) for (const t of [101, 102, 104, 999]) {
      const r = await run(cProgram(t, method));
      expect(r.stdout.trim()).toBe(deleteTicket(QUEUE_START, t, method).list.join(" "));
    }
  }, 60_000);
  it("names the rewritten arrow, and the first node needs head", () => {
    expect(deleteTicket(QUEUE_START, 101, "previous").rewritten).toBe("head");
    expect(deleteTicket(QUEUE_START, 103, "link").rewritten).toBe("the next of 102");
    expect(deleteTicket(QUEUE_START, 7, "link").found).toBe(false);
    expect(deleteTicket([5], 5, "previous").list).toEqual([]);
  });
});

describe("ring buffer", () => {
  const seq: RingOrder[] = ["add", "add", "add", "serve", "add", "add", "add", "add", "serve", "serve", "add", "serve", "serve", "serve", "serve", "serve", "serve", "add"];
  it("behaves like a real ring buffer", async () => {
    let r = RING_START;
    const log: string[] = [];
    for (const o of seq) { r = ring(r, o); log.push(r.msg || "ok"); }
    const body = seq.map((o) => o === "add"
      ? `if (size == CAP) puts("full"); else { cells[(head + size) % CAP] = next++; size++; puts("ok"); }`
      : `if (size == 0) puts("empty"); else { head = (head + 1) % CAP; size--; puts("ok"); }`).join("\n");
    const res = await run(`#include <stdio.h>\n#define CAP ${CAP}\nint main(void) {\nint cells[CAP] = {0}, head = 0, size = 0, next = 201;\n${body}\nprintf("%d %d %d", head, size, next);\nreturn 0;\n}`);
    expect(res.stdout.trim().split("\n")).toEqual([...log, `${r.head} ${r.size} ${r.next}`]);
  });
  it("wraps around, and refuses when full or empty", () => {
    let r = RING_START;
    for (let i = 0; i < CAP; i++) r = ring(r, "add");
    expect(ring(r, "add").msg).toBe("full");
    r = ring(r, "serve");
    r = ring(r, "add");
    expect(r.cells[0]).toBe(206);
    expect(tailOf(r)).toBe(r.head);
    expect(ring(RING_START, "serve").msg).toBe("empty");
  });
});
