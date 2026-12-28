import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { arrowGoals, chatInput, cosine, costGoals, limitGoals, monthCost, outcomes, PROMPT_QUESTIONS, promptGoals, promptText, requestCost, retryGoals, SCRIPTS, simulate, standInReply, TUNE_SCORES, type Arrow, type PromptQuestion } from "@/components/lesson/pydeepsearch";
import { runner } from "@/lib/runner";

async function py(code: string) {
  const r = await runner.run({ language: "python", code, stdin: "" });
  expect(r.stderr).toBe("");
  return r.stdout.trim().split("\n");
}
const lessonFile = (path: string) => readFileSync(`content/python/deep/${path}`, "utf8");
/** A program of a lesson with another main part, and the same second files. */
const withMain = (path: string, main: string) => {
  const text = lessonFile(path);
  return `# file: main.py\n${main}\n${text.slice(text.indexOf("\n# file: ", 1) + 1)}`;
};

describe("arrows", () => {
  it("has the cosine that Python calculates", async () => {
    const pages: Arrow[] = [[1, 1], [6, 8], [4, -3], [-3, -4], [5, 4], [-9, 2]];
    const rows = await py(`for x, y in ${JSON.stringify(pages)}:\n    print((3 * x + 4 * y) / (5 * (x * x + y * y) ** 0.5))`);
    pages.forEach((p, i) => expect(cosine([3, 4], p)).toBeCloseTo(Number(rows[i]), 10));
    expect(cosine([3, 4], [0, 0])).toBeNull();
    expect(arrowGoals([6, 8])).toEqual(["same"]);
    expect(arrowGoals([4, -3])).toEqual(["right"]);
    expect(arrowGoals([5, 4])).toEqual(["dot"]);
    expect(arrowGoals([-3, -4])).toEqual(["opposite"]);
  });
});

describe("lowest score", () => {
  it("shows the scores that MiniLM gives", async () => {
    const demo = lessonFile("small-search-engine/demos/limit.py");
    const main = demo.slice("# file: main.py\n".length, demo.indexOf("print(\"limit right")) + 'for (q, _), (score, correct, has) in zip(questions, results):\n    print(f"{q};{score:.3f};{correct or not has};{has}")';
    const rows = (await py(withMain("small-search-engine/demos/limit.py", main))).map((l) => l.split(";"));
    expect(rows.map((r) => [r[0], Number(r[1]), r[3] === "True"])).toEqual(TUNE_SCORES.map((t) => [...t]));
    expect(rows.every((r) => r[2] === "True")).toBe(true);
  }, 60_000);
  it("counts as the table of the lesson does", () => {
    expect(outcomes(0.2)).toEqual({ right: 8, missed: 0, declined: 2, madeUp: 2 });
    expect(outcomes(0.25)).toEqual({ right: 5, missed: 3, declined: 3, madeUp: 1 });
    expect(limitGoals(0.2)).toEqual(["all", "both"]);
    expect(limitGoals(0.3)).toEqual(["none"]);
  });
});

describe("prompts", () => {
  it("gets the replies of the stand-in", async () => {
    const all = [false, true].flatMap((facts) => [false, true].flatMap((wayOut) => (Object.keys(PROMPT_QUESTIONS) as PromptQuestion[]).map((q) => ({ parts: { facts, wayOut }, q }))));
    const main = `from service import ask_model\nfor p in ${JSON.stringify(all.map((a) => promptText(a.parts, a.q)))}:\n    print(ask_model(p))`;
    expect(await py(withMain("prompts/demos/vague.py", main))).toEqual(all.map((a) => standInReply(a.parts, a.q)));
    expect(promptGoals({ facts: false, wayOut: false }, "bag")).toEqual(["invent"]);
    expect(promptGoals({ facts: true, wayOut: true }, "bag")).toEqual(["right"]);
    expect(promptGoals({ facts: true, wayOut: true }, "helmet")).toEqual(["honest"]);
  });
});

describe("costs", () => {
  it("adds up as Python does", async () => {
    const rows = await py("def cost(i, o):\n    return (i * 200 + o * 1000) / 1_000_000\nprint(cost(500, 100))\nprint(cost(500, 100) * 1000 * 30)\nfor n in (10, 20, 30):\n    print(sum((t - 1) * 100 + 50 for t in range(1, n + 1)))");
    expect([requestCost(500, 100), monthCost(1000, 500, 100), chatInput(10), chatInput(20), chatInput(30)].map((n) => Number(n.toFixed(6)))).toEqual(rows.map(Number));
    expect(costGoals(1000, 200, 50, 20)).toEqual(["cheap", "output", "chat"]);
  });
});

describe("retries", () => {
  it("behaves as the loop of the lesson does", async () => {
    const cases = Object.values(SCRIPTS).flatMap((s) => [1, 2, 3, 4, 5].map((tries) => ({ script: [...s], tries })));
    const retry = lessonFile("api-errors/demos/retry.py");
    const head = retry.slice("# file: main.py\n".length, retry.indexOf("service = FlakyService"));
    const main = `${head}\nfor script, tries in ${JSON.stringify(cases.map((c) => [c.script, c.tries]))}:\n    service = FlakyService(*script)\n    try:\n        ask_with_retry(service, "q", tries)\n        print("answered", service.calls)\n    except ServiceError as error:\n        print(f"gave up on {error.status}", service.calls)`;
    const got = await py(withMain("api-errors/demos/retry.py", main));
    const want = cases.flatMap((c) => { const r = simulate(c.script, c.tries); return [...r.log.map((l) => `  ${l}`), `${r.result} ${r.calls}`]; });
    want[0] = want[0].trim();
    got[0] = got[0].trim();
    expect(got).toEqual(want);
    expect(retryGoals(["529", "529"], 3)).toEqual(["through"]);
    expect(retryGoals(["401"], 3)).toEqual(["stop"]);
    expect(retryGoals(SCRIPTS["long outage"], 4)).toEqual(["give"]);
  });
});
