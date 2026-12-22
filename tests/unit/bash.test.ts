import { describe, expect, it } from "vitest";
import { narrate } from "@/components/Machine";
import { codeOnly } from "@/lib/content/grade";
import { explainRun } from "@/lib/diagnostics/explain";
import { runner } from "@/lib/runner";
import { judge } from "@/lib/runner/judge";

const run = (code: string, stdin = "") => runner.run({ language: "bash", code, stdin });

describe("the practice folder", () => {
  it("is fresh for every run, and the student may change it", async () => {
    const r = await run("pwd; rm -r *; mkdir new; echo hi > new/a.txt; cat new/a.txt; ls");
    expect(r).toMatchObject({ status: "ok", stdout: "/home/student\nhi\nnew\n", stderr: "" });
    expect((await run("ls; wc -l < loans.csv")).stdout).toBe("books\nloans.csv\nlogs\nmembers.txt\nold\nphotos\ntodo.txt\nwelcome.txt\n13\n");
  });
  it("shows results and errors in order, reads input, and allows redirection of errors", async () => {
    const r = await run("read -r name; echo \"Hi $name\"; cat none.txt; echo end; ls none 2> /dev/null; exit 3", "Bo\n");
    expect(r).toMatchObject({ status: "ok", exitCode: 3, stdout: "Hi Bo\ncat: none.txt: No such file or directory\nend\n", stderr: "cat: none.txt: No such file or directory" });
  });
  it("can run and change scripts of its own", async () => {
    expect((await run("echo 'echo \"I got $1\"' > s.sh; chmod +x s.sh; bash s.sh one; ./s.sh two")).stdout).toBe("I got one\nI got two\n");
  });
  it("judges a script by what the screen shows", async () => {
    const tests = [{ stdin: "", expect: "3\n", about: "x", hidden: false }];
    expect((await judge("bash", "echo $((1 + 2))", { tests, mustUse: [{ pattern: "\\$\\(\\(", say: "x" }] })).status).toBe("passed");
    expect((await judge("bash", "echo 3; oops", { tests, mustUse: [] })).status).toBe("failed");
  });
});

describe("the step view for Bash", () => {
  const steps = async (code: string, stdin = "") => { const t = await runner.trace({ language: "bash", code, stdin }); return { t, say: [...t.steps.map((_, i) => narrate(t.steps, i, t.stdout)), narrate(t.steps, t.steps.length, t.stdout)].slice(1).map((s) => s.replace(/ ?Next: line \d+\.$/, "")) }; };
  it("follows values, lists, tables and loops", async () => {
    const { t, say } = await steps('n=2\nn=$((n + 5))\nlist=(a "b c")\nlist+=(d)\ndeclare -A age=([Bo]=3)\nfor i in 1 2; do\n  echo "$i"\ndone\n');
    expect(say).toEqual(["n is now 2.", "n changed from 2 to 7.", "list now has its first values.", "list[2] is new: d.", "age now has its first values.", "i is now 1.", 'Printed "1\\n".', "i changed from 1 to 2.", 'Printed "2\\n".']);
    expect(t.end.kind).toBe("exit");
    expect(t.steps.at(-1)!.frames[0].vars[1].value.children!.map((c) => c.value.text)).toEqual(["a", "b c", "d"]);
  });
  it("keeps the local names of a function apart, with its arguments", async () => {
    const { t } = await steps('x=1\nhi() {\n  local x=$1\n  y=2\n  echo "$x"\n}\nhi Bo\necho "$x $y"\n');
    const inside = t.steps.find((s) => s.line === 5)!;
    expect(inside.frames.map((f) => [f.name, f.vars.map((v) => `${v.name}=${v.value.text}`)])).toEqual([["main program", ["x=1", "y=2"]], ["hi", ["$1=Bo", "x=Bo"]]]);
    expect(inside.frames[0].line).toBe(7);
    expect(t.steps.at(-1)!.frames).toHaveLength(1);
    expect(t.stdout).toBe("Bo\n1 2\n");
  });
  it("shows that a change inside a pipe is lost", async () => {
    const { say } = await steps("n=0\ncat members.txt | while read -r who; do n=$((n + 1)); done\necho $n\n");
    expect(say.join(" ")).toContain("n changed from 5 to 6.");
    expect(say.join(" ")).toContain("n changed from 6 to 0.");
  });
  it("works with input, strict mode, special characters and endless loops", async () => {
    const { t } = await steps("set -euo pipefail\nread -r a\nb=$'x\\ty \"q\" $5'\necho \"$a $b\"\n", "one two\n");
    expect(t.stdout).toBe('one two x\ty "q" $5\n');
    expect(t.steps.at(-1)!.frames[0].vars.map((v) => v.value.text)).toEqual(["one two", 'x\ty "q" $5']);
    expect((await steps("while true; do n=$((n + 1)); done")).t.end.kind).toBe("step_limit");
  });
});

it("explains typical mistakes, with the right line", async () => {
  const cases: [string, string, number | undefined][] = [
    ["echo a\nlss", "unknown-command", 2], ["name = Bo", "unknown-command", 1], ["x=5\nif [$x -gt 3 ]; then echo; fi", "test-spaces", 2], ["if [[5 -gt 3 ]]; then echo; fi", "test-spaces", 1],
    ['echo "hi', "unclosed-quote", 1], ["echo $(ls", "missing-paren", 1], ["if true; then\necho a", "missing-end", 3], ["if true\necho a\nfi", "missing-separator", 3], ["for i in 1 2\necho a\ndone", "missing-separator", 2], ["echo )", "syntax", 1],
    ["a='x y'\n[ $a = x ]", "unquoted", 2], ["[ $a = x ]", "empty-in-test", 1], ["[ abc -gt 3 ]", "not-a-number", 1], ["echo $((3 / 0))", "divide-by-zero", 1], ["echo $((08 + 1))", "leading-zero", 1], ["echo $((2.5 + 1))", "bad-arithmetic", 1],
    ["set -u\necho $nam", "unset-variable", 2], ["echo ${ls -l}", "bad-substitution", 1], ["echo hi > $f", "ambiguous-redirect", 1], ["readonly a=1\na=2", "readonly", 2], ["export 2a=1", "bad-name", 1],
    ["cat none", "no-file", undefined], ["cd none", "no-file", 1], ["cat books", "is-a-folder", undefined], ["rm books", "is-a-folder", undefined], ["cp books b", "is-a-folder", undefined], ["cd todo.txt", "not-a-folder", 1], ["mkdir books", "exists", undefined], ["rmdir books", "not-empty", undefined],
    ["cp todo.txt", "missing-argument", undefined], ["ls -Y", "bad-option", undefined], ["echo 'echo a' > s.sh\n./s.sh", "no-permission", 2],
  ];
  const got: unknown[] = [];
  for (let i = 0; i < cases.length; i += 10) got.push(...await Promise.all(cases.slice(i, i + 10).map(async ([code]) => { const e = explainRun(await run(code))[0]; return [code, e?.mistake, e?.line]; })));
  expect(got).toEqual(cases);
}, 60_000);

it("reads scripts without comments and fixed texts, but keeps what Bash fills in", () => {
  const plain = codeOnly("x=$# # for me\necho 'for $a'\necho \"while $b and $(ls)\"\nfor i in 1; do echo ${#x}; done", "bash");
  expect(plain).toContain("$b $(ls)");
  expect(plain).toContain("${#x}");
  expect(plain).not.toMatch(/while|me|\$a/);
});

it("awk, sed, arrays, traps and background jobs work", async () => {
  const r = await runner.run({ language: "bash", stdin: "", code: `awk -F';' 'NR > 1 { d[$1] += $4 } END { print d["Amara"] > 0 }' loans.csv
declare -A n; n[a]=1; echo "\${#n[@]}"
trap 'echo clean' EXIT
sleep 0.1 & wait "$!"; echo "$?"
` });
  expect(r).toMatchObject({ status: "ok", stdout: expect.stringMatching(/1\n0\nclean\n$/), stderr: "" });
});

it.each([
  [`echo "Total: $((a + 1)) and $(basename "$f" .txt)" # sum`, `echo "$((a + 1)) $(basename "$f" .txt)"  `],
  [`grep 'for x' "$file" | wc -l`, `grep '' "$file" | wc -l`],
  [`echo "\${#n[@]} \\$no" ; # while`, `echo "\${#n[@]}" ;  `],
  [`echo "it's $x"`, `echo "$x"`],
])("only code is left of %s", (code, left) => expect(codeOnly(code, "bash")).toBe(left));
