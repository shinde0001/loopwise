import { expect, it } from "vitest";
import { ACTS, ADDS, AVGS, awkPickSh, awkProgram, CONDS, endSh, formatText, groupProgram, groupSh, KEYS, LOANS, NAMES, NUMS, ROWS, RULES, runningProgram, runningSh, SETS, widthSh, type SetName } from "@/components/lesson/shiawk";
import { runner } from "@/lib/runner";

/** Runs the commands, each followed by a line "@@", and returns the lines of every answer. */
async function real(commands: string[]) {
  const before = `cat > t.csv <<'END'\n${LOANS.join("\n")}\nEND`;
  const r = await runner.run({ language: "bash", code: [before, ...commands.map((c) => `${c}\necho '@@'`)].join("\n"), stdin: "" });
  return r.stdout.split("@@\n").slice(0, -1).map((x) => x.split("\n").slice(0, -1));
}

it("pick lab matches real awk", async () => {
  const cases = CONDS.flatMap((c) => ACTS.map((a) => [c, a] as const));
  expect(await real(cases.map(([c, a]) => `awk -F ';' '${awkProgram(c, a)}' t.csv`))).toEqual(cases.map(([c, a]) => awkPickSh(c, a)));
});

it("running lab matches real awk", async () => {
  const cases = (Object.keys(SETS) as SetName[]).flatMap((s) => RULES.map((r) => [s, r] as const));
  const got = await real(cases.map(([s, r]) => `printf -- '${SETS[s].map((x) => `${x}\\n`).join("")}' | awk '${runningProgram(r)}'`));
  expect(got).toEqual(cases.map(([s, r]) => endSh(runningSh(s, r, SETS[s].length))));
});

it("group lab matches real awk", async () => {
  const cases = KEYS.flatMap((k) => ADDS.map((a) => [k, a] as const));
  const got = await real(cases.map(([k, a]) => `awk -F ';' '${groupProgram(k, a)}' t.csv | sort`));
  expect(got).toEqual(cases.map(([k, a]) => groupSh(k, a, 99).map(([x, v]) => `${x};${v}`).sort()));
});

it("width lab matches real printf of awk", async () => {
  const cases = NAMES.flatMap((name) => NUMS.flatMap((num) => AVGS.map((avg) => ({ name, num, avg }))));
  const data = ROWS.map((r) => r.join(" ")).join("\\n");
  const got = await real(cases.map((f) => `printf '${data}\\n' | awk '{ printf "${formatText(f)}", $1, $2, $3 }'`));
  expect(got).toEqual(cases.map(widthSh));
});
