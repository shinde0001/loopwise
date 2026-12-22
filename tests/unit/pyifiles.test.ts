import { expect, it } from "vitest";
import { CSV_LINES, csvFields, csvGoals, type Disk, OLD_REPORT, PLACES, pyText, READ_LINES, type ReadOp, readStep, REAL_FILES, resolve, ROUTES, saveCode, saveRun, SHELF, TRAVELLERS, type Way } from "@/components/lesson/pyifiles";
import { runner } from "@/lib/runner";

/** Runs one Python program and returns its lines. */
const lines = async (code: string) => {
  const r = await runner.run({ language: "python", stdin: "", code });
  expect(r.stderr).toBe("");
  return r.stdout.replace(/\n$/, "").split("\n");
};
const py = JSON.stringify;

it("The bookmark: every path of three orders reads like a real file", async () => {
  const ops: ReadOp[] = ["line", "rest", "loop", "open"];
  const paths = ops.flatMap((a) => ops.flatMap((b) => ops.map((c) => [a, b, c])));
  const mine = paths.flatMap((p) => {
    let pos = 0;
    return [...p.flatMap((op) => { const r = readStep(pos, op); pos = r.pos; return r.shows; }), "--"];
  });
  const start = `with open("stations.txt", "w", encoding="utf-8") as f:\n    f.write(${py(SHELF)})\n`;
  expect(await lines(start + paths.map((p) => [READ_LINES.open, ...p.map((op) => READ_LINES[op]), "f.close()", 'print("--")'].join("\n")).join("\n"))).toEqual(mine);
});

it("Saving lab: every pair of runs leaves the real files behind", async () => {
  const runs = (["w", "a", "safe"] as Way[]).flatMap((way) => [false, true].map((breaks) => ({ way, breaks })));
  const pairs = runs.flatMap((a) => runs.map((b) => [a, b]));
  const show = (d: Disk) => Object.keys(d).sort().map((n) => `${n}=${d[n].join("|")}`).join(";");
  const mine = pairs.map((p) => show(p.reduce((d, r) => saveRun(d, r.way, r.breaks), OLD_REPORT)));
  const code = `import os\nfor pair in ${py(pairs.map((p) => p.map((r) => saveCode(r.way, r.breaks))))}:
    for name in os.listdir():
        os.remove(name)
    with open("report.txt", "w") as f:
        f.write(${py(OLD_REPORT["report.txt"].join("\n") + "\n")})
    for code in pair:
        try:
            exec(code)
        except ValueError:
            pass
    print(";".join(n + "=" + "|".join(open(n).read().split("\\n")[:-1]) for n in sorted(os.listdir())))\n`;
  expect(await lines(code)).toEqual(mine);
});

it("Two ways to cut: the fields are those of the csv module", async () => {
  // All short lines of a few signs, and the lines that the lab talks about.
  const signs = ["a", ",", '"', " "];
  let all = [""], last = [""];
  for (let i = 0; i < 5; i++) { last = last.flatMap((x) => signs.map((c) => x + c)); all = [...all, ...last]; }
  all = [...all, ...CSV_LINES, "it's,\\n"];
  const real = await lines(`import csv, json\nfor line in ${py(all)}:\n    print(json.dumps(next(csv.reader([line])), separators=(",", ":")))\n`);
  expect(all.map((x) => py(csvFields(x)))).toEqual(real);
  expect(CSV_LINES.map((x) => csvGoals(x).filter(Boolean))).toEqual([["same"], ["comma"], ["quote"], ["empty"], ["space"]]);
  const texts = ["", "a'b", 'a"b', `a'b"c`, "a\\b\n"];
  expect(texts.map(pyText)).toEqual(await lines(texts.map((t) => `print(repr(${py(t)}))`).join("\n")));
});

it("There and back: every value travels as the lab says", async () => {
  for (const t of TRAVELLERS) {
    const real = await lines(`import json\nvalue = ${t.value}\ntry:\n    text = json.dumps(value)\n    back = json.loads(text)\n    print(text)\n    print(back)\n    print("same" if back == value else "changed")\nexcept TypeError as e:\n    print("TypeError: " + str(e))\n    print("error")\n`);
    expect(real).toEqual(t.fate === "error" ? [t.json, "error"] : [t.json, t.back.replace(/^'(.*)'$/, "$1"), t.fate]);
  }
  expect(new Set(TRAVELLERS.map((t) => t.fate)).size).toBe(3);
});

it("Which file is it: paths lead where Python goes", async () => {
  const all = PLACES.flatMap((from) => ROUTES.map((route) => [from, route] as const));
  expect(await lines(`import os.path\nfor a, b in ${py(all)}:\n    print(os.path.normpath(os.path.join(a, b)))\n`)).toEqual(all.map(([a, b]) => resolve(a, b)));
  const hits = all.filter(([a, b]) => REAL_FILES[resolve(a, b)] === "the trips of this week");
  expect(hits.filter(([, b]) => b.startsWith("/"))).toHaveLength(3);
  expect(hits.filter(([, b]) => !b.startsWith("/"))).toHaveLength(3);
  expect(all.some(([a, b]) => REAL_FILES[resolve(a, b)] === "an old copy from spring")).toBe(true);
});
