"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for "Ready-made models" and "How ChatGPT-like models work" (Python). The unit test compares the calculations with real Python runs. */

function useGoals() {
  const [won, setWon] = useState(new Set<string>());
  const reach = (...goals: (string | false)[]) => {
    const found = goals.filter((g): g is string => !!g);
    if (found.length) setWon((w) => new Set([...w, ...found]));
  };
  return [won, reach] as const;
}
/** Never shows "-0.00". */
export const show = (n: number, digits = 2) => { const s = n.toFixed(digits); return Number(s) === 0 ? (0).toFixed(digits) : s; };
/** Softmax: positive shares that add up to 1. */
export function shares(scores: readonly number[]) {
  const top = Math.max(...scores), e = scores.map((s) => Math.exp(s - top)), total = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / total);
}

/** A bar with its value in words next to it, so that nothing depends on the colour. */
function Bar({ name, part, text, strong }: { name: string; part: number; text: string; strong?: boolean }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "6.5rem 1fr 6.5rem", gap: "0.6rem", alignItems: "center", margin: "0.35rem 0" }}>
      <span className="mono" style={{ overflowWrap: "anywhere" }}>{strong ? <b>{name}</b> : name}</span>
      <span aria-hidden="true" style={{ height: "0.9rem", background: "var(--sunk)", borderRadius: 2, overflow: "hidden" }}>
        <span style={{ display: "block", height: "100%", width: `${Math.max(0, Math.min(1, part)) * 100}%`, background: strong ? "var(--now)" : "var(--blue)" }} />
      </span>
      <span className="mono small">{text}</span>
    </div>
  );
}

/* ---------- The lamp model of "Trained models and ONNX" ---------- */
export const LAMP_PLACES = ["surround left", "surround right", "lamp left", "lamp right"] as const;
/** The same steps as the file: a dense step, relu, a dense step, then softmax. */
export function lampCheck(photo: readonly number[]) {
  const [a, b, c, d] = photo;
  const hidden = [Math.max(c + d - a - b, 0), Math.max(a + b - c - d, 0)];
  const scores = [3 * hidden[0], 3 * hidden[1] + 1];
  return { hidden, scores, chances: shares(scores) };
}
const LAMP_GOALS = [["shines", "Make the model at least 90% sure that the lamp shines."], ["dark", "Make it at least 90% sure that the lamp is dark."], ["silent", "Make both hidden neurons 0."], ["swap", "Light the surround and not the lamp, so that the lamp numbers are in the wrong places."]] as const;
/** `photo` holds tenths: whole numbers from 0 to 10. */
export function lampGoals(photo: readonly number[]) {
  const r = lampCheck(photo.map((v) => v / 10));
  return [r.chances[0] >= 0.9 && "shines", r.chances[1] >= 0.9 && "dark", r.hidden[0] < 1e-9 && r.hidden[1] < 1e-9 && "silent", photo[0] >= 8 && photo[1] >= 8 && photo[2] <= 2 && photo[3] <= 2 && "swap"];
}

export function LampLabDeep() {
  const [photo, setPhoto] = useState([5, 5, 5, 5]);
  const [won, reach] = useGoals();
  const set = (i: number, v: number) => { const next = photo.map((p, k) => (k === i ? v : p)); setPhoto(next); reach(...lampGoals(next)); };
  const r = lampCheck(photo.map((v) => v / 10));
  return (
    <section className="box turn lab" aria-label="Lamp model lab">
      <div className="head"><span>Feed the lamp model</span>{count(won, LAMP_GOALS)}</div>
      <div className="pad">
        {LAMP_PLACES.map((name, i) => (
          <div className="row" key={name}>
            <label style={{ display: "inline-flex", gap: "0.6rem", alignItems: "center", flexWrap: "wrap" }}><span style={{ minWidth: "8rem" }}>{name}</span>
              <input type="range" min={0} max={10} value={photo[i]} aria-valuetext={(photo[i] / 10).toFixed(1)} onChange={(e) => set(i, Number(e.target.value))} style={{ width: "min(12rem, 100%)" }} /></label>
            <b className="mono">{(photo[i] / 10).toFixed(1)}</b>
          </div>
        ))}
        <p className="mono" style={{ marginTop: "1rem" }}>hidden: {show(r.hidden[0], 1)} and {show(r.hidden[1], 1)}<br />scores: {show(r.scores[0], 1)} and {show(r.scores[1], 1)}</p>
        <Bar name="shines" part={r.chances[0]} text={show(r.chances[0])} strong={r.chances[0] > r.chances[1]} />
        <Bar name="dark" part={r.chances[1]} text={show(r.chances[1])} strong={r.chances[1] > r.chances[0]} />
        <p className="lab-says" aria-live="polite">The model says &quot;{r.chances[0] > r.chances[1] ? "shines" : "dark"}&quot; with a chance of {show(Math.max(...r.chances))}.</p>
        <Goals items={LAMP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- "Using a model that someone else trained": which photos does the model sort by itself? ---------- */
/** The 30 photos of the lesson: the biggest chance that the model gave, and 1 when that answer was right. */
export const BY_255 = [[0.7458, 0], [0.9566, 1], [0.6789, 0], [0.8723, 0], [0.9433, 1], [0.7459, 1], [0.5549, 0], [0.9301, 1], [0.5907, 0], [0.8713, 0], [0.9611, 1], [0.8098, 0], [0.7885, 0], [0.9942, 1], [0.8496, 1], [0.6506, 0], [0.9088, 1], [0.9423, 0], [0.8741, 0], [0.8857, 1], [0.7127, 1], [0.7111, 0], [0.7326, 1], [0.8228, 1], [0.973, 0], [0.9767, 1], [0.9614, 1], [0.8607, 0], [0.955, 1], [0.9152, 1]] as const;
export const BY_MAX = [[1, 1], [0.8617, 1], [0.6137, 1], [0.9981, 1], [0.5362, 1], [0.8142, 1], [0.9966, 1], [0.631, 1], [0.8765, 1], [0.9995, 1], [0.8863, 1], [0.7721, 1], [0.8782, 1], [0.996, 1], [0.9987, 1], [0.9953, 1], [0.607, 1], [0.7884, 0], [0.6235, 1], [0.4873, 0], [0.8124, 1], [1, 1], [0.6829, 0], [0.9736, 1], [0.9575, 1], [0.9519, 1], [0.5473, 1], [0.9968, 1], [0.8549, 1], [0.9927, 1]] as const;
/** `limit` in percent. */
export function sortPhotos(way: "255" | "max", limit: number) {
  const photos: readonly (readonly [number, number])[] = way === "255" ? BY_255 : BY_MAX;
  const sure = photos.filter(([chance]) => chance * 100 >= limit);
  return { sorted: sure.length, right: sure.filter(([, ok]) => ok).length, asked: photos.length - sure.length };
}
const SORT_GOALS = [["clean", "Let the model sort at least 20 photos without one mistake."], ["sure", "Find a setting where it is wrong although you asked for 90% sure."], ["all", "Let the model sort all 30 photos."]] as const;
export function sortGoals(way: "255" | "max", limit: number) {
  const r = sortPhotos(way, limit);
  return [r.sorted >= 20 && r.right === r.sorted && "clean", limit >= 90 && r.right < r.sorted && "sure", r.sorted === 30 && "all"];
}

export function SortLabDeep() {
  const [s, setS] = useState<{ way: "255" | "max"; limit: number }>({ way: "255", limit: 50 });
  const [won, reach] = useGoals();
  const set = (n: typeof s) => { setS(n); reach(...sortGoals(n.way, n.limit)); };
  const r = sortPhotos(s.way, s.limit);
  return (
    <section className="box turn lab" aria-label="Photo sorting lab">
      <div className="head"><span>How sure must the model be?</span>{count(won, SORT_GOALS)}</div>
      <div className="pad">
        <div className="row" role="group" aria-label="Preparation">
          <span>Divide each pixel by:</span>
          <button type="button" className="btn" aria-pressed={s.way === "255"} onClick={() => set({ ...s, way: "255" })}>255</button>
          <button type="button" className="btn" aria-pressed={s.way === "max"} onClick={() => set({ ...s, way: "max" })}>the brightest pixel</button>
        </div>
        <div className="row">
          <label>Limit <input type="range" min={50} max={100} step={5} value={s.limit} aria-valuetext={`${s.limit}%`} onChange={(e) => set({ ...s, limit: Number(e.target.value) })} style={{ width: "min(16rem, 100%)" }} /></label>
          <b className="mono">{s.limit}%</b>
        </div>
        <div style={{ marginTop: "1rem" }}>
          <Bar name="right" part={r.right / 30} text={`${r.right} of 30`} />
          <Bar name="wrong" part={(r.sorted - r.right) / 30} text={`${r.sorted - r.right} of 30`} strong={r.sorted > r.right} />
          <Bar name="to a person" part={r.asked / 30} text={`${r.asked} of 30`} />
        </div>
        <p className="lab-says" aria-live="polite">The model sorts {r.sorted} of the 30 photos by itself, {r.right} of them correctly. A person looks at {r.asked}.</p>
        <Goals items={SORT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- "Tokens": cut a word with the toy vocabulary ---------- */
export const VOCAB = ["[UNK]", "un", "lock", "##lock", "##ed", "##s", "ride", "##r", "##able", "bike", "e", "##bike"] as const;
/** At each place the longest piece that fits; a part that cannot be built makes the whole word unknown. */
export function splitWord(word: string): string[] {
  const pieces: string[] = [];
  const list: readonly string[] = VOCAB;
  for (let start = 0; start < word.length; ) {
    let end = word.length;
    let piece = "";
    for (; end > start; end--) {
      piece = (start > 0 ? "##" : "") + word.slice(start, end);
      if (list.includes(piece)) break;
    }
    if (end === start) return ["[UNK]"];
    pieces.push(piece);
    start = end;
  }
  return pieces;
}
const WORD_GOALS = [["three", "Type a word that splits into 3 pieces or more."], ["new", "Build a word that is not itself in the list, from 2 pieces."], ["unk", "Find a word that becomes [UNK] although its start is in the list."]] as const;
export function wordGoals(word: string) {
  const pieces = splitWord(word), unknown = pieces[0] === "[UNK]";
  return [pieces.length >= 3 && "three", pieces.length === 2 && !(VOCAB as readonly string[]).includes(word) && "new", unknown && ["un", "lock", "ride", "bike", "e"].some((p) => word.startsWith(p)) && "unk"];
}

export function TokenLabDeep() {
  const [word, setWord] = useState("unlocked");
  const [won, reach] = useGoals();
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  const pieces = splitWord(clean);
  return (
    <section className="box turn lab" aria-label="Token lab">
      <div className="head"><span>Cut a word into pieces</span>{count(won, WORD_GOALS)}</div>
      <div className="pad">
        <p className="mono small">The list: {VOCAB.join("  ")}</p>
        <div className="row">
          <label>A word <input type="text" className="mono" value={word} maxLength={24} onChange={(e) => { const w = e.target.value; setWord(w); reach(...wordGoals(w.toLowerCase().replace(/[^a-z]/g, ""))); }} style={{ width: "min(14rem, 100%)" }} /></label>
        </div>
        <p className="lab-says mono" aria-live="polite">{clean ? <>{pieces.join("  ")}<br />IDs: {pieces.map((p) => (VOCAB as readonly string[]).indexOf(p)).join(" ")}</> : "Type a word of small letters."}</p>
        <Goals items={WORD_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- "Embeddings": move a new word on a map of 2 numbers ---------- */
export const PLACES = [["bike", 4, 3], ["fee", -3, 4], ["rain", 0, -5]] as const;
/** Null when one of the two is the point in the middle, which has no direction. */
export function cosine(a: readonly number[], b: readonly number[]) {
  const dot = a.reduce((s, v, i) => s + v * b[i], 0), lengths = Math.hypot(...a) * Math.hypot(...b);
  return lengths === 0 ? null : dot / lengths;
}
const MAP_GOALS = [["twin", "Find another point that has similarity 1 with bike."], ["none", "Put your word at similarity 0 with bike."], ["opposite", "Make it the opposite of bike: similarity -1."], ["fee", "Make fee the most similar word."]] as const;
export function mapGoals(x: number, y: number) {
  const s = PLACES.map(([, a, b]) => cosine([x, y], [a, b]));
  const bike = s[0];
  return [bike !== null && bike > 1 - 1e-9 && !(x === 4 && y === 3) && "twin", bike !== null && Math.abs(bike) < 1e-9 && "none", bike !== null && bike < -1 + 1e-9 && "opposite", bike !== null && s[1]! > bike && s[1]! > s[2]! && "fee"];
}

export function EmbedLabDeep() {
  const [p, setP] = useState([1, 1]);
  const [won, reach] = useGoals();
  const set = (i: number, v: number) => { const next = p.map((q, k) => (k === i ? v : q)); setP(next); reach(...mapGoals(next[0], next[1])); };
  return (
    <section className="box turn lab" aria-label="Word map lab">
      <div className="head"><span>Where on the map is your word?</span>{count(won, MAP_GOALS)}</div>
      <div className="pad">
        {["first number", "second number"].map((name, i) => (
          <div className="row" key={name}>
            <label><span style={{ minWidth: "8rem" }}>{name}</span><input type="range" min={-8} max={8} value={p[i]} aria-valuetext={String(p[i])} onChange={(e) => set(i, Number(e.target.value))} style={{ width: "min(14rem, 60vw)" }} /></label>
            <b className="mono">{p[i]}</b>
          </div>
        ))}
        <p className="mono" style={{ marginTop: "1rem" }}>your word [{p[0]}, {p[1]}]</p>
        {PLACES.map(([name, a, b]) => {
          const s = cosine(p, [a, b]);
          return <Bar key={name} name={`${name} [${a}, ${b}]`} part={((s ?? -1) + 1) / 2} text={s === null ? "none" : show(s)} strong={name === "bike"} />;
        })}
        <p className="lab-says" aria-live="polite">{cosine(p, [4, 3]) === null ? "The point in the middle has no direction, so it has no similarity." : `The similarity with bike is ${show(cosine(p, [4, 3])!)}. The bars run from -1 (empty) to 1 (full).`}</p>
        <Goals items={MAP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- "Attention": choose what "bank" is looking for ---------- */
export const WORD_LISTS = [["the", 0, 0], ["river", 2, 0], ["savings", 0, 2], ["bank", 1, 1]] as const;
/** The query looks at all four words; the new list is the mix of the word lists. */
export function lookFor(query: readonly number[]) {
  const scores = WORD_LISTS.map(([, a, b]) => query[0] * a + query[1] * b);
  const s = shares(scores);
  const mix = [0, 1].map((k) => WORD_LISTS.reduce((sum, row, i) => sum + s[i] * (row[k + 1] as number), 0));
  return { scores, shares: s, mix };
}
const LOOK_GOALS = [["river", "Make river the word with the largest share."], ["savings", "Make savings the word with the largest share."], ["equal", "Give all four words the same share."], ["sharp", "Give one word at least 0.9 of the share."]] as const;
export function lookGoals(query: readonly number[]) {
  const s = lookFor(query).shares, top = Math.max(...s);
  const only = (i: number) => s[i] === top && s.filter((v) => Math.abs(v - top) < 1e-9).length === 1;
  return [only(1) && "river", only(2) && "savings", s.every((v) => Math.abs(v - 0.25) < 1e-9) && "equal", top >= 0.9 && "sharp"];
}

export function AttendLabDeep() {
  const [q, setQ] = useState([1, 1]);
  const [won, reach] = useGoals();
  const set = (i: number, v: number) => { const next = q.map((p, k) => (k === i ? v : p)); setQ(next); reach(...lookGoals(next)); };
  const r = lookFor(q);
  return (
    <section className="box turn lab" aria-label="Attention query lab">
      <div className="head"><span>What is bank looking for?</span>{count(won, LOOK_GOALS)}</div>
      <div className="pad">
        {["water", "money"].map((name, i) => (
          <div className="row" key={name}>
            <label><span style={{ minWidth: "8rem" }}>query: {name}</span><input type="range" min={-3} max={3} value={q[i]} aria-valuetext={String(q[i])} onChange={(e) => set(i, Number(e.target.value))} style={{ width: "min(14rem, 55vw)" }} /></label>
            <b className="mono">{q[i]}</b>
          </div>
        ))}
        <div style={{ marginTop: "1rem" }}>
          {WORD_LISTS.map(([name, a, b], i) => <Bar key={name} name={`${name} [${a}, ${b}]`} part={r.shares[i]} text={`${show(r.shares[i])} (${r.scores[i]})`} strong={r.shares[i] === Math.max(...r.shares)} />)}
        </div>
        <p className="lab-says" aria-live="polite">The shares are shown with their scores. The new list is ({show(r.mix[0])}, {show(r.mix[1])}): water, money.</p>
        <Goals items={LOOK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- "Transformers": add what came in, then even out ---------- */
/** Adds the change to the list, then makes the mean 0 and the spread 1 (all zeros when both numbers are equal). */
export function addAndEven(cameIn: readonly number[], change: readonly number[]) {
  const added = cameIn.map((v, i) => v + change[i]);
  const mean = added.reduce((a, b) => a + b, 0) / added.length;
  const spread = Math.sqrt(added.reduce((a, b) => a + (b - mean) ** 2, 0) / added.length);
  return { added, mean, spread, result: added.map((v) => (spread ? (v - mean) / spread : 0)) };
}
const NORM_GOALS = [["flip", "Make the first number of the result the bigger one."], ["flat", "Make the two added numbers equal: nothing is left to even out."], ["big", "Make the added numbers 5 or more apart and see the result stay small."]] as const;
export function normGoals(change: readonly number[]) {
  const r = addAndEven([1, 3], change);
  return [r.result[0] > r.result[1] && "flip", r.spread === 0 && "flat", Math.abs(r.added[0] - r.added[1]) >= 5 && "big"];
}

export function NormLabDeep() {
  const [change, setChange] = useState([0, 0]);
  const [won, reach] = useGoals();
  const set = (i: number, v: number) => { const next = change.map((p, k) => (k === i ? v : p)); setChange(next); reach(...normGoals(next)); };
  const r = addAndEven([1, 3], change);
  return (
    <section className="box turn lab" aria-label="Add and even out lab">
      <div className="head"><span>What came in is [1, 3]. Choose the change.</span>{count(won, NORM_GOALS)}</div>
      <div className="pad">
        {["first change", "second change"].map((name, i) => (
          <div className="row" key={name}>
            <label><span style={{ minWidth: "8rem" }}>{name}</span><input type="range" min={-5} max={5} value={change[i]} aria-valuetext={String(change[i])} onChange={(e) => set(i, Number(e.target.value))} style={{ width: "min(14rem, 55vw)" }} /></label>
            <b className="mono">{change[i]}</b>
          </div>
        ))}
        <pre tabIndex={0} className="out" role="region" aria-label="The steps" style={{ marginTop: "1rem", whiteSpace: "pre-wrap" }}>{`added    [${r.added.join(", ")}]\nmean     ${show(r.mean, 1)}\nspread   ${show(r.spread)}\nresult   [${r.result.map((v) => show(v)).join(", ")}]`}</pre>
        <p className="lab-says" aria-live="polite">{r.spread === 0 ? "Both numbers are equal, so the spread is 0 and the result is 0 and 0." : "However large the sum, the result has mean 0 and spread 1."}</p>
        <Goals items={NORM_GOALS} won={won} />
      </div>
    </section>
  );
}
