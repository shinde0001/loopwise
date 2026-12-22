import { describe, expect, it } from "vitest";
import { ARROWS, carry, COMMANDS, CUTS, cutCommand, FILES, LIST, LOANS, PILE, redirect, REMOVALS, slice, SOURCES, TARGETS, TOOLS, TREE_FILES, TREE_FOLDERS } from "@/components/lesson/shfiles";
import { runner } from "@/lib/runner";

/** Runs many small cases in one script, each in a fresh empty folder, and returns what each one printed. */
async function each(setup: string, cases: string[]) {
  const code = cases.map((c, i) => `mkdir /tmp/case${i} && cd /tmp/case${i}\n${setup}\n${c}\necho "@@"`).join("\n");
  const r = await runner.run({ language: "bash", code, stdin: "" });
  expect(r.status).toBe("ok");
  return r.stdout.split("@@\n").slice(0, cases.length);
}
/** A file as the script below prints it: the name, then its text between [ and ]. */
const show = (files: Record<string, string>) => Object.keys(files).sort().map((f) => `${f}[${files[f]}]\n`).join("");
const DUMP = `find . -type f | sort | while IFS= read -r f; do printf '%s[' "\${f#./}"; cat "$f"; printf ']\\n'; done`;

describe("the parts of Working with files behave like real Bash", () => {
  it("head and tail pick the same lines", async () => {
    const cases = CUTS.flatMap((cut) => Array.from({ length: 9 }, (_, n) => ({ cut, n })));
    const real = await each(`printf '%s\\n' ${LOANS.map((l) => `'${l}'`).join(" ")} > loans.txt`, cases.map((c) => cutCommand(c.cut, c.n)));
    cases.forEach((c, i) => expect(real[i], cutCommand(c.cut, c.n)).toBe(slice(c.cut, c.n).map((k) => `${LOANS[k]}\n`).join("")));
  }, 30_000);

  it("cp and mv leave the same tree and say the same", async () => {
    const setup = [`mkdir ${TREE_FOLDERS.join(" ")}`, ...Object.entries(TREE_FILES).map(([f, t]) => `printf '%s' '${t}' > ${f}`)].join("\n");
    const cases = TOOLS.flatMap((tool) => SOURCES.flatMap((from) => TARGETS.map((to) => ({ tool, from, to }))));
    const real = await each(setup, cases.map((c) => `${c.tool} ${c.from} ${c.to} 2>&1\n${DUMP}\necho --\nfind . -mindepth 1 -type d | sort`));
    cases.forEach((c, i) => {
      const mine = carry(c.tool, c.from, c.to);
      expect(real[i], `${c.tool} ${c.from} ${c.to}`).toBe(`${mine.message && `${mine.message}\n`}${show(mine.files)}--\n${mine.folders.map((f) => `./${f}\n`).sort().join("")}`);
    });
  }, 30_000);

  it("every rm line removes what the part says", async () => {
    const setup = ["mkdir old", ...PILE.map((f) => `: > "${f}"`)].join("\n");
    const real = await each(setup, REMOVALS.map((r) => `${r.line} 2>&1\nfind . -type f | sort`));
    REMOVALS.forEach((r, i) => {
      const left = PILE.filter((f) => !(r.gone as readonly string[]).includes(f)).map((f) => `./${f}`).sort();
      expect(real[i], r.line).toBe([...r.errors, ...left].map((l) => `${l}\n`).join(""));
    });
  }, 30_000);

  it("the arrows send the same words to the same places", async () => {
    const cases = COMMANDS.flatMap((command) => ARROWS.flatMap((arrow) => FILES.map((file) => ({ command, arrow, file }))));
    const line = (c: (typeof cases)[number]) => (c.arrow === "no arrow" ? c.command : `${c.command} ${c.arrow} ${c.file}`);
    const real = await each(`printf '%s' '${LIST}' > list.txt`, cases.map((c) => `{ ${line(c)}; } 2>&1\necho --\n${DUMP}`));
    cases.forEach((c, i) => {
      const mine = redirect(c.command, c.arrow, c.file);
      const files = Object.fromEntries(Object.entries(mine.files).filter((e): e is [string, string] => e[1] !== null));
      expect(real[i], line(c)).toBe(`${mine.screen}--\n${show(files)}`);
    });
  }, 30_000);
});
