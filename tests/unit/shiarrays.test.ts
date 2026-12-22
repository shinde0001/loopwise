import { expect, it } from "vitest";
import { CALLERS, codeSh, expandSh, FLAGS, FORMS, LOANS, rightSh, STYLES, tallySh, WANTED, wordsSh, type StyleSh } from "@/components/lesson/shiarrays";
import { runner } from "@/lib/runner";

/** Runs a script whose answers end with a line "@@" each, and returns the lines of every answer. */
async function real(before: string, commands: string[]) {
  const r = await runner.run({ language: "bash", code: [before, ...commands.map((c) => `${c}\necho '@@'`)].join("\n"), stdin: "" });
  return r.stdout.split("@@\n").slice(0, -1).map((x) => x.split("\n").slice(0, -1));
}
const subsets = <T,>(all: readonly T[]) => all.reduce<T[][]>((s, x) => [...s, ...s.map((y) => [...y, x])], [[]]);
const show = "show() { for w in \"$@\"; do echo \"[$w]\"; done; }";

it("word lab matches real expansions", async () => {
  const cases = subsets(CALLERS).flatMap((items) => FORMS.map((f) => [items, f] as const));
  const got = await real(show, cases.map(([items, f]) => `a=(${items.map((x) => `'${x}'`).join(" ")}); show ${f}`));
  expect(got).toEqual(cases.map(([items, f]) => expandSh(items, f).map((w) => `[${w}]`)));
});

it("count lab matches real arrays", async () => {
  const cases = [...LOANS.keys(), LOANS.length].flatMap((n) => [true, false].map((d) => [n, d] as const));
  const got = await real("", cases.map(([n, d]) => `unset count; ${d ? "declare -A count" : "count=()"}\nfor name in ${LOANS.slice(0, n).join(" ")}; do count[$name]=$(( \${count[$name]:-0} + 1 )); done\nfor k in "\${!count[@]}"; do echo "$k \${count[$k]}"; done | sort`));
  expect(got).toEqual(cases.map(([n, d]) => tallySh(n, d).map(([k, c]) => `${k} ${c}`).sort()));
});

it("command lab matches the words that real Bash builds", async () => {
  const cases = subsets(FLAGS).flatMap((f) => WANTED.flatMap((w) => (Object.keys(STYLES) as StyleSh[]).map((s) => [f, w, s] as const)));
  // The last line of the shown code starts the command; here the words are printed instead.
  const got = await real(show, cases.map(([f, w, s]) => codeSh(f, w, s).replace(/("\$\{cmd\[@\]\}"|\$cmd)$/, "show $1")));
  expect(got).toEqual(cases.map(([f, w, s]) => wordsSh(f, w, s).map((x) => `[${x}]`)));
  expect(rightSh(wordsSh(["-i"], "Water", "text"), "Water")).toBe(true);
  expect(rightSh(wordsSh([], "Water", "quoted"), "Water")).toBe(false);
  expect(rightSh(wordsSh([], "Blue Hour", "text"), "Blue Hour")).toBe(false);
});
