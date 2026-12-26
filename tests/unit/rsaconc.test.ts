import { describe, expect, it } from "vitest";
import {
  aliveCount, bfsStates, BFS_PROGRAM, binaryWorst, channelProgram, channelStart, channelStep, DIJKSTRA_PROGRAM, dijkstraSteps,
  fewestTable, greedyCount, interleavings, linearWorst, LOCK_PROGRAM, lockOutcomes, lockStart, lockStep, MOVE_WAYS, moveProgram,
  pairSteps, PORTS, recvKind, scheduleAt, SCHEDULE_PROGRAM, schedulePrint, SCHEDULE_TOTAL, SEND_TYPES, sendError, sendProgram,
  stepsProgram, tableProgram, TABLE_TARGETS, type Alive, type SendAction,
} from "@/components/lesson/rsaconc";
import { runner } from "@/lib/runner";

const run = (code: string, stdin = "") => runner.run({ language: "rust", code, stdin });
const errors = (r: Awaited<ReturnType<typeof run>>) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);

describe("the schedule lab (threads)", () => {
  it("has twenty distinct orders that keep the order of each machine", () => {
    const all = interleavings();
    expect(all.length).toBe(20);
    expect(new Set(all).size).toBe(20);
    for (const o of all) {
      expect([...o].filter((c) => c === "A").length).toBe(3);
      const lines = schedulePrint(o);
      expect(lines.filter((l) => l.startsWith("Machine A")).map((l) => l.split(" ").pop())).toEqual(["10", "20", "30"]);
      expect(lines.filter((l) => l.startsWith("Machine B")).map((l) => l.split(" ").pop())).toEqual(["40", "25", "25"]);
    }
    expect(new Set([0, 1, 2, 3, 4].map(scheduleAt)).size).toBe(5);
  });
  it("prints the same total after the joins", async () => {
    const r = await run(SCHEDULE_PROGRAM);
    expect([r.status, r.stdout]).toEqual(["ok", `Total: ${SCHEDULE_TOTAL}\n`]);
  }, 60_000);
});

describe("the move lab", () => {
  it("shows what the compiler says to each way", async () => {
    for (const w of MOVE_WAYS) {
      const r = await run(moveProgram(w.body));
      if (w.says) {
        expect([w.title, r.status]).toEqual([w.title, "compile_error"]);
        expect(errors(r)[0]).toContain(w.says);
      } else {
        expect([w.title, r.status, r.stdout]).toEqual([w.title, "ok", `${w.shows}\n`]);
      }
    }
  }, 300_000);
});

describe("the channel lab", () => {
  const states: Alive[] = [{ main: false, a: false, b: false }, { main: true, a: false, b: false }, { main: true, a: true, b: false }];
  it("does what try_recv does for every state", async () => {
    for (const messages of [0, 2]) for (const alive of states) {
      const r = await run(channelProgram(messages, aliveCount(alive)));
      const kind = recvKind(messages, alive);
      const want = kind === "message" ? "Ok(0)" : kind === "closed" ? "Err(Disconnected)" : "Err(Empty)";
      expect([messages, aliveCount(alive), r.status, r.stdout]).toEqual([messages, aliveCount(alive), "ok", `${want}\n`]);
    }
  }, 300_000);
  it("gets stuck when the machines end and main keeps its sender", () => {
    let s = channelStart();
    for (const a of ["sendA", "endA", "endB", "recv", "recv"] as const) s = channelStep(s, a);
    expect(s.stuck).toBe(true);
    expect(s.queue).toEqual([]);
    s = channelStep(s, "dropMain");
    s = channelStep(s, "recv");
    expect(s.closedSeen).toBe(true);
  });
  it("delivers a waiting message even after all senders are gone", () => {
    let s = channelStart();
    for (const a of ["sendB", "endA", "endB", "dropMain"] as const) s = channelStep(s, a);
    expect(recvKind(s.queue.length, s.alive)).toBe("message");
  });
});

describe("the lock lab (mutex)", () => {
  it("loses an update without a lock, and never with one", () => {
    expect(lockOutcomes(false)).toEqual({ 8: 2, 9: 4 });
    expect(lockOutcomes(true)).toEqual({ 8: 2 });
    const s = lockStep(lockStep(lockStart(), "A", true)!, "B", true);
    expect(s).toBeNull();
  });
  it("gives the exact total with a real Mutex", async () => {
    for (let i = 0; i < 3; i++) {
      const r = await run(LOCK_PROGRAM);
      expect([r.status, r.stdout]).toEqual(["ok", "Free seats: 8\n"]);
    }
  }, 120_000);
});

describe("the send lab (Send and Sync)", () => {
  it("builds or refuses exactly as the lab says", async () => {
    for (let t = 0; t < SEND_TYPES.length; t++) for (const action of ["move", "share"] as SendAction[]) {
      const r = await run(sendProgram(t, action));
      const want = sendError(t, action);
      if (want) {
        expect([SEND_TYPES[t].name, action, r.status]).toEqual([SEND_TYPES[t].name, action, "compile_error"]);
        expect(errors(r)[0]).toContain(want);
      } else {
        expect([SEND_TYPES[t].name, action, r.status, r.stdout]).toEqual([SEND_TYPES[t].name, action, "ok", "ok\n"]);
      }
    }
  }, 300_000);
});

describe("the steps lab (Big O)", () => {
  it("counts the worst case of real searches", async () => {
    const sizes = [1, 2, 3, 10, 100, 1000];
    const r = await run(stepsProgram(sizes));
    expect(r.status).toBe("ok");
    const rows = r.stdout.trim().split("\n").map((l) => l.split(" ").map(Number));
    expect(rows).toEqual(sizes.map((n) => [n, linearWorst(n), binaryWorst(n), pairSteps(n)]));
  }, 120_000);
});

describe("the graph lab (breadth-first search)", () => {
  it("takes the ports in the order of the real search", async () => {
    const r = await run(BFS_PROGRAM);
    expect(r.status).toBe("ok");
    const states = bfsStates();
    const order = states.filter((s) => s.taken !== null).map((s) => s.taken);
    const last = states[states.length - 1];
    expect(r.stdout).toBe(`[${order.join(", ")}]\n[${last.legs.join(", ")}]\n`);
    expect(order.length).toBe(PORTS.length);
    expect(last.legs[7]).toBe(3);
  }, 60_000);
});

describe("the heap lab (Dijkstra)", () => {
  it("takes the trips in the order of the real heap", async () => {
    const r = await run(DIJKSTRA_PROGRAM);
    expect(r.status).toBe("ok");
    const steps = dijkstraSteps();
    expect(r.stdout).toBe(steps.map((s) => `${s.pop.minutes} ${s.pop.port} ${s.skipped ? "skipped" : "final"}`).join("\n") + "\n");
    expect(steps[steps.length - 1].best[7]).toBe(175);
    expect(steps.some((s) => s.skipped)).toBe(true);
  }, 60_000);
});

describe("the table lab (dynamic programming)", () => {
  it("fills the same table as the program", async () => {
    for (const target of TABLE_TARGETS) {
      const r = await run(tableProgram(target));
      expect(r.status).toBe("ok");
      const { best, used } = fewestTable(target);
      expect(r.stdout).toBe(`[${best.join(", ")}]\n[${used.join(", ")}]\n${greedyCount(target)}\n`);
    }
    expect(greedyCount(15)).toBe(4);
    expect(fewestTable(15).best[15]).toBe(3);
  }, 300_000);
});
