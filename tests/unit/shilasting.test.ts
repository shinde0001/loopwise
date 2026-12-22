import { expect, it } from "vitest";
import { cronGoals, cronHits, FEE_DAYS, FEE_VERSIONS, failing, feeFunction, fieldHas, JOBS, landed, PACKS, rightTool, TOOLS, weekStarts } from "@/components/lesson/shilasting";
import { runner } from "@/lib/runner";

const run = async (code: string) => (await runner.run({ language: "bash", code, stdin: "" })).stdout;

it("the fee versions give the same numbers as real Bash", async () => {
  for (let v = 0; v < FEE_VERSIONS.length; v++) {
    const got = await run(`${feeFunction(v)}\nfor d in ${FEE_DAYS.join(" ")}; do late_fee "$d"; done`);
    expect(got).toBe(FEE_DAYS.map((d) => `${FEE_VERSIONS[v].fee(d)}\n`).join(""));
  }
  expect([1, 2, 3].map((v) => failing(v, [3, 15]).length > 0)).toEqual([true, true, true]);
  for (const d of FEE_DAYS) expect([1, 2, 3].every((v) => failing(v, [d]).length > 0)).toBe(false);
}, 30_000);

it("tar stores and unpacks the names the lab shows", async () => {
  for (let i = 0; i < PACKS.length; i++) {
    const got = await run(`tar -czf a.tar.gz ${PACKS[i].args}\ntar -tzf a.tar.gz | LC_ALL=C sort\necho @@\nmkdir restore\ntar -xzf a.tar.gz -C restore\nfind restore -type f | LC_ALL=C sort`);
    expect(got).toBe(`${PACKS[i].names.join("\n")}\n@@\n${landed(i).join("\n")}\n`);
  }
}, 30_000);

it("cron fields are read as crontab(5) describes", () => {
  expect([0, 15, 20, 45].map((m) => fieldHas("*/15", m, 0, 59))).toEqual([true, true, false, true]);
  expect(weekStarts(["30", "2", "*", "*", "*"])).toHaveLength(7);
  expect(weekStarts(["0", "8-17", "*", "*", "1-5"])).toHaveLength(50);
  expect(cronHits(["0", "0", "5", "*", "1"], { minute: 0, hour: 0, date: 5, month: 6, day: 5 })).toBe(true);
  expect(cronHits(["0", "0", "5", "*", "*"], { minute: 0, hour: 0, date: 1, month: 6, day: 1 })).toBe(false);
  expect(cronGoals(["0", "2", "5", "*", "1"])).toContain("either");
  expect(cronGoals(["0", "2", "*", "1", "*"])).toContain("never");
  expect(new Date(Date.UTC(2026, 5, 1)).getUTCDay()).toBe(1);
});

it("every job has exactly one of the tools", () => {
  JOBS.forEach((j, i) => expect(TOOLS.filter((t) => rightTool(i, t))).toEqual([j.tool]));
});
