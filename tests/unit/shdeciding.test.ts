import { describe, expect, it } from "vitest";
import { ARMS, chain, fileTest, FLAGS, type Join, type Path, PATHS, spaced, testLine, winner, WORDS } from "@/components/lesson/shdeciding";
import { runner } from "@/lib/runner";

const sh = async (code: string) => {
  const r = await runner.run({ language: "bash", code, stdin: "" });
  expect(r.status).toBe("ok");
  return r.stdout;
};
const bools = (n: number) => Array.from({ length: 2 ** n }, (_, m) => Array.from({ length: n }, (_, i) => !!(m & (1 << i))));

describe("the parts of Decisions behave like real Bash", () => {
  it("&& and || run the same commands", async () => {
    const joins: Join[][] = [["&&", "&&"], ["&&", "||"], ["||", "&&"], ["||", "||"]];
    const cases = joins.flatMap((j) => bools(3).map((w) => ({ j, w })));
    const cmd = (w: boolean[], i: number) => `{ printf ${"ABC"[i]}; ${w[i]}; }`;
    const out = await sh(cases.map(({ j, w }) => `${cmd(w, 0)} ${j[0]} ${cmd(w, 1)} ${j[1]} ${cmd(w, 2)}\necho " $?"`).join("\n"));
    expect(out.trim().split("\n")).toEqual(cases.map(({ j, w }) => {
      const r = chain(j, w);
      return `${[..."ABC"].filter((_, i) => r.ran[i]).join("")} ${r.ok ? 0 : 1}`;
    }));
  }, 30_000);

  it("missing spaces do what the part says", async () => {
    // Each case is a script of its own, because a syntax error stops the whole script.
    for (const answer of ["yes", "no"] as const) {
      const cases = bools(4);
      const out = await sh(cases.map((s, i) => `printf '%s\\n' 'answer=${answer}' 'if ${testLine(s)}; then echo Deleting; else echo Keeping; fi' > c.sh\nbash c.sh 2>&1\necho "@@"`).join("\n"));
      out.split("@@\n").slice(0, cases.length).forEach((real, i) => {
        const mine = spaced(cases[i], answer), line = testLine(cases[i]);
        if (mine.kind === "broken") {
          expect(real, line).toContain("syntax error");
          expect(real, line).not.toMatch(/^(Deleting|Keeping)$/m);
        } else if (mine.kind === "unknown") expect(real, line).toBe(`c.sh: line 2: ${mine.command}: command not found\n${mine.out}\n`);
        else expect(real, line).toBe(`${mine.out}\n`);
      });
    }
  }, 60_000);

  it("file tests give the same answers", async () => {
    const cases = FLAGS.flatMap((flag) => (Object.keys(PATHS) as Path[]).flatMap((path) => [false, true].map((not) => ({ flag, path, not }))));
    const out = await sh(`touch new.txt\n${cases.map((c) => `[[ ${c.not ? "! " : ""}${c.flag} ${c.path} ]] && echo yes || echo no`).join("\n")}`);
    expect(out.trim().split("\n")).toEqual(cases.map((c) => (fileTest(c.flag, c.path, c.not) ? "yes" : "no")));
  }, 30_000);

  it("case picks the same branch, in every order", async () => {
    const orders = [[...ARMS], [...ARMS].reverse(), ["l?", "list|ls", "help", "*.log", "*"]];
    const cases = orders.flatMap((arms) => WORDS.map((word) => ({ arms, word })));
    const out = await sh(cases.map(({ arms, word }) => `case "${word}" in\n${arms.map((a, i) => `${a}) echo ${i} ;;`).join("\n")}\nesac`).join("\n"));
    expect(out.trim().split("\n").map(Number)).toEqual(cases.map(({ arms, word }) => winner(arms, word)));
  }, 30_000);
});
