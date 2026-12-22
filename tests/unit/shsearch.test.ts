import { expect, it } from "vitest";
import { cutSh, DELIMS, findSh, FLAGS, grepSh, KINDS, LOANS, LOG, PATTERNS, PILE, pipeSh, sortSh, STAGES, STARTS, TREE, WORDS, type Flags, type Stage } from "@/components/lesson/shsearch";
import { runner } from "@/lib/runner";

/** Runs many commands in one script and returns the lines each one printed. */
async function real(commands: string[]) {
  const r = await runner.run({ language: "bash", code: commands.map((c) => `${c}\necho '@@'`).join("\n"), stdin: "" });
  return r.stdout.split("@@\n").slice(0, -1).map((x) => x.split("\n").slice(0, -1));
}

it("grep lab matches real grep", async () => {
  const cases = WORDS.flatMap((w) => Array.from({ length: 1 << FLAGS.length }, (_, m) => [w, Object.fromEntries(FLAGS.map(([k], i) => [k, !!(m & (1 << i))])) as Flags] as const));
  const got = await real(cases.map(([w, f]) => `grep ${FLAGS.filter(([k]) => f[k]).map(([k]) => `-${k}`).join(" ")} ${w} logs/access.log`));
  expect(got).toEqual(cases.map(([w, f]) => grepSh(LOG, w, f)));
});

it("cut lab matches real cut", async () => {
  const cases = DELIMS.flatMap(([q, d]) => Array.from({ length: 15 }, (_, m) => [q, d, [1, 2, 3, 4].filter((_, i) => (m + 1) & (1 << i))] as const));
  const got = await real(cases.map(([q, , f]) => `cut -d ${q} -f ${f.join(",")} loans.csv`));
  expect(got).toEqual(cases.map(([, d, f]) => LOANS.map((l) => cutSh(l, d, f))));
});

it("sort lab matches real sort and uniq", async () => {
  const sets = Array.from({ length: 16 }, (_, m) => ({ sort: !!(m & 1), n: !!(m & 2), r: !!(m & 4), uniq: !!(m & 8) })).filter((s) => s.sort || (!s.n && !s.r));
  const got = await real(sets.map((s) => `printf '%s\\n' ${PILE.map((p) => `'${p}'`).join(" ")} ${s.sort ? `| sort ${s.n ? "-n" : ""} ${s.r ? "-r" : ""}` : ""} ${s.uniq ? "| uniq -c" : ""}`));
  expect(got).toEqual(sets.map((s) => sortSh(PILE, s)));
});

it("pipe lab matches real pipes", async () => {
  const lists: Stage[][] = [[], ...STAGES.map((s) => [s]), ...STAGES.flatMap((a) => STAGES.map((b) => [a, b])), ...STAGES.map((_, i) => STAGES.slice(0, i + 1)), ["cut -d ';' -f 1", "uniq -c", "sort"]];
  const got = await real(lists.map((l) => ["cat loans.csv", ...l].join(" | ")));
  expect(got).toEqual(lists.map((l) => pipeSh(l)));
});

it("find lab matches real find in the practice folder", async () => {
  expect((await real(["find . | sort"]))[0]).toEqual(TREE.map(([p]) => p).sort());
  const cases = STARTS.flatMap((s) => PATTERNS.flatMap((p) => KINDS.map((k) => [s, p, k] as const)));
  const got = await real(cases.map(([s, p, k]) => `find ${s} ${k && `-type ${k}`} ${p && `-name '${p}'`} | sort`));
  expect(got).toEqual(cases.map(([s, p, k]) => findSh(s, p, k)));
});
