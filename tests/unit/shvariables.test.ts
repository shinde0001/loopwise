import { describe, expect, it } from "vitest";
import { ASSIGNS, calc, capture, FORMS, INNERS, LEFTS, OPS, received, RIGHTS, VALUES, words } from "@/components/lesson/shvariables";
import { runner } from "@/lib/runner";

const run = async (code: string) => {
  const r = await runner.run({ language: "bash", code, stdin: "" });
  expect(r.status).toBe("ok");
  return r.stdout;
};
/** Each case runs in its own ( ), so that nothing is left over for the next one. */
const each = async (cases: string[]) => (await run(cases.map((c) => `(\n${c}\n)\necho "@@"`).join("\n"))).split("@@\n").slice(0, cases.length);

describe("the parts of Variables and input behave like real Bash", () => {
  it("reads every name=value line the same way", async () => {
    const real = await each(ASSIGNS.map((a) => `${a.line}\necho "[$name]"`));
    ASSIGNS.forEach((a, i) => {
      const error = a.error ? `main.sh: line \\d+: ${a.error}\n` : "";
      expect(real[i], a.line).toMatch(new RegExp(`^${error}\\[${a.value}\\]\n$`));
    });
  }, 30_000);

  it("hands over the same words", async () => {
    const cases = VALUES.flatMap((v) => FORMS.map((form) => ({ value: v.text, form })));
    const real = await each(cases.map((c) => `title="${c.value}"\nset -- ${c.form}\necho $#\nfor w in "$@"; do echo "<$w>"; done`));
    cases.forEach((c, i) => {
      const w = received(c.value, c.form);
      expect(real[i], `${c.value} ${c.form}`).toBe([String(w.length), ...w.map((x) => `<${x}>`)].map((l) => `${l}\n`).join(""));
    });
  }, 30_000);

  it("catches and prints the same output", async () => {
    const cases = INNERS.flatMap((x) => [true, false].map((quoted) => ({ ...x, quoted })));
    const real = await each(cases.map((c) => `echo ${c.quoted ? `"$(${c.command})"` : `$(${c.command})`}`));
    cases.forEach((c, i) => expect(real[i], c.command).toBe(capture(c.output, c.quoted).screen));
    const raw = await each(INNERS.map((x) => x.command));
    INNERS.forEach((x, i) => expect(raw[i]).toBe(x.output));
  }, 30_000);

  it("calculates the same numbers", async () => {
    const cases = LEFTS.flatMap((a) => OPS.flatMap((op) => RIGHTS.map((b) => ({ a, op, b }))));
    const real = await each(cases.map((c) => `echo $(( ${c.a} ${c.op} ${c.b} ))`));
    cases.forEach((c, i) => {
      const r = calc(c.a, c.op, c.b);
      if (r === null) expect(real[i]).toContain("division by 0");
      else expect(real[i], `${c.a} ${c.op} ${c.b}`).toBe(`${r}\n`);
    });
  }, 30_000);

  it("cuts arguments the same way", async () => {
    const texts = ["", "Amara Water", '"Blue Hour" 3', "  a   b  c ", "''", 'a"b c"d e', `"it's" 'say "x"'`, '"" x'];
    const real = await each(texts.map((t) => `set -- ${t}\necho $#\nfor w in "$@"; do echo "<$w>"; done`));
    texts.forEach((t, i) => {
      const w = words(t)!;
      expect(real[i], t).toBe([String(w.length), ...w.map((x) => `<${x}>`)].map((l) => `${l}\n`).join(""));
    });
    expect(words('"open')).toBeNull();
    expect(words("$x")).toBeNull();
  }, 30_000);
});
