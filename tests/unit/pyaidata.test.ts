import { describe, expect, it } from "vitest";
import { ALL_TRIPS, countAbove, FILES, groupMean, GRID, histogram, type Op, type Axis, readCsv, reduce, ROWS, select, sortRows, TRIPS_BY_STATION, type FileId } from "@/components/lesson/pyaidata";
import { runner } from "@/lib/runner";

const run = async (code: string, stdin = "") => {
  const r = await runner.run({ language: "python", code, stdin });
  expect(r.status, r.stderr).toBe("ok");
  return r.stdout.trim();
};

describe("the grid", () => {
  it("adds, averages and compares like NumPy", async () => {
    const combos: [Op, Axis][] = [];
    for (const op of ["sum", "mean", "min", "max"] as Op[]) for (const axis of ["all", 0, 1] as Axis[]) combos.push([op, axis]);
    const code = `import numpy as np, json
grid = np.array(${JSON.stringify(GRID)})
out = []
for op in ["sum", "mean", "min", "max"]:
    for axis in [None, 0, 1]:
        out.append(np.atleast_1d(getattr(grid, op)(axis=axis)).round(6).tolist())
out.append([int((grid > limit).sum()) for limit in (40, 100, 140, 200)])
print(json.dumps(out))`;
    const py = JSON.parse(await run(code)) as number[][];
    combos.forEach(([op, axis], i) => expect(reduce(GRID, op, axis).map((v) => Math.round(v * 1e6) / 1e6)).toEqual(py[i]));
    expect([40, 100, 140, 200].map((l) => countAbove(GRID, l))).toEqual(py[12]);
  });
});

describe("the table", () => {
  it("filters, sorts and groups like pandas", async () => {
    const code = `import pandas as pd, json
rows = ${JSON.stringify(ROWS.map((r) => [r.date, r.station, r.weather, r.temperature, r.trips]))}
df = pd.DataFrame(rows, columns=["date", "station", "weather", "temperature", "trips"])
out = {}
for w in ["any", "sunny", "cloudy", "rain"]:
    for s in ["any", "Harbour", "Station Square", "Hill Park"]:
        part = df
        if w != "any": part = part[part["weather"] == w]
        if s != "any": part = part[part["station"] == s]
        out[w + "|" + s] = {"index": part.index.tolist(), "down": part.sort_values("trips", ascending=False, kind="stable").index.tolist(),
            "up": part.sort_values("trips", kind="stable").index.tolist(),
            "station": part.groupby("station")["trips"].mean().round(6).to_dict(), "weather": part.groupby("weather")["trips"].mean().round(6).to_dict()}
print(json.dumps(out))`;
    const py = JSON.parse(await run(code));
    for (const w of ["any", "sunny", "cloudy", "rain"]) for (const s of ["any", "Harbour", "Station Square", "Hill Park"]) {
      const want = py[`${w}|${s}`];
      const rows = select(ROWS, w, s);
      expect(rows.map((r) => ROWS.indexOf(r))).toEqual(want.index);
      expect(sortRows(rows, "down").map((r) => ROWS.indexOf(r))).toEqual(want.down);
      expect(sortRows(rows, "up").map((r) => ROWS.indexOf(r))).toEqual(want.up);
      for (const key of ["station", "weather"] as const) {
        const got = Object.fromEntries(groupMean(rows, key).map((g) => [g.key, Math.round(g.mean * 1e6) / 1e6]));
        expect(got).toEqual(want[key]);
      }
    }
  });
});

describe("reading a file", () => {
  it("makes the same shape and types as pandas", async () => {
    const code = `import pandas as pd, io, json, sys
files = json.loads(sys.stdin.read())
out = {}
for name, text in files.items():
    for sep in [",", ";"]:
        for header in [0, None]:
            for decimal in [".", ","]:
                if sep == decimal: continue
                key = "|".join([name, sep, str(header), decimal])
                try:
                    df = pd.read_csv(io.StringIO(text), sep=sep, header=header, decimal=decimal)
                    out[key] = {"columns": [str(c) for c in df.columns], "rows": len(df), "kinds": [str(t) for t in df.dtypes]}
                except Exception as e:
                    out[key] = {"error": True}
print(json.dumps(out))`;
    const py = JSON.parse(await run(code, JSON.stringify(FILES)));
    for (const name of Object.keys(FILES) as FileId[]) for (const sep of [",", ";"] as const) for (const header of ["first", "none"] as const) for (const decimal of [".", ","] as const) {
      if (sep === decimal) continue;
      const want = py[[name, sep, header === "first" ? "0" : "None", decimal].join("|")];
      const got = readCsv(FILES[name], { sep, header, decimal });
      if (want.error) expect(got.error, `${name} ${sep} ${header} ${decimal}`).not.toBeNull();
      else expect({ columns: got.columns, rows: got.rows.length, kinds: got.kinds, error: got.error }, `${name} ${sep} ${header} ${decimal}`).toEqual({ ...want, error: null });
    }
  });
});

describe("the histogram", () => {
  it("counts like np.histogram", async () => {
    const code = `import numpy as np, json
data = ${JSON.stringify(TRIPS_BY_STATION)}
data["all"] = sum(data.values(), [])
out = {}
for name, values in data.items():
    for bins in range(1, 16):
        counts, edges = np.histogram(values, bins=bins)
        out[f"{name}|{bins}"] = [counts.tolist(), edges.round(4).tolist()]
print(json.dumps(out))`;
    const py = JSON.parse(await run(code));
    expect(ALL_TRIPS.length).toBe(180);
    for (const name of ["all", ...Object.keys(TRIPS_BY_STATION)]) for (let bins = 1; bins <= 15; bins++) {
      const { counts, edges } = histogram(name === "all" ? ALL_TRIPS : TRIPS_BY_STATION[name], bins);
      const [wantCounts, wantEdges] = py[`${name}|${bins}`];
      expect(counts, `${name} ${bins}`).toEqual(wantCounts);
      edges.forEach((e, i) => expect(e).toBeCloseTo(wantEdges[i], 3));
    }
  });
  it("has the numbers of the lesson", () => {
    expect(histogram(ALL_TRIPS, 6).counts).toEqual([11, 23, 44, 45, 38, 19]);
  });
});
