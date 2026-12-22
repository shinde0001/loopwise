"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the Bash Intermediate module "Processes and jobs". The rules are exported, so they can be tested against real Bash. */

const useWon = () => {
  const [won, setWon] = useState(new Set<string>());
  return [won, (...ids: (string | false)[]) => { const n = ids.filter((x): x is string => !!x && !won.has(x)); if (n.length) setWon(new Set([...won, ...n])); }] as const;
};
function Pick<T extends string>({ label, all, value, set, say = (x) => x }: { label: string; all: readonly T[]; value: T; set: (x: T) => void; say?: (x: T) => string }) {
  return <div className="row shpr-row" role="group" aria-label={label}><span className="shpr-who">{label}</span>{all.map((x) => <button key={x} type="button" className="btn mono" aria-pressed={x === value} onClick={() => set(x)}>{say(x)}</button>)}</div>;
}

/* ---------- signals: what happens to the worker ---------- */
export const SIGNALS = ["TERM", "INT", "KILL"] as const;
export const HANDLERS = ["none", "tidy", "ignore"] as const;
type Signal = (typeof SIGNALS)[number];
type Handler = (typeof HANDLERS)[number];
export function workerScript(signal: Signal, handler: Handler) {
  const trap = handler === "tidy" ? "trap 'rm -f work.lock; echo \"cleaned up\"' EXIT\n" : handler === "ignore" ? "trap '' TERM INT\n" : "";
  return `touch work.lock\n${trap}echo 'started'\nkill -${signal} "$$"\necho 'finished'\nrm -f work.lock`;
}
export function signalSh(signal: Signal, handler: Handler) {
  const number = { TERM: 15, INT: 2, KILL: 9 }[signal];
  const finished = handler === "ignore" && signal !== "KILL";
  const tidied = handler === "tidy" && signal !== "KILL";
  return { screen: ["started", ...(finished ? ["finished"] : []), ...(tidied ? ["cleaned up"] : [])], status: finished ? 0 : 128 + number, lock: !finished && !tidied };
}
const SIGNAL_GOALS = [["tidy", "Stop the worker so that no lock file stays behind."], ["deaf", "Let the worker carry on after a signal."], ["force", "End a worker that ignores signals."]] as const;
export function SignalLabSh() {
  const [s, setS] = useState({ signal: "TERM" as Signal, handler: "none" as Handler });
  const [won, win] = useWon();
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part };
    setS(next);
    const r = signalSh(next.signal, next.handler);
    win(r.status > 128 && !r.lock && "tidy", r.status === 0 && "deaf", next.handler === "ignore" && r.status === 137 && "force");
  };
  const r = signalSh(s.signal, s.handler);
  return (
    <section className="box turn lab" aria-label="Send a signal">
      <div className="head"><span>Send a signal</span>{count(won, SIGNAL_GOALS)}</div>
      <div className="pad">
        <Pick label="The worker" all={HANDLERS} value={s.handler} set={(handler) => change({ handler })} say={(h) => ({ none: "no trap", tidy: "trap on EXIT", ignore: "ignores TERM and INT" })[h]} />
        <Pick label="The signal" all={SIGNALS} value={s.signal} set={(signal) => change({ signal })} />
        <pre tabIndex={0} className="codeview"><code>{workerScript(s.signal, s.handler)}</code></pre>
        <pre className="out" aria-live="polite">{`${r.screen.join("\n")}\n\nexit status: ${r.status}\nwork.lock: ${r.lock ? "still there" : "gone"}`}</pre>
        <Goals items={SIGNAL_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- wait: which failures do you hear about? ---------- */
export const BRANCHES = ["Main", "Harbour", "Hill"] as const;
export const WAITS = ["plain", "last", "each"] as const;
type Wait = (typeof WAITS)[number];
const WAIT_CODE: Record<Wait, string> = { plain: 'wait\necho "status: $?"', last: 'wait "$!"\necho "status: $?"', each: 'for i in "${!pids[@]}"; do\n  wait "${pids[i]}" || echo "${names[i]} failed"\ndone' };
export function waitScript(down: readonly boolean[], way: Wait) {
  return `names=(${BRANCHES.join(" ")})\npids=()\nfor code in ${down.map((d) => (d ? 1 : 0)).join(" ")}; do\n  (exit "$code") &\n  pids+=($!)\ndone\n${WAIT_CODE[way]}`;
}
export function waitSh(down: readonly boolean[], way: Wait): string[] {
  if (way === "plain") return ["status: 0"];
  if (way === "last") return [`status: ${down[down.length - 1] ? 1 : 0}`];
  return BRANCHES.filter((_, i) => down[i]).map((b) => `${b} failed`);
}
const WAIT_GOALS = [["hidden", "Make a branch fail so that the script reports status 0."], ["lucky", "Let the script hear about one failure with wait \"$!\"."], ["all", "Get two failed branches named."]] as const;
export function WaitLabSh() {
  const [down, setDown] = useState([false, false, false]);
  const [way, setWay] = useState<Wait>("plain");
  const [won, win] = useWon();
  const check = (d: boolean[], w: Wait) => {
    const out = waitSh(d, w);
    win(w !== "each" && d.some(Boolean) && out[0] === "status: 0" && "hidden", w === "last" && out[0] === "status: 1" && "lucky", w === "each" && out.length >= 2 && "all");
  };
  const out = waitSh(down, way);
  return (
    <section className="box turn lab" aria-label="Which failure do you hear about">
      <div className="head"><span>Which failure do you hear about?</span>{count(won, WAIT_GOALS)}</div>
      <div className="pad">
        <div className="row shpr-row" role="group" aria-label="Branches that are down"><span className="shpr-who">Down</span>{BRANCHES.map((b, i) => <button key={b} type="button" className="btn" aria-pressed={down[i]} onClick={() => { const d = down.map((x, j) => (j === i ? !x : x)); setDown(d); check(d, way); }}>{b}</button>)}</div>
        <Pick label="Wait with" all={WAITS} value={way} set={(w) => { setWay(w); check(down, w); }} say={(w) => ({ plain: "wait", last: 'wait "$!"', each: "each PID" })[w]} />
        <pre tabIndex={0} className="codeview"><code>{waitScript(down, way)}</code></pre>
        <pre className="out" aria-live="polite">{out.length ? out.join("\n") : "(nothing: no job failed)"}</pre>
        <Goals items={WAIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- redirections: where do the two lines end up? ---------- */
export const ROUTES = ["", "> log", "2> log", "> log 2>&1", "2>&1 > log", "&> log", "2>/dev/null", ">/dev/null 2>&1", "2>&1 | tee log"] as const;
export function routeSh(route: (typeof ROUTES)[number]): { screen: string[]; file: string[] } {
  const both = ["good", "bad"];
  switch (route) {
    case "": return { screen: both, file: [] };
    case "> log": return { screen: ["bad"], file: ["good"] };
    case "2> log": return { screen: ["good"], file: ["bad"] };
    case "> log 2>&1": case "&> log": return { screen: [], file: both };
    case "2>&1 > log": return { screen: ["bad"], file: ["good"] };
    case "2>/dev/null": return { screen: ["good"], file: [] };
    case ">/dev/null 2>&1": return { screen: [], file: [] };
    case "2>&1 | tee log": return { screen: both, file: both };
  }
}
const ROUTE_GOALS = [["all-file", "Get both lines into the file and nothing on the screen."], ["twice", "See both lines and keep both."], ["only-bad", "Keep only the error in the file, and see the good line."], ["silent", "Make both lines disappear for good."]] as const;
export function RouteLabSh() {
  const [route, setRoute] = useState<(typeof ROUTES)[number]>("");
  const [won, win] = useWon();
  const set = (r: (typeof ROUTES)[number]) => {
    setRoute(r);
    const { screen, file } = routeSh(r), s = screen.join(), f = file.join();
    win(!s && f === "good,bad" && "all-file", s === "good,bad" && f === "good,bad" && "twice", s === "good" && f === "bad" && "only-bad", !s && !f && "silent");
  };
  const { screen, file } = routeSh(route);
  return (
    <section className="box turn lab" aria-label="Route the two streams">
      <div className="head"><span>Route the two streams</span>{count(won, ROUTE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in"><code>talk</code> prints <code>good</code> to standard output and <code>bad</code> to standard error.</p>
        <Pick label="After talk" all={ROUTES} value={route} set={set} say={(r) => r || "nothing"} />
        <p className="mono sh-line">talk {route}</p>
        <div className="two-places" aria-live="polite"><div><b>Screen</b><pre className="out">{screen.join("\n") || "(empty)"}</pre></div><div><b>File log</b><pre className="out">{file.join("\n") || (route.includes("log") ? "(empty)" : "(no file)")}</pre></div></div>
        <Goals items={ROUTE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- xargs: what does each run receive? ---------- */
export const NAMES = ["a.tmp", "my scan.tmp", "b.tmp"] as const;
export const SPLITS = ["plain", "-0"] as const;
export const SIZES = ["all", "-n 1", "-n 2"] as const;
/** The arguments of every run of the command. */
export function batchSh(split: (typeof SPLITS)[number], size: (typeof SIZES)[number]): string[][] {
  const words = split === "-0" ? [...NAMES] : NAMES.join("\n").split(/\s+/);
  const n = size === "all" ? words.length : Number(size.slice(3));
  return Array.from({ length: Math.ceil(words.length / n) }, (_, i) => words.slice(i * n, (i + 1) * n));
}
const BATCH_GOALS = [["broken", "Make xargs break a name apart."], ["one", "Start one run for each file, with every name whole."], ["pair", "Get two whole names into the first run."]] as const;
export function BatchLabSh() {
  const [s, setS] = useState({ split: "plain" as (typeof SPLITS)[number], size: "all" as (typeof SIZES)[number] });
  const [won, win] = useWon();
  const change = (part: Partial<typeof s>) => {
    const next = { ...s, ...part };
    setS(next);
    win(next.split === "plain" && "broken", next.split === "-0" && next.size === "-n 1" && "one", next.split === "-0" && next.size === "-n 2" && "pair");
  };
  const runs = batchSh(s.split, s.size);
  return (
    <section className="box turn lab" aria-label="What does rm receive">
      <div className="head"><span>What does rm receive?</span>{count(won, BATCH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Three files: {NAMES.map((n) => <code key={n} style={{ marginRight: "0.5em" }}>{n}</code>)}</p>
        <Pick label="Cut at" all={SPLITS} value={s.split} set={(split) => change({ split })} say={(x) => (x === "plain" ? "spaces and new lines" : "NUL only (-0)")} />
        <Pick label="Per run" all={SIZES} value={s.size} set={(size) => change({ size })} say={(x) => (x === "all" ? "as many as fit" : x)} />
        <p className="mono sh-line">{s.split === "-0" ? "printf '%s\\0'" : "printf '%s\\n'"} a.tmp &apos;my scan.tmp&apos; b.tmp | xargs{s.split === "-0" ? " -0" : ""}{s.size === "all" ? "" : ` ${s.size}`} rm</p>
        <pre className="out" aria-live="polite">{runs.map((r, i) => `run ${i + 1}: rm ${r.map((a) => `[${a}]`).join(" ")}`).join("\n")}</pre>
        <Goals items={BATCH_GOALS} won={won} />
      </div>
    </section>
  );
}
