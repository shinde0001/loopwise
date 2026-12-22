import { execFileSync } from "node:child_process";
import { expect, it } from "vitest";
import { bothReady, command, type Command, compareVersions, cutWords, DATE_PATTERNS, DATE_TEXTS, ENDINGS, IMPORTS, INVOICE_PY, middles, NEW_COMPUTER, pickVersion, PRICES_PY, readDate, REPORT_PY, REQUESTS, startFile, tryImport, USES, VERSIONS, WALK, WALK_FILES } from "@/components/lesson/pyimodules";
import { runner } from "@/lib/runner";

const lines = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.replace(/\n$/, "").split("\n");
};
const py = JSON.stringify;

it("Which name is new: every import with every call", async () => {
  const pairs = IMPORTS.flatMap((_, i) => USES.map((_, u) => [i, u] as const));
  const code = `# file: main.py\nfor a, b in ${py(pairs.map(([i, u]) => [IMPORTS[i].line, `print(${USES[u]})`]))}:\n    names = {}\n    try:\n        exec(a, names)\n        exec(b, names)\n    except NameError as e:\n        print("NameError:", e)\n# file: prices.py\n${PRICES_PY}`;
  expect(await lines(code)).toEqual(pairs.map(([i, u]) => tryImport(i, u)));
});

it("You are Python: the order of the lines is the real one", async () => {
  const files = Object.entries(WALK_FILES).map(([f, l]) => `# file: ${f === "main.py" ? "app.py" : f}\n${l.join("\n")}\n`).join("");
  const code = `# file: main.py\nimport os\nimport sys\n\nsteps = []\n\n\ndef watch(frame, event, arg):\n    name = os.path.basename(frame.f_code.co_filename)\n    if name not in ("app.py", "prices.py", "invoice.py"):\n        return None\n    if event == "line":\n        steps.append((name, frame.f_lineno))\n    return watch\n\n\nsys.settrace(watch)\nimport app\nsys.settrace(None)\nfor name, n in steps:\n    print(name, n)\n${files}`;
  expect(await lines(code)).toEqual(["prices is loading", "500", ...WALK.map(([f, n]) => `${f === "main.py" ? "app.py" : f} ${n}`)]);
});

it("Who is calling: every ending, started and imported", async () => {
  for (const [i, e] of ENDINGS.entries()) {
    const started = await runner.run({ language: "python", stdin: "", code: `# file: main.py\n${REPORT_PY}${e.text}\n` });
    expect(started.stdout.split("\n").filter(Boolean)).toEqual(startFile(i, "noor").lines);
    expect(await lines(`# file: main.py\n${INVOICE_PY}# file: week_report.py\n${REPORT_PY}${e.text}\n`)).toEqual(startFile(i, "priyanka").lines);
  }
});

it("Words behind the name: cut like a terminal", async () => {
  const all = ["", "Harbour", "Harbour 30", "Museum North", '"Museum North" 30', "'a \"b\"' c", "  a   b ", 'a"b c"d', '""', 'x "" y', "it's", '"open'];
  expect(await lines(`import json, shlex\nfor t in ${py(all)}:\n    try:\n        print(json.dumps(shlex.split(t), separators=(",", ":")))\n    except ValueError:\n        print("null")\n`)).toEqual(all.map((t) => py(cutWords(t))));
});

it("Four ways to write a day: every text with every pattern", async () => {
  const pairs = [...DATE_TEXTS.map((t) => t.text), "31.02.2026", "29.02.2028", "1.2.2026", "05.06.70"].flatMap((t) => DATE_PATTERNS.map((p) => [t, p] as const));
  expect(await lines(`from datetime import datetime\nfor t, p in ${py(pairs)}:\n    try:\n        print(datetime.strptime(t, p).date())\n    except ValueError:\n        print("None")\n`)).toEqual(pairs.map(([t, p]) => readDate(t, p) ?? "None"));
  for (const t of DATE_TEXTS) expect(DATE_PATTERNS.some((p) => readDate(t.text, p) === t.means)).toBe(true);
  expect(DATE_PATTERNS.some((p) => readDate("02.03.26", p)?.startsWith("2002"))).toBe(true);
});

it("One long trip: average and median, and every goal can be reached", async () => {
  const some = [1, 10, 15, 16, 17, 18, 19, 25, 26, 100, 600];
  expect(await lines(`from statistics import mean, median\nfor n in ${py(some)}:\n    a = [12, 15, 18, 20, n]\n    print(f"{mean(a):.4f} {median(a)}")\n`)).toEqual(some.map((n) => `${middles(n).mean.toFixed(4)} ${middles(n).median}`));
  expect(middles(25).mean).toBe(middles(25).median);
  expect(middles(16).median).toBe(16);
  expect(middles(36).mean).toBeGreaterThan(20);
});

it("Two projects: the ways through the terminal", () => {
  const go = (...ops: Command[]) => { let c = NEW_COMPUTER, r = command(c, ops[0]); for (const op of ops) { r = command(c, op); c = r.next; } return { ...r, c }; };
  expect(go("run").did).toBe("missing");
  expect(go("install", "run").did).toBe("works");
  expect(go("install", "cd", "install", "run").did).toBe("works");
  expect(go("install", "cd", "install", "cd", "run").did).toBe("clash");
  expect(go("activate", "install").c.packages).toEqual({ all: "0.17.0", map: null, history: null });
  const both = go("venv", "activate", "install", "run", "cd", "venv", "activate", "install", "run");
  expect(both.did).toBe("works");
  expect(bothReady(both.c)).toBe(true);
  expect(go("venv", "activate", "install", "cd", "run").did).toBe("foreign");
  expect(go("venv", "activate", "cd", "run").did).toBe("foreign");
});

const PACKAGING = "import sys, json\nfrom pip._vendor.packaging.specifiers import SpecifierSet\nfrom pip._vendor.packaging.version import Version\n";
let hasPip = true;
try { execFileSync("python3", ["-c", PACKAGING], { stdio: "ignore" }); } catch { hasPip = false; }
it.skipIf(!hasPip)("You are pip: the same choice as pip's own rules", () => {
  const code = `${PACKAGING}vs, rs = json.loads(sys.argv[1])\nprint(json.dumps([max((v for v in vs if v in SpecifierSet(r[6:])), key=Version, default=None) for r in rs]))`;
  expect(JSON.parse(execFileSync("python3", ["-c", code, py([VERSIONS, REQUESTS])], { encoding: "utf8" }))).toEqual(REQUESTS.map(pickVersion));
  expect([...VERSIONS].sort(compareVersions)).toEqual(VERSIONS);
  expect(compareVersions("0.12", "0.12.0")).toBe(0);
});
