import { describe, expect, it } from "vitest";
import { argsOf, BODIES, bodyCode, CALL_SHOW, CALL_WORDS, CALLERS, callOutput, callResult, digits, letters, NAMES, owner, STOPS, stopScript, xray, xrayScript } from "@/components/lesson/shscripts";
import { runner } from "@/lib/runner";

const bash = async (code: string) => {
  const r = await runner.run({ language: "bash", code, stdin: "" });
  expect(r.status).toBe("ok");
  return r.stdout;
};
/** Runs each case in a Bash of its own, and returns what each one printed. */
async function each(cases: string[]) {
  const code = cases.map((c, i) => `cat > /tmp/case${i}.sh <<'END_OF_CASE'\n${c}\nEND_OF_CASE\nbash /tmp/case${i}.sh 2>&1\necho "@@"`).join("\n");
  return (await bash(code)).split("@@\n").slice(0, cases.length);
}

describe("the parts of Scripts that others can use behave like real Bash", () => {
  it("a function gets the same arguments", async () => {
    const cases: string[][] = [[], ...CALL_WORDS.map((w) => [w]), ...CALL_WORDS.flatMap((a) => CALL_WORDS.map((b) => [a, b]))];
    const real = await each(cases.map((w) => `show() { ${CALL_SHOW}; }\nshow ${w.join(" ")}`));
    cases.forEach((w, i) => expect(real[i], w.join(" ")).toBe(`${callOutput(w)}\n`));
    expect(argsOf(["Ines K"])).toEqual(["Ines", "K"]);
  }, 30_000);

  it("printing and returning do what the part says", async () => {
    const cases = BODIES.flatMap((body) => CALLERS.map((caller) => ({ body, caller })));
    const real = await each(cases.map((c) => `ask() {\n${bodyCode(c.body).join("\n")}\n}\n${c.caller}\ns=$?\necho "--$x--$s"`));
    cases.forEach((c, i) => {
      const r = callResult(c.body, c.caller);
      expect(real[i], `${c.body} / ${c.caller}`).toBe(`${r.screen ? `${r.screen}\n` : ""}--${r.x}--${r.status}\n`);
    });
  }, 30_000);

  it("chmod gives the same letters and allows the same things", async () => {
    const out = await bash(`printf '%s\\n' 'echo ran' > x.sh\nfor m in {0..7}{0..7}{0..7}; do chmod "$m" x.sh; echo "$m $(ls -l x.sh | cut -c2-10)"; done`);
    const lines = out.trim().split("\n");
    expect(lines).toHaveLength(512);
    lines.forEach((l, m) => expect(l).toBe(`${digits(m)} ${letters(m)}`));
    const modes = [0, 1, 2, 3, 4, 5, 6, 7].map((d) => d * 64);
    const real = await each(modes.map((m) => `rm -f y.sh\nprintf '%s\\n' 'echo ran' > y.sh\nchmod ${digits(m)} y.sh\ncat y.sh >/dev/null 2>&1 && echo read\n./y.sh >/dev/null 2>&1 && echo direct\nbash y.sh >/dev/null 2>&1 && echo bash`));
    modes.forEach((m, i) => {
      const o = owner(m);
      expect(real[i], digits(m)).toBe([o.read && "read", o.direct && "direct", o.withBash && "bash"].filter(Boolean).map((x) => `${x}\n`).join(""));
    });
  }, 30_000);

  it("set -e stops exactly where the part says", async () => {
    const real = await each(STOPS.map((s) => stopScript(s.line)));
    STOPS.forEach((s, i) => expect(real[i].includes("after"), s.line).toBe(!s.stops));
  }, 30_000);

  it("the trace and the output are the real ones", async () => {
    const cases = NAMES.flatMap((name) => [true, false].map((quoted) => ({ name, quoted })));
    const real = await each(cases.map((c) => `cd "$HOME/old"\n${xrayScript(c.name, c.quoted)}`));
    cases.forEach((c, i) => {
      const r = xray(c.name, c.quoted);
      expect(real[i], xrayScript(c.name, c.quoted)).toBe([r.trace, ...r.output].map((l) => `${l}\n`).join(""));
    });
  }, 30_000);
});
