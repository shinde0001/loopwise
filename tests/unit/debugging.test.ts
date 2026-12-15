import { describe, expect, it } from "vitest";
import { AMOUNTS, SOURCE, buildStops, move } from "@/components/lesson/debugging";
import { runner } from "@/lib/runner";

const none = new Set<number>();
describe("debugger desk", () => {
  it("prints what the real program prints", async () => {
    const r = await runner.run({ language: "c", code: SOURCE.join("\n") + "\n", stdin: "" });
    const stops = buildStops(AMOUNTS);
    expect(stops[stops.length - 1].kind).toBe("end");
    expect(stops[stops.length - 1].out).toBe(r.stdout);
  });
  it("stays on lines of the source", () => {
    for (const s of buildStops()) for (const f of s.stack) expect(f.line).toBeGreaterThan(0), expect(f.line).toBeLessThanOrEqual(SOURCE.length);
  });
  it("step goes into a call, next goes over it", () => {
    const stops = buildStops();
    const at = stops.findIndex((s) => s.stack[0]?.fn === "day_total" && s.stack[0].line === 14);
    expect(stops[move(stops, at, "step", none, false).to].stack[0].fn).toBe("fee_for");
    const n = move(stops, at, "next", none, false);
    expect(stops[n.to].stack[0].fn).toBe("day_total");
  });
  it("finish returns the fee, and refuses in main", () => {
    const stops = buildStops();
    const at = stops.findIndex((s) => s.stack[0]?.fn === "fee_for" && s.stack[0].vars.amount === "500");
    expect(move(stops, at, "finish", none, false).say).toContain("Value returned is 5");
    expect(move(stops, 0, "finish", none, false).to).toBe(0);
  });
  it("continue stops at a breakpoint and a watch sees total change", () => {
    const stops = buildStops();
    const m = move(stops, 0, "continue", new Set([8]), false);
    expect(m.hit).toBe("break");
    const at = stops.findIndex((s) => s.stack[0]?.fn === "day_total");
    expect(move(stops, at + 1, "continue", none, true).hit).toBe("watch");
  });
});

import { CHANGES, REPORT, REPORT_TASKS, SHRINK_START, buggyBest, judgeReport, rightBest, runShrink } from "@/components/lesson/debugging";

describe("report reader", () => {
  it("points at the right lines of the report", () => {
    expect(REPORT[REPORT_TASKS[0].line]).toContain("stack-buffer-overflow");
    expect(REPORT[REPORT_TASKS[1].line]).toContain("READ of size 4");
    expect(REPORT[REPORT_TASKS[2].line]).toMatch(/#0 .* in main main\.c:8/);
    expect(REPORT[REPORT_TASKS[3].line]).toContain("'customers'");
    expect(judgeReport(0, 1)).toBe(true);
    expect(judgeReport(0, 2)).toBe(false);
  });
});

describe("shrink lab", () => {
  it("friday fails, one loss fails, a deposit cures", () => {
    expect(runShrink(SHRINK_START)).toMatchObject({ printed: 0, right: -90, fails: true });
    expect(runShrink([false, false, true, false, false, false])).toMatchObject({ printed: 0, right: -90, fails: true });
    expect(runShrink([true, true, false, false, false, true])?.fails).toBe(false);
    expect(runShrink([false, false, false, false, false, false])).toBeNull();
  });
  it("matches the real program", async () => {
    for (const xs of [[-200, -500, -90], [-5], [40, -90, 25], [...CHANGES]]) {
      const code = `#include <stdio.h>\nint main(void) {\nint c[${xs.length}] = {${xs.join(",")}};\nint best = 0;\nfor (int i = 0; i < ${xs.length}; i++) { if (c[i] > best) { best = c[i]; } }\nprintf("%d", best);\nreturn 0;\n}\n`;
      const r = await runner.run({ language: "c", code, stdin: "" });
      expect(r.stdout).toBe(String(buggyBest(xs)));
    }
    expect(rightBest([-200, -90, -300])).toBe(-90);
  });
});
