import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { addStop, addWrap, BAR, blockMeasures, convolve, CURVE, darkCount, FILTERS, filterGrid, FRAME, groupsOf, meanOf, PLATE, TRAY, TRUST, type Kind } from "@/components/lesson/pydsee";
import { runner } from "@/lib/runner";

const python = async (code: string) => {
  const r = await runner.run({ language: "python", code, stdin: "" });
  expect(r.status, r.stderr).toBe("ok");
  return JSON.parse(r.stdout.trim().split("\n").at(-1)!);
};
const head = "import json\nimport numpy as np\nimport cv2\n";
const array = (g: number[][]) => `np.array(${JSON.stringify(g)}, dtype=np.uint8)`;

describe("the pixel and filter labs", () => {
  it("measures and adds like NumPy and OpenCV", async () => {
    const out = await python(`${head}f = ${array(FRAME)}
a = np.array([[200, 250, 90]], dtype=np.uint8)
b = np.array([[100, 100, 100]], dtype=np.uint8)
print(json.dumps([float(f.mean()), int((f < 100).sum()), (a + b)[0].tolist(), cv2.add(a, b)[0].tolist()]))`);
    expect(out).toEqual([meanOf(FRAME), darkCount(FRAME, 100), [200, 250, 90].map((v) => addWrap(v, 100)), [200, 250, 90].map((v) => addStop(v, 100))]);
  });
  it("filters like OpenCV, border included", async () => {
    const out = await python(`${head}p = ${array(PLATE)}
s = np.array([[0, -1, 0], [-1, 5, -1], [0, -1, 0]])
print(json.dumps([cv2.blur(p, (3, 3)).tolist(), cv2.medianBlur(p, 3).tolist(), cv2.filter2D(p, -1, s).tolist(), cv2.Sobel(p, cv2.CV_16S, 1, 0).tolist()]))`);
    expect(out).toEqual((["blur", "median", "sharpen", "across"] as Kind[]).map((k) => filterGrid(PLATE, k).map((row) => row.map((v) => v + 0))));
  });
});

describe("the shape and outline labs", () => {
  it("finds the same groups as connected components", async () => {
    const limits = [0, 50, 90, 150, 170, 200, 240];
    const out = await python(`${head}t = ${array(TRAY)}
out = []
for limit in ${JSON.stringify(limits)}:
    _, b = cv2.threshold(t, limit, 255, cv2.THRESH_BINARY)
    n, _, s, _ = cv2.connectedComponentsWithStats(b)
    out.append(sorted([int(s[i, 4]), int(s[i, 0]), int(s[i, 1]), int(s[i, 2]), int(s[i, 3])] for i in range(1, n)))
print(json.dumps(out))`);
    const mine = limits.map((l) => groupsOf(TRAY, l).map((g) => [g.area, g.x, g.y, g.w, g.h]).sort((a, b) => a.join().localeCompare(b.join())));
    expect(out.map((list: number[][]) => [...list].sort((a, b) => a.join().localeCompare(b.join())))).toEqual(mine);
  });
  it("measures blocks like findContours", async () => {
    const sizes: [number, number][] = [[1, 1], [1, 5], [4, 3], [6, 6], [14, 2], [14, 9]];
    const out = await python(`${head}out = []
for w, h in ${JSON.stringify(sizes)}:
    p = np.zeros((12, 18), dtype=np.uint8)
    p[1:1 + h, 1:1 + w] = 255
    c = cv2.findContours(p, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)[0][0]
    out.append([int((p > 0).sum()), cv2.contourArea(c), round(cv2.arcLength(c, True), 3)])
print(json.dumps(out))`);
    expect(out).toEqual(sizes.map(([w, h]) => { const m = blockMeasures(w, h); return [m.pixels, m.area, m.length]; }));
  });
});

describe("the convolution and digit labs", () => {
  it("slides filters like conv2d", async () => {
    const names = Object.keys(FILTERS) as (keyof typeof FILTERS)[];
    const out = await python(`import json
import torch
import torch.nn.functional as F
bar = torch.tensor(${JSON.stringify(BAR)}, dtype=torch.float32).reshape(1, 1, 6, 6)
print(json.dumps([F.conv2d(bar, torch.tensor(k, dtype=torch.float32).reshape(1, 1, 3, 3))[0, 0].int().tolist() for k in ${JSON.stringify(names.map((n) => FILTERS[n]))}]))`);
    expect(out).toEqual(names.map((n) => convolve(BAR, FILTERS[n])));
  });
  it("shows the curve of the lesson's own program", async () => {
    const program = readFileSync("content/python/deep/handwritten-digits/example.py", "utf8").replace("show=(1, 3, 5, 10, 15))", "show=range(1, 16))");
    const r = await runner.run({ language: "python", code: program, stdin: "" });
    expect(r.status, r.stderr).toBe("ok");
    const rows = [...r.stdout.matchAll(/train (\d+) {2}val (\d+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(rows).toEqual(CURVE);
  }, 60_000);
  it("counts the trusted guesses of the lesson's network", async () => {
    const example = readFileSync("content/python/deep/reading-the-mistakes/example.py", "utf8");
    const out = await python(`import json
${example.split("wrong = (guess")[0]}
print(json.dumps([[t, int((probability >= t).sum()), int(((guess != y_val) & (probability >= t)).sum())] for t in ${JSON.stringify(TRUST.map((r) => r[0]))}]))`);
    expect(out).toEqual(TRUST);
  }, 60_000);
});
