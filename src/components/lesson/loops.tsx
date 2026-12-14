"use client";
import { useEffect, useRef, useState } from "react";
import { Flap } from "../Flap";

const ASKED = 5, IN_THE_BOX = 400;

/** The cold open: a machine with an endless loop. Only the student can stop it. */
export function Runaway() {
  const [paid, setPaid] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const empty = paid >= IN_THE_BOX;
  const over = paid > ASKED;
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.5 });
    o.observe(box.current!);
    return () => o.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || stopped || empty) return;
    const t = setInterval(() => setPaid((n) => n + 1), 480);
    return () => clearInterval(t);
  }, [seen, stopped, empty]);

  const words = empty ? `All ${IN_THE_BOX} notes are gone. The machine stops only because its box is empty.`
    : stopped ? (over ? `You cut the power at ${paid} notes. The customer asked for ${ASKED}.` : "You cut the power before anything went wrong. Switch it on again and let it run a little longer.")
    : over ? `The customer asked for ${ASKED}. The machine does not stop.`
    : "The machine counts out the notes.";
  return (
    <div className="runaway wide" ref={box} role="group" aria-label="A cash machine that pays out notes">
      <div className="readout">
        <div><p>Station Road, at night</p><div className="flaps" aria-hidden><Flap text="0" /><Flap text="2" /><span className="colon">:</span><Flap text="1" /><Flap text="4" /></div></div>
        <div><p>Notes asked for</p><div className="flaps" aria-hidden><Flap text={String(ASKED)} /></div></div>
        <div><p>Notes paid out</p><div className={`flaps paid${over ? " over" : ""}`} aria-hidden>{[...String(paid).padStart(3, " ")].map((c, i) => <Flap key={i} text={c} />)}</div></div>
      </div>
      <div className="act">
        <p aria-live={over || stopped ? "polite" : "off"}>{words}</p>
        {stopped || empty
          ? <button type="button" className="btn" onClick={() => { setPaid(0); setStopped(false); }}>Switch it on again</button>
          : <button type="button" className="btn main" onClick={() => setStopped(true)}>Cut the power</button>}
      </div>
    </div>
  );
}

export function Parts() {
  return (
    <div className="parts">
      <div><code>int i = 1</code><p><b>Start.</b> Runs once, before anything else.</p></div>
      <div><code>i &lt;= 5</code><p><b>Test.</b> Asked before every round: may I go on?</p></div>
      <div><code>i++</code><p><b>Change.</b> Runs after every round.</p></div>
    </div>
  );
}

const MAX = 40;
type Sim = ReturnType<typeof simulate>;
/** Runs the loop described by the controls, for at most 40 rounds. Exported so it can be tested. */
export function simulate(start: number, op: string, limit: number, change: number) {
  const test = (i: number) => ({ "<": i < limit, "<=": i <= limit, ">": i > limit, ">=": i >= limit })[op] ?? false;
  const values: number[] = [];
  let i = start;
  while (test(i) && values.length < MAX) { values.push(i); i += change; }
  const away = op.startsWith("<") ? change <= 0 : change >= 0;
  return { values, last: i, /** Cut off after 40 rounds. */ cut: test(i), /** i never comes closer to the limit. */ endless: test(i) && away };
}

const GOALS = [
  ["four", "Pay exactly 4 notes."],
  ["again", "Pay exactly 4 notes again, but with other settings."],
  ["none", "Pay nothing at all."],
  ["down", "Count down instead of up."],
  ["endless", "Build the bug from tonight: a loop that never stops."],
] as const;
export type Won = Partial<Record<(typeof GOALS)[number][0], string>>;
/** Which goals do these settings reach? Goals that were reached before stay reached. */
export function reached(won: Won, settings: string, r: Sim): Won {
  const next = { ...won };
  if (!r.cut && r.values.length === 4) {
    if (!next.four) next.four = settings;
    else if (next.four !== settings) next.again ??= settings;
  }
  if (!r.values.length) next.none ??= settings;
  if (!r.cut && r.values.length > 1 && r.values[1] < r.values[0]) next.down ??= settings;
  if (r.endless) next.endless ??= settings;
  return next;
}

export function LoopLab() {
  const [s, setS] = useState({ start: "1", op: "<=", limit: "5", change: "1" });
  const [won, setWon] = useState<Won>({});
  const run = (x: typeof s) => ([x.start, x.limit, x.change].some((v) => !/^-?\d+$/.test(v)) ? null : simulate(Number(x.start), x.op, Number(x.limit), Number(x.change)));
  const r = run(s);
  const set = (part: Partial<typeof s>) => {
    const next = { ...s, ...part };
    setS(next);
    const result = run(next);
    if (result) setWon((w) => reached(w, JSON.stringify(next), result));
  };
  const n = r?.values.length ?? 0;
  return (
    <section className="box turn lab" aria-label="Loop lab">
      <div className="head"><span>Loop lab</span><small className="muted">{Object.keys(won).length} of {GOALS.length} goals reached</small></div>
      <div className="pad">
        <div className="line">
          <span>for (int i =</span>
          <input type="number" aria-label="Start value" value={s.start} onChange={(e) => set({ start: e.target.value })} />
          <span>; i</span>
          <select aria-label="Comparison" value={s.op} onChange={(e) => set({ op: e.target.value })}>{["<", "<=", ">", ">="].map((o) => <option key={o}>{o}</option>)}</select>
          <input type="number" aria-label="Limit" value={s.limit} onChange={(e) => set({ limit: e.target.value })} />
          <span>; i = i +</span>
          <input type="number" aria-label="Change per round" value={s.change} onChange={(e) => set({ change: e.target.value })} />
          <span>)</span>
        </div>
        <div className="notes" aria-hidden>{r?.values.map((v, i) => <Flap key={i} text={String(v)} delay={i * 45} />)}</div>
        <p className="lab-says" aria-live="polite">
          {!r ? "Put a whole number in every box."
            : r.endless ? `${MAX} notes, and it goes on. ${Number(s.change) === 0 ? "i never changes" : "i moves away from the limit"}, so the test stays true.`
            : r.cut ? `${MAX} notes, and the test is still true. This loop does end, but only after many more rounds.`
            : n === 0 ? `No notes. The first test, ${s.start} ${s.op} ${s.limit}, is already false.`
            : `${n} ${n === 1 ? "note" : "notes"}. The loop ended when i became ${r.last}, because ${r.last} ${s.op} ${s.limit} is false.`}
        </p>
        <ul className="goals-list">{GOALS.map(([id, say]) => <li key={id} className={won[id] ? "won" : ""}>{say}{won[id] && <span className="sr"> Reached.</span>}</li>)}</ul>
      </div>
    </section>
  );
}

const TOUR = [
  { at: "start", i: "1", say: "Start: i is created and becomes 1. This happens only once." },
  { at: "test", i: "1", say: "Test: is 1 <= 2? Yes, so the body may run." },
  { at: "body", i: "1", say: "Body: the machine pays note 1." },
  { at: "change", i: "2", say: "Change: i becomes 2. Then back to the test, not to the start." },
  { at: "test", i: "2", say: "Test: is 2 <= 2? Yes." },
  { at: "body", i: "2", say: "Body: the machine pays note 2." },
  { at: "change", i: "3", say: "Change: i becomes 3." },
  { at: "test", i: "3", say: "Test: is 3 <= 2? No." },
  { at: "end", i: "", say: "The loop is over, and i is gone. The program goes on with the line after the loop." },
];

export function LoopMap() {
  const [n, setN] = useState(0);
  const on = TOUR[n].at;
  const box = (id: string, x: number, y: number, title: string, sub: string) => (
    <g className={on === id ? "on" : ""}><rect x={x} y={y} width="150" height="58" rx="4" /><text x={x + 75} y={y + 25}>{title}</text><text className="sub" x={x + 75} y={y + 45}>{sub}</text></g>
  );
  return (
    <section className="box loopmap" aria-label="The path through a for loop">
      <div className="head"><code>for (int i = 1; i &lt;= 2; i++)</code><span className="i-now" aria-hidden>i <Flap text={TOUR[n].i} /></span></div>
      <div className="pad">
        <svg viewBox="0 0 560 260" role="img" aria-label="Start leads to Test. If true, Body, then Change, then back to Test. If false, the loop ends.">
          <defs><marker id="tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" style={{ fill: "var(--soft)", stroke: "none" }} /></marker></defs>
          <path d="M160 49H200" markerEnd="url(#tip)" /><path d="M355 49H395" markerEnd="url(#tip)" /><text className="tag" x="375" y="38">true</text>
          <path d="M475 80V124" markerEnd="url(#tip)" /><path d="M400 157H282Q240 157 240 115V84" markerEnd="url(#tip)" />
          <path d="M315 80V194" markerEnd="url(#tip)" /><text className="tag" x="341" y="112">false</text>
          {box("start", 8, 20, "Start", "int i = 1")}{box("test", 202, 20, "Test", "i <= 2")}{box("body", 400, 20, "Body", "pay a note")}{box("change", 400, 128, "Change", "i++")}{box("end", 240, 198, "After the loop", "go on")}
        </svg>
        <p className="lab-says" aria-live="polite">{TOUR[n].say}</p>
        <div className="row"><button type="button" className="btn" disabled={!n} onClick={() => setN(n - 1)}>Back</button><button type="button" className="btn main" onClick={() => setN((n + 1) % TOUR.length)}>{n === TOUR.length - 1 ? "Start again" : "Next"}</button></div>
      </div>
    </section>
  );
}
