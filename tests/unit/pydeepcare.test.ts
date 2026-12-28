import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { alarmStats, fiveAdvice, fiveGoals, safetyGoals, safetyReport, STOPS, type Defence, MESSAGE, privacyCheck, privacyGoals, sentText, fairGoals, fairRow, BUCKETS, DECLINED, monitorGoals, countNew, gateGoals, gateReasons, versionGoals, versionOf, WAYS, type Way } from "@/components/lesson/pydeepcare";
import { runner } from "@/lib/runner";

async function py(code: string) {
  const r = await runner.run({ language: "python", code, stdin: "" });
  expect(r.stderr).toBe("");
  return r.stdout.trim().split("\n");
}

describe("canary", () => {
  it("has the buckets that Python calculates", async () => {
    const rows = await py(`import hashlib\nfor n in range(1, 41):\n    print(int(hashlib.sha256(f"M{n:03}".encode()).hexdigest(), 16) % 100)`);
    expect(BUCKETS).toEqual(rows.map(Number));
  });
  it("counts and judges", () => {
    expect(countNew(0)).toBe(0);
    expect(countNew(100)).toBe(40);
    expect(versionOf(4, 5)).toBe("new");
    expect(versionOf(5, 5)).toBe("old");
    expect(versionGoals(0, 10)).toEqual(["ten"]);
    expect(versionGoals(10, 30)).toEqual(["grow"]);
    expect(versionGoals(30, 0)).toEqual(["back"]);
  });
});

describe("gate", () => {
  it("has the numbers of the lesson run", async () => {
    const text = readFileSync("content/python/deep/testing-models/demos/candidates.py", "utf8");
    const rows = await py(text);
    expect(rows).toHaveLength(Object.keys(WAYS).length);
    for (const row of rows) {
      const way = Object.keys(WAYS).filter((w) => row.startsWith(w + " ")).sort((a, b) => b.length - a.length)[0] as Way;
      const numbers = row.slice(way.length).match(/\d+/g)!.map(Number);
      expect(numbers).toEqual([WAYS[way][0][0], 60, WAYS[way][0][1], WAYS[way][1][0], 30, WAYS[way][1][1]]);
    }
  }, 60_000);
  it("judges as the lesson run does", () => {
    expect(gateReasons("pixels / brightest", 2, true)).toEqual([]);
    expect(gateReasons("darkest to brightest", 2, true)).toHaveLength(5);
    expect(gateReasons("pixels / 255 * 2", 2, true)).toEqual(["Priyanka's photos: lost 12 photos", "workshop photos: more cracks called fine"]);
    expect(gateGoals("pixels / brightest", 2, true)).toEqual(["release"]);
    expect(gateGoals("pixels / 255 * 2", 30, false)).toEqual(["loose"]);
  });
});

describe("alarm", () => {
  it("has the series and the alarms of the lesson run", async () => {
    const text = readFileSync("content/python/deep/monitoring-models/demos/alarm.py", "utf8");
    const gen = text.slice(0, text.indexOf("def alarm_days"));
    expect((await py(gen + "print(declined)"))[0]).toBe("[" + DECLINED.map((v) => String(v)).join(", ") + "]");
    const rows = (await py(text)).slice(1).map((r) => r.trim().split(/\s+/));
    for (const [limit, window, falseCount, late] of rows) {
      const s = alarmStats(Number(limit), Number(window));
      expect(s.false).toBe(Number(falseCount));
      expect(s.late === null ? "never" : String(s.late)).toBe(late);
    }
  });
  it("judges the goals", () => {
    expect(monitorGoals(0.14, 3)).toEqual(["calm"]);
    expect(monitorGoals(0.11, 3)).toEqual(["noisy"]);
    expect(monitorGoals(0.24, 3)).toEqual(["late"]);
  });
});

describe("fair vectors", () => {
  it("has the cosines of the lesson run", async () => {
    const rows = await py(readFileSync("content/python/deep/fair-models/demos/tiny-vectors.py", "utf8"));
    const numbers = rows.filter((r) => r.startsWith("  ")).map((r) => r.match(/[+-]\d\.\d\d/g)!.map(Number));
    const expected = [0, 0.5, 1].flatMap((share) => (["nurse", "mechanic"] as const).map((job) => { const r = fairRow(job, share); return [Number(r.he.toFixed(2)), Number(r.she.toFixed(2))]; }));
    expect(numbers).toEqual(expected);
    expect(fairGoals("nurse", 0)).toEqual(["see"]);
    expect(fairGoals("nurse", 50)).toEqual(["half"]);
    expect(fairGoals("mechanic", 100)).toEqual(["equal"]);
  });
});

describe("privacy", () => {
  it("hides what the lesson program hides", async () => {
    const rows = await py(readFileSync("content/python/deep/privacy/demos/redact.py", "utf8"));
    const personal = new Set(MESSAGE.flatMap((p, i) => (p.k === "text" || p.k === "need" ? [] : [i])));
    expect(sentText(personal)).toBe(rows[0]);
    expect(MESSAGE.map((p) => p.t).join("")).toContain("Anna Roth");
    expect(privacyCheck(personal)).toEqual({ leaks: 0, useful: true });
    expect(privacyCheck(new Set())).toEqual({ leaks: 4, useful: true });
    expect(privacyGoals(personal)).toEqual(["clean", "useful", "both"]);
    expect(privacyGoals(new Set([5]))).toEqual(["useful"].slice(1));
  });
});

describe("defences", () => {
  it("gives the same report as the lesson program", async () => {
    const rows = await py(readFileSync("content/python/deep/ai-safety/demos/defences.py", "utf8"));
    const sets: Defence[][] = [[], ["person approves money"], ["allow-list"], ["allow-list", "limit per member"], ["refuse everything"]];
    sets.forEach((set, i) => {
      const line = rows[i * 2 + 1].trim();
      const r = safetyReport(set);
      expect(line).toBe(`attacks through: ${r.through.join(", ") || "none"}; normal question: ${r.question}`);
    });
    expect(Object.keys(STOPS)).toHaveLength(5);
    expect(safetyGoals(["allow-list", "limit per member"])).toEqual(["safe", "useful"]);
    expect(safetyGoals(["refuse everything"])).toEqual(["safe", "lazy"]);
  });
});

describe("five questions", () => {
  it("gives the advice of the lesson program in all 32 cases", async () => {
    const text = readFileSync("content/python/deep/when-not-to-use-ai/demos/decide.py", "utf8");
    const code = text.slice(0, text.indexOf("# Five questions")) + `names = ["rule", "examples", "cheap_mistakes", "must_explain", "watched"]\nfor n in range(32):\n    print(advice({name: bool((n >> (4 - i)) & 1) for i, name in enumerate(names)}))`;
    const rows = await py(code);
    for (let n = 0; n < 32; n++) expect(fiveAdvice([0, 1, 2, 3, 4].map((i) => ((n >> (4 - i)) & 1) === 1))).toBe(rows[n]);
    expect(fiveGoals([false, true, true, false, true])).toEqual(["ai"]);
    expect(fiveGoals([true, false, false, false, false])).toEqual(["code"]);
  });
});
