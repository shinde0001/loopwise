import { describe, expect, it } from "vitest";
import { cutSh, echoSh, ERRORS_SH, LINES_SH, messageSh, RELAY, roleOf, scriptGoalsSh, scriptSh, screenSh, wordGoalsSh, type LineSh } from "@/components/lesson/shbegin";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "bash", code, stdin: "" });

describe("Who does the work?", () => {
  it("shows what Bash shows, and names the right doer", async () => {
    for (const r of RELAY) {
      expect((await run(r.line)).stdout).toBe(`${r.screen}\n`);
      const kind = (await run(`type -t ${r.line.split(" ")[0]}`)).stdout.trim();
      expect({ builtin: "bash", file: "program", "": "nobody" }[kind]).toBe(r.doer);
    }
  }, 30_000);
});

describe("Cut the line into words", () => {
  it("cuts like Bash", async () => {
    for (const line of ['echo Room 4', '  seq   -w  8 10 ', 'echo "a   b"  c', "echo 'x \"y\"' z", 'echo ""', 'echo ab"c d"e', "echo a # b", "echo a#b", 'echo "# no"', "seq -s ' ' 1 3"]) {
      const real = await run(`printf '[%s]\\n' ${line}`);
      expect(real.stdout).toBe(cutSh(line).words.map((w) => `[${w}]\n`).join(""));
    }
  }, 30_000);
  it("shows what echo shows", async () => {
    for (const line of ["echo a    b", 'echo -n "x  y" z', "echo hi -n"]) expect((await run(line)).stdout.replace(/\n$/, "")).toBe(echoSh(cutSh(line).words));
  });
  it("refuses what it does not handle, and counts goals", () => {
    for (const line of ["echo $x", "echo (a)", 'echo "a', 'echo "$a"']) expect(cutSh(line).problem).toBeTruthy();
    expect(["echo", "-n", "-", "a"].map(roleOf)).toEqual(["command", "option", "argument", "argument"]);
    expect(wordGoalsSh('echo "a  b"')).toEqual(["kept"]);
    expect(wordGoalsSh("echo a     b")).toEqual(["squeeze"]);
    expect(wordGoalsSh("seq -w 8 10")).toEqual(["three"]);
    expect(wordGoalsSh('echo "a     b"')).toEqual(["kept"]);
  });
});

describe("Arrange the script", () => {
  it("shows the screen of the real script", async () => {
    const ids = Object.keys(LINES_SH) as LineSh["id"][];
    for (const mask of [0, 5, 15]) {
      const list = ids.map((id, i) => ({ id, off: !!(mask & (1 << i)) }));
      expect((await run(scriptSh(list))).stdout).toBe(screenSh(list).map((s) => `${s}\n`).join(""));
    }
  });
  it("reaches each goal", () => {
    const list = (order: LineSh["id"][], off = 0) => order.map((id, i) => ({ id, off: i < off }));
    expect(scriptGoalsSh(list(["hello", "who", "label", "folder"]))).toEqual(["report"]);
    expect(scriptGoalsSh(list(["folder", "hello", "who", "label"], 1))).toEqual(["quiet"]);
    expect(scriptGoalsSh(list(["folder", "hello", "who", "label"], 4))).toEqual(["silent"]);
  });
});

it("uses real error messages, and asks only about pieces that exist", async () => {
  for (const [i, e] of ERRORS_SH.entries()) {
    expect((await run(e.script)).stderr.split("\n")[0]).toBe(messageSh(i));
    for (const [, part] of e.asks) expect(e.parts[part]).toBeTruthy();
  }
}, 30_000);
