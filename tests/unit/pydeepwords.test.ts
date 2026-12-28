import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { describe, expect, it } from "vitest";
import { addAndEven, BY_255, BY_MAX, cosine, lampCheck, lampGoals, lookFor, lookGoals, mapGoals, normGoals, PLACES, sortGoals, sortPhotos, splitWord, wordGoals } from "@/components/lesson/pydeepwords";
import { runner } from "@/lib/runner";

const lesson = (path: string) => readFileSync(`content/python/deep/${path}`, "utf8");
async function py(code: string) {
  const r = await runner.run({ language: "python", code, stdin: "" });
  expect({ status: r.status, stderr: r.stderr }).toEqual({ status: "ok", stderr: "" });
  return JSON.parse(r.stdout);
}
const close = (got: number[], want: number[], by = 1e-6) => { expect(got.length).toBe(want.length); want.forEach((w, i) => expect(Math.abs(got[i] - w)).toBeLessThan(by)); };

describe("the labs have the numbers of real Python runs", () => {
  it("the lamp model", async () => {
    const source = lesson("trained-models-and-onnx/demos/by-hand.py").split("\nfor photo in")[0];
    const photos = [[1, 2, 9, 8], [6, 5, 3, 2], [5, 5, 5, 5], [0, 0, 10, 10], [10, 10, 0, 0], [7, 1, 4, 2]].map((p) => p.map((v) => v / 10));
    const rows: number[][] = await py(`import json\n${source}\nprint(json.dumps([lamp_check(p) for p in ${JSON.stringify(photos)}]))\n`);
    photos.forEach((p, i) => close(lampCheck(p).scores, rows[i]));
    expect(lampCheck([0.1, 0.2, 0.9, 0.8]).chances[0].toFixed(3)).toBe("0.961");
  });

  const site = `${homedir()}/.local/lib/python3.10/site-packages`;
  it.skipIf(!existsSync(`${site}/onnxruntime`))("the chances of the 30 photos", async () => {
    const source = lesson("using-a-trained-model/exercises/ask-a-person.solution.py");
    const code = source.replace(/limit = int\(input\(\)\)[\s\S]*?(?=# file: bikephotos\.py)/, `import json
flat = photos.reshape(30, 64)
out = []
for inputs in [flat / 255, flat / flat.max(axis=1, keepdims=True)]:
    found = chances(inputs)
    out.append([[float(row.max()), int(row.argmax() == real)] for row, real in zip(found, answers)])
print(json.dumps(out))
`);
    const [by255, byMax]: number[][][] = await py(code);
    for (const [mine, theirs] of [[BY_255, by255], [BY_MAX, byMax]] as const) mine.forEach(([chance, ok], i) => { close([chance], [theirs[i][0]], 6e-5); expect(ok).toBe(theirs[i][1]); });
  }, 120_000);

  it("cutting words", async () => {
    const source = lesson("tokens/demos/toy.py").split("\nfor word in [")[0];
    const words = ["unlocked", "rider", "riders", "ebike", "unrideable", "brake", "bike", "unbike", "lockable", "e", "x", "unun", "locks"];
    const rows: string[][] = await py(`import json\n${source}\nprint(json.dumps([split(w) for w in ${JSON.stringify(words)}]))\n`);
    words.forEach((w, i) => expect(splitWord(w)).toEqual(rows[i]));
  });

  it("the map of words", async () => {
    const source = lesson("embeddings/demos/by-hand.py").split("\nbike = ")[0];
    const points: number[][] = [];
    for (let x = -8; x <= 8; x += 2) for (let y = -8; y <= 8; y += 1) if (x || y) points.push([x, y]);
    const rows: number[][] = await py(`import json\n${source}\nprint(json.dumps([[cosine(p, q) for q in ${JSON.stringify(PLACES.map(([, a, b]) => [a, b]))}] for p in ${JSON.stringify(points)}]))\n`);
    points.forEach((p, i) => close(PLACES.map(([, a, b]) => cosine(p, [a, b])!), rows[i]));
    expect(cosine([0, 0], [4, 3])).toBeNull();
  });

  it("the attention of one word", async () => {
    const source = lesson("attention/example.py").split("\nfor text in")[0];
    const queries: number[][] = [];
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) queries.push([a, b]);
    const rows: number[][][] = await py(`import json\n${source}
out = []
for query in ${JSON.stringify(queries)}:
    LISTS["asks"] = query
    scores, shares, new = attend("asks", ["the", "river", "savings", "bank"])
    out.append([scores, shares, new])
print(json.dumps(out))
`);
    queries.forEach((q, i) => { const r = lookFor(q); close(r.scores, rows[i][0]); close(r.shares, rows[i][1]); close(r.mix, rows[i][2]); });
  });

  it("add and even out", async () => {
    const source = lesson("transformers/demos/by-hand.py").split("\ncame_in = ")[0];
    const changes: number[][] = [];
    for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) if (1 + a !== 3 + b) changes.push([a, b]);
    const rows: number[][] = await py(`import json\n${source}\nprint(json.dumps([norm([1 + a, 3 + b]) for a, b in ${JSON.stringify(changes)}]))\n`);
    changes.forEach((c, i) => close(addAndEven([1, 3], c).result, rows[i]));
    expect(addAndEven([1, 3], [2, 0]).result).toEqual([0, 0]);
  });
});

describe("every goal can be reached", () => {
  const reached = (lists: (string | false)[][]) => new Set(lists.flat().filter(Boolean));
  const range = (from: number, to: number, step = 1) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);
  it("lamp, photos, words, map, attention, add and even", () => {
    const tens = [0, 2, 5, 8, 10];
    expect(reached(tens.flatMap((a) => tens.flatMap((b) => tens.flatMap((c) => tens.map((d) => lampGoals([a, b, c, d]))))))).toEqual(new Set(["shines", "dark", "silent", "swap"]));
    expect(reached((["255", "max"] as const).flatMap((w) => range(50, 100, 5).map((l) => sortGoals(w, l))))).toEqual(new Set(["clean", "sure", "all"]));
    expect(sortPhotos("255", 50).right).toBe(16);
    expect(sortPhotos("max", 90)).toEqual({ sorted: 13, right: 13, asked: 17 });
    expect(reached(["unlocked", "ebike", "brake", "bikes1"].map(wordGoals))).toEqual(new Set(["three", "new", "unk"]));
    expect(reached(range(-8, 8).flatMap((x) => range(-8, 8).map((y) => mapGoals(x, y))))).toEqual(new Set(["twin", "none", "opposite", "fee"]));
    expect(reached(range(-3, 3).flatMap((a) => range(-3, 3).map((b) => lookGoals([a, b]))))).toEqual(new Set(["river", "savings", "equal", "sharp"]));
    expect(reached(range(-5, 5).flatMap((a) => range(-5, 5).map((b) => normGoals([a, b]))))).toEqual(new Set(["flip", "flat", "big"]));
  });
});
