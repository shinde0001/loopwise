import { describe, expect, it } from "vitest";
import { atGate, change, LOOPS, NAMES, readCommand, readInto, rounds, SAMPLES, SEPARATORS, USES, WORD_LISTS } from "@/components/lesson/shrepeating";
import { runner } from "@/lib/runner";

/** Runs many small cases in one script, each in its own sub-shell, and returns what each one printed. */
async function each(cases: string[]) {
  const code = cases.map((c) => `(\n${c}\n)\necho "@@"`).join("\n");
  const r = await runner.run({ language: "bash", code, stdin: "" });
  expect(r.status).toBe("ok");
  return r.stdout.split("@@\n").slice(0, cases.length);
}
const quote = (s: string) => `'${s.replaceAll("'", "'\\''")}'`;

describe("the parts of Repetition behave like real Bash", () => {
  it("for gets the same words, with and without quotes", async () => {
    const cases = Object.keys(WORD_LISTS).flatMap((list) => USES.map((use) => ({ list, use })));
    const real = await each(cases.map((c) => `for f in ${c.list}; do printf '<%s>' "$f"; printf '[%s]' ${c.use}; echo; done`));
    cases.forEach((c, i) => expect(real[i], `${c.list} ${c.use}`).toBe(rounds(c.list, c.use).map((r) => `<${r.value}>${r.words.map((w) => `[${w}]`).join("")}\n`).join("")));
  }, 30_000);

  it("the while loops run the same rounds", async () => {
    const real = await each(LOOPS.map((l) => `n=${l.start}; k=0\nwhile [[ $n ${l.op} ${l.limit} ]]; do\necho "$n"\n${change(l)}\nk=$((k + 1)); if [[ $k -ge 8 ]]; then echo endless; break; fi\ndone`));
    LOOPS.forEach((l, i) => {
      let n: number = l.start, out = "";
      for (let k = 0; ; k++) {
        if (k >= 8) { out += "endless\n"; expect(atGate(l, n, "never").right).toBe(true); break; }
        const body = atGate(l, n, "body"), leave = atGate(l, n, "leave");
        expect(body.right).not.toBe(leave.right);
        if (leave.right) break;
        out += `${n}\n`; n = body.n;
      }
      expect(real[i]).toBe(out);
    });
  }, 30_000);

  it("read gives each name the same piece", async () => {
    const cases = SAMPLES.flatMap((line) => SEPARATORS.flatMap((sep) => NAMES.flatMap((names) => [true, false].map((raw) => ({ line, sep, names, raw })))));
    const real = await each(cases.map((c) => `printf '%s\\n' ${quote(c.line)} > /tmp/line.txt\n${readCommand(c.sep, c.names, c.raw)} < /tmp/line.txt\nprintf '[%s]' ${c.names.split(" ").map((n) => `"$${n}"`).join(" ")}; echo`));
    cases.forEach((c, i) => expect(real[i], `${readCommand(c.sep, c.names, c.raw)} on ${c.line}`).toBe(`${readInto(c.line, c.sep, c.names, c.raw).map((p) => `[${p.value}]`).join("")}\n`));
  }, 60_000);
});
