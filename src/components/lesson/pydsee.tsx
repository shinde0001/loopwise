"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for "Images as numbers" and "Networks that see" of Python Deep Learning. The calculations are exported, so they can be tested against real Python. */

const add = (set: (f: (w: Set<string>) => Set<string>) => void, goals: (string | false)[]) => {
  const found = goals.filter((x): x is string => !!x);
  if (found.length) set((w) => new Set([...w, ...found]));
};
export type Grid = number[][];
const flat = (g: Grid) => g.flat();

/** A grid of grey pixels as buttons or plain squares. The number stands on a label, so it can be read on any grey. */
function Pixels({ grid, name, onPick, picked, mark }: { grid: Grid; name: string; onPick?: (r: number, c: number) => void; picked?: [number, number]; mark?: (r: number, c: number) => string | undefined }) {
  return (
    <div role="region" tabIndex={0} aria-label={name} style={{ overflowX: "auto", margin: "0.5rem 0" }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${grid[0].length}, minmax(2.1rem, 2.8rem))`, gap: 2, width: "max-content" }}>
        {grid.flatMap((row, r) => row.map((v, c) => {
          const chosen = picked && picked[0] === r && picked[1] === c;
          const grey = Math.max(0, Math.min(255, v));
          const style = { background: `rgb(${grey},${grey},${grey})`, border: chosen ? "3px solid var(--now)" : "1px solid var(--line)", borderRadius: 3, padding: "0.35rem 0", textAlign: "center" as const, outline: mark?.(r, c) ? `2px solid ${mark(r, c)}` : undefined };
          const text = <span style={{ background: "var(--panel)", color: "var(--ink)", fontSize: "0.75rem", padding: "0 2px", borderRadius: 2 }}>{v}</span>;
          return onPick
            ? <button type="button" key={`${r}-${c}`} style={{ ...style, cursor: "pointer" }} aria-pressed={!!chosen} aria-label={`row ${r}, column ${c}, value ${v}`} onClick={() => onPick(r, c)}>{text}</button>
            : <span key={`${r}-${c}`} style={style}>{text}</span>;
        }))}
      </div>
    </div>
  );
}

/* ---------- Images: pixels ---------- */
/** The bright frame tube of the lesson, with a dark scratch of one pixel. */
export const FRAME: Grid = [[30, 30, 30, 30, 30, 30], [30, 200, 200, 200, 200, 30], [30, 200, 200, 40, 200, 30], [30, 200, 200, 200, 200, 30], [30, 30, 30, 30, 30, 30]];
export const meanOf = (g: Grid) => flat(g).reduce((a, b) => a + b, 0) / flat(g).length;
export const darkCount = (g: Grid, limit: number) => flat(g).filter((v) => v < limit).length;
/** NumPy adds a byte and lets it wrap around; cv2.add stops at 255. */
export const addWrap = (v: number, d: number) => (((v + d) % 256) + 256) % 256;
export const addStop = (v: number, d: number) => Math.max(0, Math.min(255, v + d));
const PIXEL_GOALS = [["scratch", "Pick the dark scratch and paint it as bright as the metal."], ["black", "Make one pixel fully black (0)."], ["wrap", "Add 100 to a bright pixel with NumPy, and watch it turn dark."], ["stop", "Add 100 to the same kind of pixel with OpenCV, and see it stop at 255."]] as const;
export function PixelLabDeep() {
  const [grid, setGrid] = useState<Grid>(FRAME);
  const [at, setAt] = useState<[number, number]>([0, 0]);
  const [said, setSaid] = useState("Pick a pixel, then change it.");
  const [won, setWon] = useState(new Set<string>());
  const v = grid[at[0]][at[1]];
  const put = (n: number) => {
    const next = grid.map((row) => [...row]);
    next[at[0]][at[1]] = n;
    setGrid(next);
    add(setWon, [at[0] === 2 && at[1] === 3 && n === 200 && "scratch", n === 0 && "black"]);
  };
  const plus = (kind: "numpy" | "cv2") => {
    const n = kind === "numpy" ? addWrap(v, 100) : addStop(v, 100);
    put(n);
    setSaid(`${kind === "numpy" ? "NumPy" : "cv2.add"}: ${v} + 100 = ${n}.`);
    add(setWon, [kind === "numpy" && v + 100 > 255 && "wrap", kind === "cv2" && v + 100 > 255 && "stop"]);
  };
  return (
    <section className="box turn lab" aria-label="Pixel lab">
      <div className="head"><span>Paint with numbers</span>{count(won, PIXEL_GOALS)}</div>
      <div className="pad">
        <Pixels grid={grid} name="The photo" onPick={(r, c) => setAt([r, c])} picked={at} />
        <label>Value of row {at[0]}, column {at[1]} <input type="range" min={0} max={255} value={v} onChange={(e) => put(Number(e.target.value))} style={{ width: "min(60vw, 18rem)" }} /> <strong>{v}</strong></label>
        <div className="row">
          <button type="button" className="btn" onClick={() => plus("numpy")}>Add 100 with NumPy</button>
          <button type="button" className="btn" onClick={() => plus("cv2")}>Add 100 with cv2.add</button>
          <button type="button" className="btn" onClick={() => setGrid(FRAME)}>Start again</button>
        </div>
        <p className="lab-says" aria-live="polite">{said} Mean {meanOf(grid).toFixed(1)}, pixels darker than 100: {darkCount(grid, 100)}.</p>
        <Goals items={PIXEL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Filters ---------- */
export type Kind = "blur" | "median" | "sharpen" | "across";
/** The usual border of OpenCV: the photo is mirrored without repeating the edge pixel. */
export const mirror = (i: number, n: number) => (i < 0 ? -i : i >= n ? 2 * n - 2 - i : i);
/** The border of the median filter: the edge pixel is repeated. */
export const repeat = (i: number, n: number) => Math.max(0, Math.min(n - 1, i));
/** The nine neighbours of one pixel, row by row. */
export const around = (g: Grid, r: number, c: number, border = mirror) =>
  [-1, 0, 1].flatMap((dr) => [-1, 0, 1].map((dc) => g[border(r + dr, g.length)][border(c + dc, g[0].length)]));
export const KERNELS = { sharpen: [0, -1, 0, -1, 5, -1, 0, -1, 0], across: [-1, 0, 1, -2, 0, 2, -1, 0, 1] } as const;
export function filterAt(g: Grid, r: number, c: number, kind: Kind) {
  const n = around(g, r, c, kind === "median" ? repeat : mirror);
  if (kind === "blur") return Math.round(n.reduce((a, b) => a + b, 0) / 9);
  if (kind === "median") return [...n].sort((a, b) => a - b)[4];
  const sum = n.reduce((a, v, i) => a + v * KERNELS[kind][i], 0);
  // A sharpened photo stays a photo of bytes; the change across keeps its sign.
  return kind === "sharpen" ? Math.max(0, Math.min(255, sum)) : sum;
}
export const filterGrid = (g: Grid, kind: Kind) => g.map((row, r) => row.map((_, c) => filterAt(g, r, c, kind)));
/** A dark part, a bright part, and one bright speck of dust. */
export const PLATE: Grid = [[60, 60, 60, 180, 180, 180], [60, 250, 60, 180, 180, 180], [60, 60, 60, 180, 180, 180], [60, 60, 60, 180, 180, 180], [60, 60, 60, 180, 180, 180]];
const FILTER_GOALS = [["spread", "Blur, and pick the dust pixel: see what is left of it."], ["gone", "Find the filter that removes the dust completely."], ["halo", "Sharpen, and find a pixel that became 255."], ["edge", "Measure the change across, and pick a pixel on the border between dark and bright."]] as const;
export function FilterLabDeep() {
  const [kind, setKind] = useState<Kind>("blur");
  const [at, setAt] = useState<[number, number]>([0, 0]);
  const [won, setWon] = useState(new Set<string>());
  const out = filterGrid(PLATE, kind);
  const see = (k: Kind, r: number, c: number) => {
    const n = filterAt(PLATE, r, c, k);
    add(setWon, [k === "blur" && r === 1 && c === 1 && "spread", k === "median" && filterGrid(PLATE, k)[1][1] === 60 && "gone", k === "sharpen" && n === 255 && "halo", k === "across" && Math.abs(n) >= 400 && "edge"]);
  };
  const names: [Kind, string][] = [["blur", "Blur 3×3"], ["median", "Median 3×3"], ["sharpen", "Sharpen"], ["across", "Change across (Sobel)"]];
  const n = around(PLATE, at[0], at[1], kind === "median" ? repeat : mirror);
  return (
    <section className="box turn lab" aria-label="Filter lab">
      <div className="head"><span>Slide a small square over the photo</span>{count(won, FILTER_GOALS)}</div>
      <div className="pad">
        <div className="row">{names.map(([k, label]) => <button type="button" key={k} className={k === kind ? "btn main" : "btn"} aria-pressed={k === kind} onClick={() => { setKind(k); see(k, at[0], at[1]); }}>{label}</button>)}</div>
        <p className="lead-in">Before. Pick a pixel.</p>
        <Pixels grid={PLATE} name="Before the filter" picked={at} onPick={(r, c) => { setAt([r, c]); see(kind, r, c); }} />
        <p className="lead-in">After.</p>
        <Pixels grid={out} name="After the filter" picked={at} />
        <p className="lab-says" aria-live="polite">Neighbours of row {at[0]}, column {at[1]}: {n.join(", ")}. New value: {out[at[0]][at[1]]}.</p>
        <Goals items={FILTER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Groups of white pixels ---------- */
export type Group = { area: number; x: number; y: number; w: number; h: number };
/** Every group of pixels above the limit that touch at a side or a corner, in reading order. */
export function groupsOf(g: Grid, limit: number): Group[] {
  const seen = g.map((row) => row.map(() => false));
  const out: Group[] = [];
  g.forEach((row, r) => row.forEach((v, c) => {
    if (seen[r][c] || v <= limit) return;
    const todo: [number, number][] = [[r, c]];
    seen[r][c] = true;
    let area = 0, x0 = c, x1 = c, y0 = r, y1 = r;
    while (todo.length) {
      const [a, b] = todo.pop()!;
      area++;
      x0 = Math.min(x0, b); x1 = Math.max(x1, b); y0 = Math.min(y0, a); y1 = Math.max(y1, a);
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const i = a + dr, j = b + dc;
        if (i >= 0 && j >= 0 && i < g.length && j < g[0].length && !seen[i][j] && g[i][j] > limit) { seen[i][j] = true; todo.push([i, j]); }
      }
    }
    out.push({ area, x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 });
  }));
  return out;
}
/** A tray with the loose parts of a returned bike: two washers' worth of blocks, a bar, a speck and a shadow. */
export const TRAY: Grid = [
  [20, 20, 20, 20, 20, 20, 20, 20, 20],
  [20, 210, 210, 20, 20, 20, 20, 160, 20],
  [20, 210, 210, 20, 90, 90, 20, 20, 20],
  [20, 20, 20, 20, 90, 90, 20, 20, 20],
  [20, 180, 180, 180, 180, 180, 20, 20, 20],
  [20, 20, 20, 20, 20, 20, 20, 20, 20],
];
const SHAPE_GOALS = [["all", "Find a limit that sees all four groups, shadow included."], ["parts", "Find a limit and a smallest area that count exactly the two real parts and the shadow: 3."], ["clean", "Count only the two bright parts."], ["none", "Set a limit so high that nothing is found."]] as const;
export function ShapeLabDeep() {
  const [limit, setLimit] = useState(100);
  const [least, setLeast] = useState(1);
  const [won, setWon] = useState(new Set<string>());
  const found = groupsOf(TRAY, limit).filter((x) => x.area >= least);
  const change = (l: number, a: number) => {
    setLimit(l); setLeast(a);
    const f = groupsOf(TRAY, l).filter((x) => x.area >= a);
    add(setWon, [l < 90 && a === 1 && f.length === 4 && "all", l < 90 && a > 1 && f.length === 3 && "parts", l >= 90 && a > 1 && f.length === 2 && "clean", f.length === 0 && l >= 160 && "none"]);
  };
  return (
    <section className="box turn lab" aria-label="Shape lab">
      <div className="head"><span>Count what is on the tray</span>{count(won, SHAPE_GOALS)}</div>
      <div className="pad">
        <Pixels grid={TRAY} name="The tray" mark={(r, c) => (TRAY[r][c] > limit ? "var(--now)" : undefined)} />
        <label>Limit <input type="range" min={0} max={240} step={10} value={limit} onChange={(e) => change(Number(e.target.value), least)} style={{ width: "min(60vw, 18rem)" }} /> <strong>{limit}</strong></label>
        <br />
        <label>Smallest area <input type="range" min={1} max={8} value={least} onChange={(e) => change(limit, Number(e.target.value))} style={{ width: "min(60vw, 14rem)" }} /> <strong>{least}</strong></label>
        <p className="lab-says" aria-live="polite">{found.length} counted{found.length ? `, with areas ${found.map((f) => f.area).join(", ")}` : ""}.</p>
        <Goals items={SHAPE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Outlines ---------- */
/** What OpenCV says about a filled upright block of w by h pixels. The outline runs through the centres of the outer pixels. */
export function blockMeasures(w: number, h: number) {
  const area = (w - 1) * (h - 1);
  const length = 2 * (w - 1 + (h - 1));
  return { pixels: w * h, area, length, round: length === 0 ? 0 : (4 * Math.PI * area) / (length * length) };
}
const OUTLINE_GOALS = [["square", "Make a square of 6 by 6 pixels."], ["gap", "Find a block where the pixel count and the outline area differ by 15 or more."], ["bar", "Make a long bar with a roundness below 0.4."], ["line", "Make a line that has pixels but no area."]] as const;
export function OutlineLabDeep() {
  const [w, setW] = useState(4);
  const [h, setH] = useState(3);
  const [won, setWon] = useState(new Set<string>());
  const m = blockMeasures(w, h);
  const change = (a: number, b: number) => {
    setW(a); setH(b);
    const n = blockMeasures(a, b);
    add(setWon, [a === 6 && b === 6 && "square", n.pixels - n.area >= 15 && "gap", n.area > 0 && n.round < 0.4 && "bar", n.area === 0 && n.pixels > 1 && "line"]);
  };
  return (
    <section className="box turn lab" aria-label="Outline lab">
      <div className="head"><span>Measure a block</span>{count(won, OUTLINE_GOALS)}</div>
      <div className="pad">
        <label>Width <input type="range" min={1} max={14} value={w} onChange={(e) => change(Number(e.target.value), h)} /> <strong>{w}</strong></label>{" "}
        <label>Height <input type="range" min={1} max={9} value={h} onChange={(e) => change(w, Number(e.target.value))} /> <strong>{h}</strong></label>
        <div role="region" tabIndex={0} aria-label={`A block of ${w} by ${h} pixels`} style={{ overflowX: "auto", margin: "0.6rem 0" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(16, 1.1rem)", gridAutoRows: "1.1rem", gap: 1, width: "max-content" }}>
            {Array.from({ length: 16 * 11 }, (_, i) => {
              const c = i % 16, r = Math.floor(i / 16);
              const inside = c >= 1 && c <= w && r >= 1 && r <= h;
              const edge = inside && (c === 1 || c === w || r === 1 || r === h);
              return <span key={i} style={{ border: `${edge ? 3 : 1}px solid var(${edge ? "--now" : "--line"})`, background: inside ? "var(--good-wash)" : "var(--panel)" }} />;
            })}
          </div>
        </div>
        <p className="lab-says" aria-live="polite">{m.pixels} pixels. Outline area {m.area}, outline length {m.length}, box {w} by {h}, roundness {m.round.toFixed(2)}.</p>
        <Goals items={OUTLINE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Convolutions ---------- */
/** A small picture with a bright upright bar, values 0 and 1. */
export const BAR: Grid = [[0, 0, 1, 1, 0, 0], [0, 0, 1, 1, 0, 0], [0, 0, 1, 1, 0, 0], [0, 0, 1, 1, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]];
export const FILTERS = {
  upright: [[-1, 0, 1], [-1, 0, 1], [-1, 0, 1]],
  flat: [[-1, -1, -1], [0, 0, 0], [1, 1, 1]],
  dot: [[0, 0, 0], [0, 1, 0], [0, 0, 0]],
} as const;
export type FilterName = keyof typeof FILTERS;
/** The weighted sum of the window whose top left corner is at (r, c). */
export const windowSum = (g: Grid, k: readonly (readonly number[])[], r: number, c: number) =>
  k.reduce((sum, row, i) => sum + row.reduce((s, w, j) => s + w * g[r + i][c + j], 0), 0);
export const convolve = (g: Grid, k: readonly (readonly number[])[]): Grid =>
  Array.from({ length: g.length - k.length + 1 }, (_, r) => Array.from({ length: g[0].length - k[0].length + 1 }, (_, c) => windowSum(g, k, r, c)));
/** The side of the output of a square picture n, kernel k, padding pad and step stride. */
export const outSide = (n: number, k: number, pad: number, stride: number) => Math.floor((n + 2 * pad - k) / stride) + 1;
const SLIDE_GOALS = [["positive", "Find a window where the upright filter gives +3."], ["negative", "Find a window where it gives -3."], ["blind", "Find a filter that gives 0 in the window at row 0, column 1."], ["walk", "Visit 8 different windows."]] as const;
export function SlideLabDeep() {
  const [name, setName] = useState<FilterName>("upright");
  const [pos, setPos] = useState<[number, number]>([0, 0]);
  const [seen, setSeen] = useState(new Set<string>());
  const [won, setWon] = useState(new Set<string>());
  const k = FILTERS[name];
  const out = convolve(BAR, k);
  const sum = out[pos[0]][pos[1]];
  const go = (n: FilterName, r: number, c: number) => {
    setName(n); setPos([r, c]);
    const v = windowSum(BAR, FILTERS[n], r, c);
    const s = new Set([...seen, `${r}${c}`]);
    setSeen(s);
    add(setWon, [n === "upright" && v === 3 && "positive", n === "upright" && v === -3 && "negative", r === 0 && c === 1 && v === 0 && "blind", s.size >= 8 && "walk"]);
  };
  const names: [FilterName, string][] = [["upright", "Upright edges"], ["flat", "Flat edges"], ["dot", "Copy the middle"]];
  return (
    <section className="box turn lab" aria-label="Sliding filter lab">
      <div className="head"><span>Slide a filter</span>{count(won, SLIDE_GOALS)}</div>
      <div className="pad">
        <div className="row">{names.map(([n, label]) => <button type="button" key={n} className={n === name ? "btn main" : "btn"} aria-pressed={n === name} onClick={() => go(n, pos[0], pos[1])}>{label}</button>)}</div>
        <div role="region" tabIndex={0} aria-label="Picture, filter and output" style={{ overflowX: "auto", display: "flex", gap: "1.5rem", flexWrap: "wrap", margin: "0.6rem 0" }}>
          {([["Picture", BAR], ["Filter", k as unknown as Grid], ["Output", out]] as const).map(([title, g]) => (
            <div key={title}>
              <p className="lead-in">{title}</p>
              <div style={{ display: "grid", gridTemplateColumns: `repeat(${g[0].length}, 2.2rem)`, gap: 2 }}>
                {g.flatMap((row, r) => row.map((v, c) => {
                  const inWindow = title === "Picture" && r >= pos[0] && r < pos[0] + 3 && c >= pos[1] && c < pos[1] + 3;
                  const here = title === "Output" && r === pos[0] && c === pos[1];
                  const style = { height: "2rem", border: inWindow || here ? "3px solid var(--now)" : "1px solid var(--line)", background: title === "Picture" && v ? "var(--good-wash)" : "var(--panel)", color: "var(--ink)", padding: 0, borderRadius: 3 };
                  return title === "Output"
                    ? <button type="button" key={`${r}-${c}`} style={{ ...style, cursor: "pointer" }} aria-pressed={here} aria-label={`window at row ${r}, column ${c}, sum ${v}`} onClick={() => go(name, r, c)}>{v}</button>
                    : <span key={`${r}-${c}`} style={{ ...style, display: "grid", placeItems: "center" }}>{v}</span>;
                }))}
              </div>
            </div>
          ))}
        </div>
        <p className="lab-says" aria-live="polite">Window at row {pos[0]}, column {pos[1]}: the nine products add up to {sum}. Click an output number to move the window.</p>
        <Goals items={SLIDE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- The digit network ---------- */
/** Right digits after each of the 15 epochs of the lesson's program: of the 1,150 training and of the 287 validation pictures. */
export const CURVE: readonly (readonly [number, number])[] = [[795, 212], [1011, 253], [1071, 261], [1105, 274], [1109, 273], [1126, 276], [1132, 276], [1114, 273], [1134, 274], [1142, 277], [1142, 277], [1143, 274], [1143, 277], [1147, 275], [1146, 276]];
export const PILES = { train: 1150, val: 287 } as const;
export const shares = (epoch: number) => [CURVE[epoch - 1][0] / PILES.train, CURVE[epoch - 1][1] / PILES.val] as const;
/** The first epoch with the best validation share. */
export const bestEpoch = (curve: typeof CURVE) => curve.reduce((best, row, i) => (row[1] > curve[best][1] ? i : best), 0) + 1;
const CURVE_GOALS = [["start", "Look at the first epoch."], ["best", "Stop at the epoch that validation likes best."], ["gap", "Find an epoch where training is at least 2 points above validation."], ["end", "Go to the last epoch."]] as const;
export function CurveLabDeep() {
  const [epoch, setEpoch] = useState(2);
  const [won, setWon] = useState(new Set<string>());
  const [train, val] = shares(epoch);
  const move = (e: number) => {
    setEpoch(e);
    add(setWon, [e === 1 && "start", e === bestEpoch(CURVE) && "best", shares(e)[0] - shares(e)[1] >= 0.02 && "gap", e === CURVE.length && "end"]);
  };
  const bar = (label: string, v: number, colour: string) => (
    <div style={{ margin: "0.4rem 0", color: "var(--ink)" }}>
      {label}: <strong>{(100 * v).toFixed(1)}%</strong>
      <div style={{ height: "0.8rem", border: "1px solid var(--line)", borderRadius: 3, background: "var(--panel)" }}><div style={{ width: `${100 * v}%`, height: "100%", background: `var(${colour})` }} /></div>
    </div>
  );
  return (
    <section className="box turn lab" aria-label="Epoch lab">
      <div className="head"><span>Watch the training</span>{count(won, CURVE_GOALS)}</div>
      <div className="pad">
        <label>Epoch <input type="range" min={1} max={CURVE.length} value={epoch} onChange={(e) => move(Number(e.target.value))} style={{ width: "min(60vw, 18rem)" }} /> <strong>{epoch}</strong></label>
        {bar("Training pictures", train, "--now")}
        {bar("Validation pictures", val, "--good")}
        <p className="lab-says" aria-live="polite">Gap {(100 * (train - val)).toFixed(1)} points. These are the real numbers of the program in this lesson.</p>
        <Goals items={CURVE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Trusting a guess ---------- */
/** For each limit on the probability of the guess: how many of the 287 validation digits the program keeps, and how many of those it gets wrong. */
export const TRUST: readonly (readonly [number, number, number])[] = [[0, 287, 11], [0.5, 286, 11], [0.6, 284, 11], [0.7, 278, 6], [0.8, 276, 6], [0.9, 273, 4], [0.95, 265, 3], [0.99, 237, 0], [0.999, 190, 0]];
export const toPerson = (i: number) => TRUST[0][1] - TRUST[i][1];
const TRUST_GOALS = [["all", "Keep every guess, and count the wrong ones."], ["clean", "Find the lowest limit with no wrong digit kept."], ["work", "Find a limit where at most 30 go to a person and at most 3 are wrong."], ["much", "Send more than 90 digits to a person."]] as const;
export function TrustLabDeep() {
  const [i, setI] = useState(2);
  const [won, setWon] = useState(new Set<string>());
  const [limit, kept, wrong] = TRUST[i];
  const move = (n: number) => {
    setI(n);
    const [, , w] = TRUST[n];
    add(setWon, [n === 0 && "all", n === TRUST.findIndex((r) => r[2] === 0) && "clean", toPerson(n) <= 30 && w <= 3 && "work", toPerson(n) > 90 && "much"]);
  };
  return (
    <section className="box turn lab" aria-label="Trust lab">
      <div className="head"><span>When do you believe the guess?</span>{count(won, TRUST_GOALS)}</div>
      <div className="pad">
        <label>Limit <input type="range" min={0} max={TRUST.length - 1} value={i} aria-valuetext={`${limit}`} onChange={(e) => move(Number(e.target.value))} style={{ width: "min(60vw, 18rem)" }} /> <strong>{limit}</strong></label>
        <p className="lab-says" aria-live="polite">The program keeps {kept} of 287 digits, {wrong} of them wrong. A person reads the other {toPerson(i)}.</p>
        <Goals items={TRUST_GOALS} won={won} />
      </div>
    </section>
  );
}
