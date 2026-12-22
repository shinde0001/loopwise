import { expect, it } from "vitest";
import { ACTIONS, ADDRESSES, chosenSh, type Column, commSh, diffSh, EDITS, fateSh, FIRST, HARBOUR, HILL, NEWS, newListSh, OLD_LIST, OLDS, PAIRS, replaceSh, SECOND, sedLineSh } from "@/components/lesson/shitext";
import { runner } from "@/lib/runner";

const file = (name: string, lines: readonly string[]) => `printf '%s\\n' ${lines.map((l) => `'${l}'`).join(" ")} > ${name}`;
/** Runs many commands in one script and returns the lines each one printed. */
async function real(setup: string, commands: string[]) {
  const r = await runner.run({ language: "bash", code: [setup, ...commands.map((c) => `{ ${c}; } 2>&1\necho '%%'`)].join("\n"), stdin: "" });
  expect(r.status).toBe("ok");
  return r.stdout.split("%%\n").slice(0, -1).map((x) => x.split("\n").slice(0, -1));
}
const subsets = <T,>(all: readonly T[]) => Array.from({ length: 1 << all.length }, (_, m) => all.filter((_, i) => m & (1 << i)));

it("replaces like sed -E, and refuses with the same message", async () => {
  const cases = OLDS.flatMap((o) => NEWS.flatMap((p) => [true, false].map((g) => [o, p, g] as const)));
  const got = await real(file("h.txt", HARBOUR), cases.map(([o, p, g]) => `sed -E 's/${o}/${p}/${g ? "g" : ""}' h.txt`));
  expect(got).toEqual(cases.map(([o, p, g]) => { const r = replaceSh(HARBOUR, o, p, g); return r.error ? [r.error] : r.out; }));
});

it("chooses the same lines as sed", async () => {
  const cases = ADDRESSES.flatMap((a) => [true, false].flatMap((not) => ACTIONS.map((x) => [a, not, x] as const)));
  const got = await real(file("h.txt", HILL), cases.map(([a, not, x]) => `${sedLineSh(a, not, x)} h.txt`));
  expect(got).toEqual(cases.map(([a, not, x]) => fateSh(HILL, a, not, x).flatMap((n, i) => Array<string>(n).fill(HILL[i]))));
  expect(fateSh(HILL, "/;hill;/", false, "-n p").join("")).toBe("000110100");
  expect(chosenSh(HILL, "/^total/,/^name/").filter(Boolean)).toHaveLength(1);
});

it("shows the columns of comm, also for lists that are not sorted", async () => {
  for (const [, a, b] of PAIRS) {
    const cases = subsets<Column>([1, 2, 3]);
    const got = await real(`${file("a.txt", a)}\n${file("b.txt", b)}`, cases.map((c) => `comm ${c.length ? `-${c.join("")}` : ""} a.txt b.txt 2> errors.txt`));
    expect(got).toEqual(cases.map((c) => commSh(a, b, c)));
  }
  expect(commSh(FIRST, SECOND, [1, 2])).toEqual(["Amara", "Luis"]);
  expect(commSh(PAIRS[1][1], PAIRS[1][2], [1, 2])).toEqual([]);
});

it("shows what diff -u shows, for every mix of edits", async () => {
  const cases = subsets(EDITS.map(([e]) => e));
  const got = await real(file("old.txt", OLD_LIST), cases.map((e) => `${file("new.txt", newListSh(e))}; diff -u --label old --label new old.txt new.txt`));
  expect(got).toEqual(cases.map((e) => diffSh(OLD_LIST, newListSh(e))));
});
