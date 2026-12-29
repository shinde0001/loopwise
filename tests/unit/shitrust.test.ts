import { describe, expect, it } from "vitest";
import { LEVELS, MESSAGES, NEW_LIST, OLD_LIST, replaceRun, runStep, setLine, shownAt, STEP_CODE, STRICT_CASES, strictRun, trapRun, trapScript, WAYS, type Disk, type Step, type StrictCase, type Way } from "@/components/lesson/shitrust";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "bash", code, stdin: "" });
const lines = (text: string) => text.replace(/\n$/, "").split("\n").filter((l) => l !== "Terminated" && !/Killed/.test(l)).map((l) => l.replace(/^.*?line \d+: /, ""));

describe("Scripts you can trust: the labs do what Bash does", () => {
  it("set -e, -u and pipefail, in all eight settings", async () => {
    for (const c of Object.keys(STRICT_CASES) as StrictCase[]) for (let bits = 0; bits < 8; bits++) {
      const flags = { e: !!(bits & 1), u: !!(bits & 2), p: !!(bits & 4) };
      const real = await run(`${setLine(flags)}\n${STRICT_CASES[c].code}`);
      const mine = strictRun(c, flags);
      expect([c, bits, lines(real.stdout).filter((l, _i, a) => l || a.length > 1), real.exitCode]).toEqual([c, bits, mine.out, mine.status]);
    }
  }, 120_000);
  it("every way out, with and without signal traps", async () => {
    for (const way of Object.keys(WAYS) as Way[]) for (const signals of [false, true]) {
      const real = await run(`cat > job.sh <<'END'\n${trapScript(way, signals)}\nEND\nbash job.sh 2> /dev/null\necho "status $?"`);
      const mine = trapRun(way, signals);
      expect([way, signals, lines(real.stdout)]).toEqual([way, signals, [...mine.out, `status ${mine.status}`]]);
    }
  }, 60_000);
  it("replacing a file when the script dies half way", async () => {
    for (const method of ["direct", "rename"] as const) for (let n = 0; n <= 4; n++) {
      const body = NEW_LIST.map((name, i) => `${i === n ? "exit 1\n" : ""}echo ${name}`).join("\n") + (n === 3 ? "\nexit 1" : "");
      const job = method === "direct" ? `{\n${body}\n} > list.txt` : `{\n${body}\n} > list.new\nmv list.new list.txt`;
      const real = await run(`printf '%s\\n' ${OLD_LIST.join(" ")} > list.txt\ncat > job.sh <<'END'\n${job}\nEND\nbash job.sh\ncat list.txt`);
      expect(real.stdout.split("\n").filter(Boolean)).toEqual(replaceRun(method, n));
    }
  }, 60_000);
  it("running a line again", async () => {
    for (const step of Object.keys(STEP_CODE) as Step[]) {
      let disk: Disk = { folder: false, lines: 0 };
      const mine: string[] = [];
      for (let i = 0; i < 3; i++) {
        const r = runStep(step, disk);
        disk = r.disk;
        mine.push(`${r.status} ${disk.folder ? 1 : 0} ${disk.lines}`);
      }
      const real = await run(`touch list.txt\nfor i in 1 2 3; do\n${STEP_CODE[step]} 2> /dev/null\ns=$?\nf=0\n[[ -d backup ]] && f=1\necho "$s $f $(wc -l < list.txt)"\ndone`);
      expect(real.stdout.trim().split("\n")).toEqual(mine);
    }
  }, 30_000);
  it("log levels", async () => {
    for (const level of LEVELS) {
      const real = await run(`declare -A rank=([DEBUG]=0 [INFO]=1 [WARN]=2 [ERROR]=3)\nlog() { (( \${rank[$1]} >= \${rank[${level}]} )) || return 0; echo "$1: \${*:2}"; }\n${MESSAGES.map(([l, t]) => `log ${l} '${t}'`).join("\n")}`);
      expect(real.stdout.trim().split("\n")).toEqual(shownAt(level));
    }
  }, 30_000);
});
