"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the modules "Scripts that run alone", "Logs and monitoring" and "Backups" (Bash Advanced). The rules are exported, so they can be tested. */

/* ---------- Missed nights: cron forgets, a persistent timer catches up once ---------- */
export const NIGHTS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
/** What happens to a daily 02:30 job. `off[i]` means the computer is off at 02:30 of night i. Off nights in a row are one long pause; the computer starts again at 07:00 on the morning of the last one. */
export function missedRuns(off: readonly boolean[]) {
  const cron: string[] = [], timer: string[] = [];
  off.forEach((o, i) => {
    if (!o) { cron.push(`${NIGHTS[i]} 02:30`); timer.push(`${NIGHTS[i]} 02:30`); return; }
    if (i === off.length - 1 || !off[i + 1]) timer.push(`${NIGHTS[i]} 07:00 (catch-up)`);
  });
  return { cron, timer };
}
const MISSED_GOALS = [["two", "Make cron miss two nights."], ["three", "Switch off three nights in a row, and count the catch-ups."], ["pauses", "Make the timer catch up three times in one week."]] as const;
export function missedGoals(off: readonly boolean[]) {
  const { cron, timer } = missedRuns(off);
  const row = off.some((_, i) => i >= 2 && off[i] && off[i - 1] && off[i - 2]);
  return [7 - cron.length === 2 && "two", row && "three", timer.length - cron.length === 3 && "pauses"].filter((x): x is string => !!x);
}
export function MissedLabSh() {
  const [off, setOff] = useState<boolean[]>([false, false, false, false, false, false, true]);
  const [won, setWon] = useState(new Set<string>());
  const { cron, timer } = missedRuns(off);
  const flip = (i: number) => {
    const next = off.map((o, k) => (k === i ? !o : o));
    setOff(next);
    const goal = missedGoals(next);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="The nights the computer was off">
      <div className="head"><span>The nights the computer was off</span>{count(won, MISSED_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The backup is due every night at 02:30. Switch nights off. Off nights in a row mean that the computer stayed off in between; it starts again at 07:00 on the morning of the last one.</p>
        <div className="row" role="group" aria-label="Nights of the week">{NIGHTS.map((n, i) => <button key={n} type="button" className="btn" aria-pressed={off[i]} onClick={() => flip(i)}>{n}: {off[i] ? "off" : "on"}</button>)}</div>
        <div className="two-places" style={{ marginTop: "0.8rem" }}>
          <div><p className="small">cron: {cron.length} runs</p><pre tabIndex={0} className="out" aria-label="Runs with cron">{cron.join("\n") || "no run at all"}</pre></div>
          <div><p className="small">timer with Persistent=true: {timer.length} runs</p><pre tabIndex={0} className="out" aria-label="Runs with a persistent timer">{timer.join("\n") || "no run at all"}</pre></div>
        </div>
        <p className="lab-says" aria-live="polite">{cron.length === 7 ? "Every night on: both run seven times." : `cron lost ${7 - cron.length} ${7 - cron.length === 1 ? "night" : "nights"}. The timer caught up ${timer.length - cron.length} ${timer.length - cron.length === 1 ? "time" : "times"}: once after each pause, however long it was.`}</p>
        <Goals items={MISSED_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Overlap: starts every 30 minutes, a job of some length, and a lock ---------- */
export const STARTS = [0, 30, 60, 90] as const;
export const LOCK_MODES = ["no lock", "flock -n", "flock -w 15m"] as const;
export interface Start { at: number; begin?: number; end?: number; say: string }
export const clock = (m: number) => `${String(2 + Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** One night of starts. In this model, runs that wait take their turn in the order they came. */
export function overlap(minutes: number, mode: number): Start[] {
  let freeAt = -1;
  const out: Start[] = STARTS.map((at) => {
    if (mode === 0) return { at, begin: at, end: at + minutes, say: "" };
    if (at >= freeAt) { freeAt = at + minutes; return { at, begin: at, end: freeAt, say: "" }; }
    if (mode === 2 && freeAt - at <= 15) { const begin = freeAt; freeAt = begin + minutes; return { at, begin, end: freeAt, say: `waited ${begin - at} min, ` }; }
    return { at, say: mode === 2 ? "waited 15 min, gave up" : "refused at once" };
  });
  return out.map((s) => {
    if (s.begin === undefined) return s;
    const both = out.filter((o) => o !== s && o.begin !== undefined && o.begin < s.end! && s.begin! < o.end!).length;
    return { ...s, say: `${s.say}ran ${clock(s.begin)} to ${clock(s.end!)}${both ? ", AT THE SAME TIME as another run" : ""}` };
  });
}
const OVERLAP_GOALS = [["clash", "Make two runs work at the same time."], ["refused", "Get a start refused, with no run at the same time as another."], ["waited", "Make a start wait and then run."], ["gaveup", "Make a start wait and give up."]] as const;
export function overlapGoals(minutes: number, mode: number) {
  const s = overlap(minutes, mode), clash = s.some((x) => x.say.includes("SAME"));
  return [clash && "clash", !clash && s.some((x) => x.say === "refused at once") && "refused", s.some((x) => x.say.startsWith("waited") && x.begin !== undefined) && "waited", s.some((x) => x.say.includes("gave up")) && "gaveup"].filter((x): x is string => !!x);
}
export function OverlapLabSh() {
  const [minutes, setMinutes] = useState(40);
  const [mode, setMode] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const starts = overlap(minutes, mode);
  const change = (m: number, k: number) => {
    setMinutes(m); setMode(k);
    const goal = overlapGoals(m, k);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Starts every half hour">
      <div className="head"><span>Starts every half hour</span>{count(won, OVERLAP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The job starts at 02:00, 02:30, 03:00 and 03:30. Choose how long one run takes, and how it asks for the lock.</p>
        <div className="tabs" role="group" aria-label="Length of one run">{[20, 40, 70].map((m) => <button key={m} type="button" aria-pressed={m === minutes} onClick={() => change(m, mode)}>{m} minutes</button>)}</div>
        <div className="tabs" role="group" aria-label="Lock" style={{ marginTop: "0.5rem" }}>{LOCK_MODES.map((l, k) => <button key={l} type="button" className="mono" aria-pressed={k === mode} onClick={() => change(minutes, k)}>{l}</button>)}</div>
        <pre tabIndex={0} className="out" aria-label="What each start did" aria-live="polite" style={{ marginTop: "0.8rem" }}>{starts.map((s) => `${clock(s.at)} start: ${s.say}`).join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{starts.some((s) => s.say.includes("SAME")) ? "Two runs write at once. Nobody knows what the archive holds." : "Never two at once. Every start either ran alone, waited or stepped aside."}</p>
        <Goals items={OVERLAP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Rotation: tonight's log and a few older ones ---------- */
export type Logs = Record<string, string[]>;
/** Moves job.log to job.log.1, job.log.1 to job.log.2 and so on, oldest first; the file beyond `keep` is dropped. A new, empty job.log starts. */
export function rotateLogs(logs: Logs, keep: number): Logs {
  const out: Logs = { ...logs };
  delete out[`job.log.${keep}`];
  for (let i = keep - 1; i >= 0; i--) {
    const from = i === 0 ? "job.log" : `job.log.${i}`;
    if (from in out) { out[`job.log.${i + 1}`] = out[from]; delete out[from]; }
  }
  out["job.log"] = [];
  return out;
}
/** The same rotation as a Bash function, for the test against real Bash. */
export const rotateScript = (keep: number) => ["rotate() {", `  rm -f job.log.${keep}`, ...Array.from({ length: keep }, (_, k) => keep - 1 - k).map((i) => `  if [[ -f ${i ? `job.log.${i}` : "job.log"} ]]; then mv ${i ? `job.log.${i}` : "job.log"} job.log.${i + 1}; fi`), "  : > job.log", "}"].join("\n");
export const logNames = (logs: Logs) => Object.keys(logs).sort((a, b) => a.length - b.length || a.localeCompare(b));
const ROTATE_GOALS = [["three", "Have three old logs at the same time."], ["lost", "Make night 1 disappear for good."], ["empty", "Rotate twice without a night in between, and find an empty old log."]] as const;
export function RotateLabSh() {
  const [keep, setKeep] = useState(3);
  const [logs, setLogs] = useState<Logs>({ "job.log": [] });
  const [night, setNight] = useState(1);
  const [won, setWon] = useState(new Set<string>());
  const [say, setSay] = useState("Let a night pass, then rotate.");
  const reach = (l: Logs) => {
    const all = Object.values(l).flat(), old = logNames(l).filter((n) => n !== "job.log");
    const goal = [old.length === 3 && "three", night > 1 && !all.includes("night 1") && "lost", old.some((n) => !l[n].length) && "empty"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const pass = () => { const l = { ...logs, "job.log": [...(logs["job.log"] ?? []), `night ${night}`] }; setLogs(l); setNight(night + 1); setSay(`Night ${night} wrote its line into job.log.`); reach(l); };
  const turn = () => { const gone = logs[`job.log.${keep}`]; const l = rotateLogs(logs, keep); setLogs(l); setSay(gone ? `Rotated. The oldest log (${gone.join(", ") || "empty"}) was removed.` : "Rotated. Every log moved one place back."); reach(l); };
  const reset = (k: number) => { setKeep(k); setLogs({ "job.log": [] }); setNight(1); setSay("Let a night pass, then rotate."); };
  return (
    <section className="box turn lab" aria-label="Rotating a log">
      <div className="head"><span>Rotating a log</span>{count(won, ROTATE_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="How many old logs to keep">{[2, 3].map((k) => <button key={k} type="button" aria-pressed={k === keep} onClick={() => reset(k)}>keep {k}</button>)}</div>
        <div className="row" style={{ marginTop: "0.8rem" }}><button type="button" className="btn" onClick={pass}>A night passes</button><button type="button" className="btn" onClick={turn}>Rotate</button></div>
        <pre tabIndex={0} className="out" aria-label="The log files" style={{ marginTop: "0.8rem" }}>{logNames(logs).map((n) => `${n.padEnd(10)} ${logs[n].join(", ") || "(empty)"}`).join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{say}</p>
        <Goals items={ROTATE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Alerts: every bad night, or only on a change ---------- */
export const ALERT_RULES = ["every bad night", "on a change"] as const;
/** The alerts sent for these nights (true = the backup failed), starting after a good night. */
export function alertsFor(bad: readonly boolean[], rule: number) {
  const out: string[] = [];
  bad.forEach((b, i) => {
    const before = i > 0 && bad[i - 1];
    if (rule === 0 ? b : b !== before) out.push(`night ${i + 1}: ${b ? "the backup failed" : "the backup works again"}`);
  });
  return out;
}
const ALERT_GOALS = [["flood", "Send at least six alerts in ten nights."], ["two", "Have five or more bad nights, and send only two alerts."], ["quiet", "Have bad nights, and still no alert about working again."]] as const;
export function alertGoals(bad: readonly boolean[], rule: number) {
  const sent = alertsFor(bad, rule), bads = bad.filter(Boolean).length;
  return [sent.length >= 6 && "flood", rule === 1 && bads >= 5 && sent.length === 2 && "two", rule === 1 && bads > 0 && !sent.some((s) => s.includes("again")) && "quiet"].filter((x): x is string => !!x);
}
export function AlertLabSh() {
  const [bad, setBad] = useState<boolean[]>([false, false, true, true, true, true, true, true, true, false]);
  const [rule, setRule] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const sent = alertsFor(bad, rule);
  const change = (b: boolean[], r: number) => {
    setBad(b); setRule(r);
    const goal = alertGoals(b, r);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="When to send an alert">
      <div className="head"><span>When to send an alert</span>{count(won, ALERT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Ten nights of the backup. Press a night to make it good or bad, then choose the rule.</p>
        <div className="row" role="group" aria-label="Nights">{bad.map((b, i) => <button key={i} type="button" className="btn" aria-pressed={b} onClick={() => change(bad.map((x, k) => (k === i ? !x : x)), rule)}>{i + 1}: {b ? "bad" : "good"}</button>)}</div>
        <div className="tabs" role="group" aria-label="Rule" style={{ marginTop: "0.8rem" }}>{ALERT_RULES.map((r, k) => <button key={r} type="button" aria-pressed={k === rule} onClick={() => change(bad, k)}>{r}</button>)}</div>
        <pre tabIndex={0} className="out" aria-label="Alerts sent" style={{ marginTop: "0.8rem" }}>{sent.join("\n") || "no alert"}</pre>
        <p className="lab-says" aria-live="polite">{`${sent.length} ${sent.length === 1 ? "alert" : "alerts"} for ${bad.filter(Boolean).length} bad ${bad.filter(Boolean).length === 1 ? "night" : "nights"}.`}{rule === 0 && sent.length > 3 ? " Would you still read the fifth one?" : ""}</p>
        <Goals items={ALERT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Context: the lines around an error, as grep -n -B -A prints them ---------- */
export const CONTEXT_LOG = [
  "10:29:58 INFO  branch=station event=read",
  "10:29:59 WARN  branch=station disk=97%",
  "10:30:00 ERROR branch=station event=copy error=disk-full",
  "10:30:01 INFO  branch=hill event=read",
  "10:30:02 INFO  branch=river event=read",
  "10:30:03 WARN  branch=station disk=99%",
  "10:30:04 ERROR branch=station event=copy error=disk-full",
  "10:30:05 INFO  branch=centre event=read",
  "10:30:06 INFO  branch=hill event=read",
  "10:30:07 INFO  branch=river event=read",
] as const;
/** What `grep -n -B before -A after ERROR` prints: `n:` for a match, `n-` for a neighbour, `--` between groups that do not touch. */
export function grepContext(lines: readonly string[], before: number, after: number, word = "ERROR") {
  const show = new Set<number>(), hit = lines.map((l) => l.includes(word));
  hit.forEach((h, i) => { if (h) for (let k = Math.max(0, i - before); k <= Math.min(lines.length - 1, i + after); k++) show.add(k); });
  const out: string[] = [];
  let last = -1;
  [...show].sort((a, b) => a - b).forEach((i) => {
    if (last >= 0 && i > last + 1) out.push("--");
    out.push(`${i + 1}${hit[i] ? ":" : "-"}${lines[i]}`);
    last = i;
  });
  return out;
}
const CONTEXT_GOALS = [["why", "Show the warning that came just before each error."], ["split", "Make grep print the separator --."], ["joined", "Show both errors in one group, without a separator."]] as const;
export function contextGoals(before: number, after: number) {
  const out = grepContext(CONTEXT_LOG, before, after);
  return [before >= 1 && "why", out.includes("--") && "split", before + after >= 3 && !out.includes("--") && "joined"].filter((x): x is string => !!x);
}
export function ContextLabSh() {
  const [before, setBefore] = useState(0);
  const [after, setAfter] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const out = grepContext(CONTEXT_LOG, before, after);
  const change = (b: number, a: number) => {
    setBefore(b); setAfter(a);
    const goal = contextGoals(b, a);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Lines around an error">
      <div className="head"><span>Lines around an error</span>{count(won, CONTEXT_GOALS)}</div>
      <div className="pad">
        <div className="row">
          <label>-B (before)<select value={before} onChange={(e) => change(Number(e.target.value), after)}>{[0, 1, 2, 3].map((n) => <option key={n}>{n}</option>)}</select></label>
          <label>-A (after)<select value={after} onChange={(e) => change(before, Number(e.target.value))}>{[0, 1, 2, 3].map((n) => <option key={n}>{n}</option>)}</select></label>
        </div>
        <pre tabIndex={0} className="codeview" style={{ marginTop: "0.8rem" }}><code>{`  grep -n -B ${before} -A ${after} ERROR station.log`}</code></pre>
        <pre tabIndex={0} className="out" aria-label="What grep prints" aria-live="polite">{out.join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{`${out.filter((l) => l !== "--").length} of ${CONTEXT_LOG.length} lines shown. `}{out.includes("--") ? "The two groups do not touch, so grep puts -- between them." : before + after > 0 ? "The groups touch, so grep prints them as one." : "Only the matches. Why did they happen?"}</p>
        <Goals items={CONTEXT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Report: count one day's log by hour, branch or level ---------- */
export const REPORT_LOG = [
  "09:02 INFO  branch=hill event=loan", "09:05 INFO  branch=river event=loan", "09:07 ERROR branch=hill event=scan", "09:40 INFO  branch=centre event=loan",
  "10:12 INFO  branch=hill event=loan", "10:15 ERROR branch=station event=copy", "10:31 ERROR branch=station event=copy", "10:48 INFO  branch=centre event=loan",
  "11:03 INFO  branch=river event=loan", "11:47 WARN  branch=hill event=slow", "12:26 INFO  branch=centre event=loan", "12:30 INFO  branch=centre event=loan",
] as const;
export const REPORT_GROUPS = ["hour", "branch", "level"] as const;
/** The awk program that the lab shows, for one grouping and filter. */
export const reportAwk = (group: number, errors: boolean) => `${errors ? '$2 == "ERROR" ' : ""}{ n[${["substr($1, 1, 2)", "substr($3, 8)", "$2"][group]}]++ } END { for (k in n) print k, n[k] }`;
/** The same counts in TypeScript, sorted like `sort` in the C locale. */
export function reportCounts(group: number, errors: boolean) {
  const n = new Map<string, number>();
  for (const line of REPORT_LOG) {
    const f = line.split(/\s+/);
    if (errors && f[1] !== "ERROR") continue;
    const key = [f[0].slice(0, 2), f[2].slice(7), f[1]][group];
    n.set(key, (n.get(key) ?? 0) + 1);
  }
  return [...n].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
}
const REPORT_GOALS = [["busy", "Find the busiest hour of the day."], ["worst", "Find the branch with the most errors."], ["levels", "Count the lines of each level."]] as const;
export function ReportLabSh() {
  const [group, setGroup] = useState(0);
  const [errors, setErrors] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const rows = reportCounts(group, errors);
  const top = Math.max(...rows.map(([, c]) => c));
  const change = (g: number, e: boolean) => {
    setGroup(g); setErrors(e);
    const goal = [g === 0 && !e && "busy", g === 1 && e && "worst", g === 2 && !e && "levels"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Count by group">
      <div className="head"><span>Count by group</span>{count(won, REPORT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Twelve lines of one day. Choose what to count by, and whether to count only errors.</p>
        <div className="tabs" role="group" aria-label="Group by">{REPORT_GROUPS.map((g, i) => <button key={g} type="button" aria-pressed={i === group} onClick={() => change(i, errors)}>by {g}</button>)}</div>
        <label style={{ display: "block", marginTop: "0.5rem" }}><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={errors} onChange={() => change(group, !errors)} /> only ERROR lines</label>
        <pre tabIndex={0} className="codeview" style={{ marginTop: "0.8rem" }}><code>{`  awk '${reportAwk(group, errors)}' day.log | sort`}</code></pre>
        <pre tabIndex={0} className="out" aria-label="The counts">{rows.map(([k, c]) => `${k.padEnd(8)} ${String(c).padStart(2)} ${"#".repeat(c)}`).join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{`Largest: ${rows.filter(([, c]) => c === top).map(([k]) => k).join(" and ")} with ${top}.`}</p>
        <Goals items={REPORT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Limits: alert at 90, all clear below a second limit ---------- */
export const READINGS = [86, 89, 91, 89, 90, 88, 92, 89, 91, 87, 84, 82, 79, 76] as const;
/** The messages of a check that alerts at `upper` or more and gives the all clear below `lower`. */
export function limitMessages(readings: readonly number[], upper: number, lower: number) {
  let high = false;
  const out: string[] = [];
  readings.forEach((use, i) => {
    if (use >= upper && !high) { high = true; out.push(`reading ${i + 1}: ALERT ${use}%`); }
    else if (use < lower && high) { high = false; out.push(`reading ${i + 1}: ok again ${use}%`); }
  });
  return out;
}
const LIMIT_GOALS = [["flap", "Make the check send at least six messages."], ["two", "Get it down to two messages."], ["late", "Make the all clear come only at a reading below 80."]] as const;
export function ThresholdLabSh() {
  const [lower, setLower] = useState(90);
  const [won, setWon] = useState(new Set<string>());
  const out = limitMessages(READINGS, 90, lower);
  const change = (l: number) => {
    setLower(l);
    const m = limitMessages(READINGS, 90, l);
    const goal = [m.length >= 6 && "flap", m.length === 2 && "two", m.some((x) => /ok again 7\d%/.test(x)) && "late"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Two limits">
      <div className="head"><span>Two limits</span>{count(won, LIMIT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">{`Fourteen readings of the log disk: ${READINGS.join(", ")}. The alert comes at 90 or more. Choose when the all clear may come.`}</p>
        <div className="tabs" role="group" aria-label="All clear below">{[90, 85, 80].map((l) => <button key={l} type="button" aria-pressed={l === lower} onClick={() => change(l)}>all clear below {l}</button>)}</div>
        <pre tabIndex={0} className="out" aria-label="Messages sent" style={{ marginTop: "0.8rem" }}>{out.join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{`${out.length} messages. `}{lower === 90 ? "With one limit, every small step across 90 is news." : `Between ${lower} and 89 the check keeps its state.`}</p>
        <Goals items={LIMIT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Plans: full, incremental or differential, and what a restore needs ---------- */
export const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const PLANS = ["full every night", "full Sunday, then incremental", "full Sunday, then differential"] as const;
/** The archives of one week. All files are 100 units; every day 10 units of other files change. */
export function weekArchives(plan: number) {
  return WEEK.map((d, i) => (plan === 0 || i === 0 ? { name: `full-${d}`, size: 100 } : plan === 1 ? { name: `incr-${d}`, size: 10 } : { name: `diff-${d}`, size: 10 * i }));
}
/** The archives to unpack, in order, to get back the state of the given night. */
export function restoreNeeds(plan: number, night: number) {
  const a = weekArchives(plan);
  if (plan === 0) return [a[night].name];
  if (plan === 1) return a.slice(0, night + 1).map((x) => x.name);
  return night === 0 ? [a[0].name] : [a[0].name, a[night].name];
}
const PLAN_GOALS = [["small", "Find the plan that needs the least space for the week."], ["seven", "Make a restore need seven archives."], ["two", "Restore Saturday with only two archives and less than 400 units of space."]] as const;
export function planGoals(plan: number, night: number) {
  const space = weekArchives(plan).reduce((s, x) => s + x.size, 0), need = restoreNeeds(plan, night).length;
  return [plan === 1 && "small", need === 7 && "seven", night === 6 && need === 2 && space < 400 && "two"].filter((x): x is string => !!x);
}
export function PlanLabSh() {
  const [plan, setPlan] = useState(0);
  const [night, setNight] = useState(4);
  const [won, setWon] = useState(new Set<string>());
  const a = weekArchives(plan), need = restoreNeeds(plan, night);
  const change = (p: number, n: number) => {
    setPlan(p); setNight(n);
    const goal = planGoals(p, n);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Backup plans">
      <div className="head"><span>Backup plans</span>{count(won, PLAN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The library's files are 100 units. Every day, 10 units of other files change. Choose a plan, then the night whose state you must bring back.</p>
        <div className="tabs" role="group" aria-label="Plan">{PLANS.map((p, i) => <button key={p} type="button" aria-pressed={i === plan} onClick={() => change(i, night)}>{p}</button>)}</div>
        <div className="row" role="group" aria-label="Night to restore" style={{ marginTop: "0.5rem" }}>{WEEK.map((d, i) => <button key={d} type="button" className="btn" aria-pressed={i === night} onClick={() => change(plan, i)}>{d}</button>)}</div>
        <pre tabIndex={0} className="out" aria-label="Archives of the week" style={{ marginTop: "0.8rem" }}>{a.map((x) => `${x.name.padEnd(9)} ${String(x.size).padStart(3)}${need.includes(x.name) ? "  <- needed" : ""}`).join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{`Space for the week: ${a.reduce((s, x) => s + x.size, 0)} units. Restoring ${WEEK[night]} needs ${need.length} ${need.length === 1 ? "archive" : "archives"}: ${need.join(", ")}.`}</p>
        <Goals items={PLAN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Sync: decide by time or by content ---------- */
export const SYNC_FILES = [
  { name: "a.txt", say: "same in both places", src: "v1", srcTime: "2026-06-07 02:00", dest: "v1", destTime: "2026-06-07 02:00" },
  { name: "b.txt", say: "changed at Hill today", src: "v2", srcTime: "2026-06-08 11:00", dest: "v1", destTime: "2026-06-07 02:00" },
  { name: "c.txt", say: "changed at Hill, but brought back from an archive with an old time", src: "v0", srcTime: "2026-06-01 09:00", dest: "v1", destTime: "2026-06-07 02:00" },
  { name: "d.txt", say: "new at Hill", src: "v1", srcTime: "2026-06-08 12:00", dest: null, destTime: null },
] as const;
export const SYNC_METHODS = ["cp everything", "cp -u (by time)", "cmp (by content)"] as const;
/** The files that a method copies from Hill to Centre. */
export function syncCopies(method: number) {
  return SYNC_FILES.filter((f) => method === 0 || f.dest === null || (method === 1 ? f.srcTime > f.destTime : f.src !== f.dest)).map((f) => f.name);
}
/** The same in Bash: set up both folders, run the method, print the copied names and then "ok" or "OLD" for each copy. */
export function syncScript(method: number) {
  const setup = SYNC_FILES.flatMap((f) => [`echo ${f.src} > hill/${f.name}`, `touch -d '${f.srcTime}' hill/${f.name}`, ...(f.dest ? [`echo ${f.dest} > centre/${f.name}`, `touch -d '${f.destTime}' centre/${f.name}`] : [])]);
  const run = [
    "cp -v hill/* centre/ | sed \"s/^'hill\\///; s/'.*//\"",
    "cp -uv hill/* centre/ | sed \"s/^'hill\\///; s/'.*//\"",
    'for f in hill/*; do n=${f#hill/}; if ! cmp -s "$f" "centre/$n"; then cp "$f" "centre/$n"; echo "$n"; fi; done',
  ][method];
  return ["mkdir -p hill centre", ...setup, run, 'echo @@', 'for f in hill/*; do if cmp -s "$f" "centre/${f#hill/}"; then echo ok; else echo OLD; fi; done'].join("\n");
}
const SYNC_GOALS = [["fooled", "Find the method that leaves an old copy at Centre."], ["waste", "Find the method that copies a file that had not changed."], ["right", "Find the method that copies exactly the three that differ."]] as const;
export function SyncLabSh() {
  const [method, setMethod] = useState(0);
  const [won, setWon] = useState(new Set<string>());
  const copied = syncCopies(method);
  const pick = (m: number) => {
    setMethod(m);
    setWon((w) => new Set(w).add(["waste", "fooled", "right"][m]));
  };
  return (
    <section className="box turn lab" aria-label="By time or by content">
      <div className="head"><span>By time or by content</span>{count(won, SYNC_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Four files at Hill, and last night's copies at Centre. Choose how the sync decides what to copy.</p>
        <div className="tabs" role="group" aria-label="Method">{SYNC_METHODS.map((m, i) => <button key={m} type="button" aria-pressed={i === method} onClick={() => pick(i)}>{m}</button>)}</div>
        <pre tabIndex={0} className="out" aria-label="What happens to each file" style={{ marginTop: "0.8rem" }}>{SYNC_FILES.map((f) => {
          const c = copied.includes(f.name), right = c ? f.src : f.dest ?? "missing";
          return `${f.name}  ${c ? "copied " : "skipped"}  Centre now has ${right}${right === f.src ? "" : "  <- OLD"}`;
        }).join("\n")}</pre>
        <ul className="small">{SYNC_FILES.map((f) => <li key={f.name}>{`${f.name}: ${f.say}.`}</li>)}</ul>
        <p className="lab-says" aria-live="polite">{method === 0 ? "Everything is right at Centre, but a.txt travelled for nothing." : method === 1 ? "Fast, but c.txt looked older than its copy, so the new content stayed at Hill." : "Only the three that differ were copied, and every copy is right."}</p>
        <Goals items={SYNC_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Restore tests: which check catches which fault ---------- */
export const FAULTS = [
  { name: "a good archive", exists: true, readable: true, files: 3, sums: true },
  { name: "never written", exists: false, readable: false, files: 0, sums: false },
  { name: "cut off half way", exists: true, readable: false, files: 0, sums: false },
  { name: "made from an empty folder", exists: true, readable: true, files: 0, sums: true },
  { name: "a file damaged after the backup", exists: true, readable: true, files: 3, sums: false },
] as const;
export const CHECKS = ["the file exists", "tar -tzf can read it", "files came back", "sha256sum -c is ok"] as const;
/** The first chosen check that fails for this fault, or null if all chosen checks pass. */
export function firstFailing(fault: number, chosen: readonly number[]) {
  const f = FAULTS[fault];
  const pass = [f.exists, f.exists && f.readable, f.exists && f.readable && f.files > 0, f.exists && f.readable && f.sums];
  return [...chosen].sort((a, b) => a - b).find((c) => !pass[c]) ?? null;
}
const RESTORE_GOALS = [["fooled", "Choose checks that let a bad archive pass."], ["all", "Catch all four bad archives."], ["least", "Catch all four with only two checks."]] as const;
export function restoreGoals(chosen: readonly number[]) {
  const caught = [1, 2, 3, 4].filter((f) => firstFailing(f, chosen) !== null).length;
  return [caught < 4 && "fooled", caught === 4 && "all", caught === 4 && chosen.length === 2 && "least"].filter((x): x is string => !!x);
}
export function RestoreLabSh() {
  const [chosen, setChosen] = useState<number[]>([0]);
  const [won, setWon] = useState(new Set<string>());
  const flip = (c: number) => {
    const next = chosen.includes(c) ? chosen.filter((x) => x !== c) : [...chosen, c];
    setChosen(next);
    const goal = restoreGoals(next);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  const caught = [1, 2, 3, 4].filter((f) => firstFailing(f, chosen) !== null).length;
  return (
    <section className="box turn lab" aria-label="Which check catches which fault">
      <div className="head"><span>Which check catches which fault</span>{count(won, RESTORE_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose the checks of your restore test. Five archives go through it.</p>
        <div className="row" role="group" aria-label="Checks">{CHECKS.map((c, i) => <label key={c}><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={chosen.includes(i)} onChange={() => flip(i)} />{c}</label>)}</div>
        <pre tabIndex={0} className="out" aria-label="Result for each archive" style={{ marginTop: "0.8rem" }}>{FAULTS.map((f, i) => { const bad = firstFailing(i, chosen); return `${f.name.padEnd(31)} ${bad === null ? "passes" : `FAILS: ${CHECKS[bad]}? no`}`; }).join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{`${caught} of 4 bad archives caught.`}{caught < 4 ? " A bad archive that passes the test is worse than no test: everybody now trusts it." : ""}</p>
        <Goals items={RESTORE_GOALS} won={won} />
      </div>
    </section>
  );
}
