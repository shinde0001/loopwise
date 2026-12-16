import { describe, expect, it } from "vitest";
import { chunks, consume, deskStart, FORK_TURNS_MAX, opsOf, printersAfterLoop, processCount, produce, QUEUE_CAP, raceDone, raceRun, raceStart, raceStep, tick } from "@/components/lesson/running";
import { runner } from "@/lib/runner";

describe("fork lab", () => {
  it("doubles with every turn, and only adds one when the child leaves", () => {
    expect([0, 1, 2, 3, 4].map((t) => processCount(t, false))).toEqual([1, 2, 4, 8, 16]);
    expect([0, 1, 2, 3, 4].map((t) => processCount(t, true))).toEqual([1, 2, 3, 4, 5]);
    expect(printersAfterLoop(3, true)).toBe(1);
    expect(printersAfterLoop(3, false)).toBe(8);
    expect(FORK_TURNS_MAX).toBe(4);
  });
  it("matches a real program (processes are counted through a pipe)", async () => {
    const count = async (leave: boolean) => (await runner.run({ language: "c", code: `#include <stdio.h>
#include <sys/wait.h>
#include <unistd.h>
int main(void) {
    int fd[2];
    pipe(fd);
    pid_t first = getpid();
    for (int i = 0; i < 3; i++) { pid_t p = fork(); if (${leave ? 1 : 0} && p == 0) { break; } }
    char c = 'x';
    if (write(fd[1], &c, 1) != 1) { return 1; }
    while (wait(NULL) > 0) {}
    if (getpid() == first) {
        close(fd[1]);
        int n = 0;
        while (read(fd[0], &c, 1) == 1) { n++; }
        printf("%d\\n", n);
    }
    return 0;
}`, stdin: "" })).stdout;
    expect(await count(false)).toBe(`${processCount(3, false)}\n`);
    // A child that leaves the loop still ends up counted once, because it writes its byte after the loop.
    expect(await count(true)).toBe(`${processCount(3, true)}\n`);
  }, 60000);
});

describe("chunks", () => {
  it("shares 10 items between 3 threads as 4, 3, 3 and covers every item once", () => {
    const { parts, lost } = chunks(10, 3);
    expect(parts.map((p) => p.to - p.from)).toEqual([4, 3, 3]);
    expect(lost).toBe(0);
    expect(parts.map((p) => [p.from, p.to])).toEqual([[0, 4], [4, 7], [7, 10]]);
  });
  it("the simple split loses the rest", () => {
    expect(chunks(10, 3, true).lost).toBe(1);
    expect(chunks(9, 3, true).lost).toBe(0);
  });
  it("more threads than items leaves some with nothing", () => {
    const { parts } = chunks(2, 5);
    expect(parts.map((p) => p.to - p.from)).toEqual([1, 1, 0, 0, 0]);
  });
  it("always covers all items, without a gap or an overlap", () => {
    for (let n = 1; n <= 20; n++) for (let t = 1; t <= 6; t++) {
      const { parts, lost } = chunks(n, t);
      expect(lost).toBe(0);
      parts.forEach((p, i) => { if (i > 0) expect(p.from).toBe(parts[i - 1].to); });
      expect(parts[parts.length - 1].to).toBe(n);
    }
  });
});

describe("race lab", () => {
  it("alternating steps lose an update", () => {
    const { r } = raceRun(false, [0, 1, 0, 1, 0, 1]);
    expect(raceDone(r)).toBe(true);
    expect(r.shared).toBe(1);
  });
  it("one thread after the other gives 2", () => {
    expect(raceRun(false, [0, 0, 0, 1, 1, 1]).r.shared).toBe(2);
  });
  it("every schedule of the plain program ends with 1 or 2, never more", () => {
    const seen = new Set<number>();
    const go = (r = raceStart(false)) => {
      if (raceDone(r)) { seen.add(r.shared); return; }
      for (const w of [0, 1] as const) { const x = raceStep(r, w); if (x.ev === "ok") go(x.r); }
    };
    go();
    expect([...seen].sort()).toEqual([1, 2]);
  });
  it("with the mutex, every schedule ends with 2, and the second lock is refused", () => {
    const seen = new Set<number>();
    let refused = 0;
    const go = (r = raceStart(true)) => {
      if (raceDone(r)) { seen.add(r.shared); return; }
      for (const w of [0, 1] as const) { const x = raceStep(r, w); if (x.ev === "ok") go(x.r); else if (x.ev === "blocked") refused++; }
    };
    go();
    expect([...seen]).toEqual([2]);
    expect(refused).toBeGreaterThan(0);
    const a = raceStep(raceStart(true), 0).r;
    expect(raceStep(a, 1).ev).toBe("blocked");
    expect(opsOf(a)).toHaveLength(5);
  });
  it("a finished thread has no step", () => {
    const r = raceRun(false, [0, 0, 0]).r;
    expect(raceStep(r, 0).ev).toBe("done");
  });
});

describe("waiting lab", () => {
  it("a consumer that finds the queue empty waits, and the producer wakes it", () => {
    const a = consume(deskStart(false));
    expect(a.ev).toBe("empty");
    expect(a.d.cw).toBe(true);
    const b = produce(a.d);
    expect(b.ev).toBe("woke-consumer");
    expect(b.d.cw).toBe(false);
    expect(b.d.q).toBe(1);
  });
  it("a producer waits at a full queue and is woken by a serve", () => {
    let d = deskStart(false);
    for (let i = 0; i < QUEUE_CAP; i++) d = produce(d).d;
    const f = produce(d);
    expect(f.ev).toBe("full");
    expect(f.d.q).toBe(QUEUE_CAP);
    const g = consume(f.d);
    expect(g.ev).toBe("woke-producer");
    expect(g.d.pw).toBe(false);
  });
  it("only busy waiting wastes processor time", () => {
    const waiting = consume(deskStart(true)).d;
    expect(tick(waiting).wasted).toBeGreaterThan(0);
    expect(tick(consume(deskStart(false)).d).wasted).toBe(0);
    expect(tick(deskStart(true)).wasted).toBe(0);
  });
});
