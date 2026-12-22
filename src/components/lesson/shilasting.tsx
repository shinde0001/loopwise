"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the module "Work that lasts" (Bash Intermediate). The rules are exported, so they can be tested. */

/* ---------- Testing: which inputs catch which broken version? ---------- */
export const FEE_VERSIONS = [
  { name: "Right", body: "  if (( d > 14 )); then echo $(( (d - 14) * 5 ))\n  else echo 0\n  fi", fee: (d: number) => (d > 14 ? (d - 14) * 5 : 0) },
  { name: "No free days", body: "  if (( d > 14 )); then echo $(( d * 5 ))\n  else echo 0\n  fi", fee: (d: number) => (d > 14 ? d * 5 : 0) },
  { name: "No if", body: "  echo $(( (d - 14) * 5 ))", fee: (d: number) => (d - 14) * 5 },
  { name: "One day early", body: "  if (( d >= 14 )); then echo $(( (d - 13) * 5 ))\n  else echo 0\n  fi", fee: (d: number) => (d >= 14 ? (d - 13) * 5 : 0) },
] as const;
export const FEE_DAYS = [3, 14, 15, 30] as const;
export const feeFunction = (v: number) => `late_fee() {\n  local d=$1\n${FEE_VERSIONS[v].body}\n}`;
/** The days of the chosen tests at which this version gives another fee than the rule says. */
export const failing = (version: number, days: readonly number[]) => days.filter((d) => FEE_VERSIONS[version].fee(d) !== FEE_VERSIONS[0].fee(d));
const TEST_GOALS = [["fooled", "Let a broken version pass: every test says ok, and the function is still wrong."], ["one", "Catch a broken version with one single test."], ["all", "Choose tests that catch all three broken versions."], ["two", "Catch all three with only two tests."]] as const;
export function TestLabSh() {
  const [version, setVersion] = useState(1);
  const [days, setDays] = useState<number[]>([3]);
  const [won, setWon] = useState(new Set<string>());
  const bad = failing(version, days);
  const caught = [1, 2, 3].filter((v) => failing(v, days).length > 0);
  const change = (v: number, list: number[]) => {
    setVersion(v); setDays(list);
    const red = failing(v, list).length, all = [1, 2, 3].every((i) => failing(i, list).length > 0);
    const goal = [v > 0 && list.length > 0 && !red && "fooled", list.length === 1 && red && "one", all && "all", all && list.length === 2 && "two"].filter((x): x is string => !!x);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Choose your tests">
      <div className="head"><span>Choose your tests</span>{count(won, TEST_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The rule: 14 days are free, then every day costs 5 cents. Pick a version of the function, then pick the days to test.</p>
        <div className="tabs" role="group" aria-label="Version of the function">{FEE_VERSIONS.map((v, i) => <button key={v.name} type="button" aria-pressed={i === version} onClick={() => change(i, days)}>{v.name}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{feeFunction(version)}</code></pre>
        <div className="row" style={{ marginTop: "0.8rem" }} role="group" aria-label="Days to test">{FEE_DAYS.map((d) => <label key={d}><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={days.includes(d)} onChange={() => change(version, days.includes(d) ? days.filter((x) => x !== d) : [...days, d].sort((a, b) => a - b))} />{d} days</label>)}</div>
        <pre tabIndex={0} className="out" aria-live="polite">{days.length ? days.map((d) => (bad.includes(d) ? `FAIL ${d} days: expected ${FEE_VERSIONS[0].fee(d)}, got ${FEE_VERSIONS[version].fee(d)}` : `ok   ${d} days`)).join("\n") : "No test chosen. Nothing fails, and nothing is known."}</pre>
        <p className="lab-says" aria-live="polite">{`These tests catch ${caught.length} of the 3 broken versions. `}{version > 0 && days.length > 0 && !bad.length ? "All ok, and yet this version is wrong. The tests did not ask the right question." : ""}</p>
        <Goals items={TEST_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- tar: the names inside an archive decide where the files land ---------- */
export const PACKS = [
  { args: "books", names: ["books/", "books/history.txt", "books/novels.txt", "books/science.txt"] },
  { args: "-C books .", names: ["./", "./history.txt", "./novels.txt", "./science.txt"] },
  { args: "-C books history.txt", names: ["history.txt"] },
  { args: "books/history.txt", names: ["books/history.txt"] },
] as const;
/** The files that appear after `tar -xzf a.tar.gz -C restore`. */
export const landed = (pack: number) => PACKS[pack].names.filter((n) => !n.endsWith("/")).map((n) => `restore/${n.replace(/^\.\//, "")}`);
const TAR_GOALS = [["flat", "Make the three book files land directly in restore."], ["folder", "Make a folder books appear inside restore."], ["one", "Pack one file so that it lands directly in restore."]] as const;
export function TarLabSh() {
  const [pack, setPack] = useState(0);
  const [open, setOpen] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const files = landed(pack);
  const unpack = () => {
    setOpen(true);
    const goal = pack === 1 ? "flat" : pack === 0 ? "folder" : pack === 2 ? "one" : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="Where do the files land?">
      <div className="head"><span>Where do the files land?</span>{count(won, TAR_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Choose what comes after the archive name. Read the names in the archive, guess, then unpack.</p>
        <div className="tabs" role="group" aria-label="What to pack">{PACKS.map((p, i) => <button key={p.args} type="button" className="mono" aria-pressed={i === pack} onClick={() => { setPack(i); setOpen(false); }}>{p.args}</button>)}</div>
        <pre tabIndex={0} className="codeview"><code>{`  tar -czf a.tar.gz ${PACKS[pack].args}\n  mkdir restore\n  tar -xzf a.tar.gz -C restore`}</code></pre>
        <p className="small muted">Names inside the archive:</p>
        <pre tabIndex={0} className="out">{PACKS[pack].names.join("\n")}</pre>
        <button type="button" className="btn" style={{ marginTop: "0.8rem" }} disabled={open} onClick={unpack}>Unpack into restore</button>
        <p className="lab-says" aria-live="polite">{open ? `Files now: ${files.join(", ")}.` : "Where will each file be after unpacking?"}</p>
        <Goals items={TAR_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- cron: five fields, one week ---------- */
/** One field of a crontab line: *, a number, a-b, a list with commas, and a step such as *\/15. */
export function fieldHas(field: string, value: number, low: number, high: number): boolean {
  return field.split(",").some((part) => {
    const [range, step] = part.split("/");
    const [from, to] = range === "*" ? [low, high] : range.split("-").map(Number);
    return value >= from && value <= (to ?? from) && (value - from) % Number(step ?? 1) === 0;
  });
}
export interface Moment { minute: number; hour: number; date: number; month: number; day: number }
/** Does the line start a job at this moment? If both day fields are restricted, one of them is enough. */
export function cronHits([min, hour, date, month, day]: readonly string[], m: Moment) {
  const byDate = fieldHas(date, m.date, 1, 31), byDay = fieldHas(day, m.day, 0, 7) || (m.day === 0 && fieldHas(day, 7, 0, 7));
  const both = !date.startsWith("*") && !day.startsWith("*");
  return fieldHas(min, m.minute, 0, 59) && fieldHas(hour, m.hour, 0, 23) && fieldHas(month, m.month, 1, 12) && (both ? byDate || byDay : byDate && byDay);
}
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** All starts in the week from Monday 1 June 2026 to Sunday 7 June 2026. */
export function weekStarts(fields: readonly string[]) {
  const out: string[] = [];
  for (let date = 1; date <= 7; date++) for (let hour = 0; hour < 24; hour++) for (let minute = 0; minute < 60; minute++)
    if (cronHits(fields, { minute, hour, date, month: 6, day: date % 7 })) out.push(`${DAYS[date % 7]} ${date} June ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`);
  return out;
}
export const FIELDS = [
  { label: "minute", values: ["*", "0", "30", "*/15"] },
  { label: "hour", values: ["*", "2", "8-17", "*/6"] },
  { label: "day of month", values: ["*", "1", "5"] },
  { label: "month", values: ["*", "6", "1"] },
  { label: "day of week", values: ["*", "1", "1-5", "0"] },
] as const;
const CRON_GOALS = [["night", "Start the job once every night at 02:30."], ["monday", "Start it once a week, on Monday only."], ["office", "Start it every hour from 08 to 17, Monday to Friday."], ["either", "Set both day fields, and see the job start on two different days."], ["never", "Make a week in which the job never starts."]] as const;
export function cronGoals(fields: readonly string[]) {
  const s = weekStarts(fields), daily = (t: string) => s.length === 7 && s.every((x) => x.endsWith(t));
  return [daily("02:30") && "night", s.length === 1 && s[0].startsWith("Mon") && "monday", s.length === 50 && fields[1] === "8-17" && fields[4] === "1-5" && "office",
    fields[2] !== "*" && fields[4] !== "*" && new Set(s.map((x) => x.split(" ")[0])).size === 2 && "either", !s.length && "never"].filter((x): x is string => !!x);
}
export function CronLabSh() {
  const [fields, setFields] = useState<string[]>(["0", "*", "*", "*", "*"]);
  const [won, setWon] = useState(new Set<string>());
  const starts = weekStarts(fields);
  const change = (i: number, v: string) => {
    const next = fields.map((f, k) => (k === i ? v : f));
    setFields(next);
    const goal = cronGoals(next);
    if (goal.length) setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Five fields">
      <div className="head"><span>Five fields</span>{count(won, CRON_GOALS)}</div>
      <div className="pad">
        <div className="row">{FIELDS.map((f, i) => <label key={f.label}>{f.label}<select value={fields[i]} onChange={(e) => change(i, e.target.value)}>{f.values.map((v) => <option key={v}>{v}</option>)}</select></label>)}</div>
        <pre tabIndex={0} className="codeview" style={{ marginTop: "0.8rem" }}><code>{`  ${fields.join(" ")} /home/student/bin/job.sh`}</code></pre>
        <p className="lab-says" aria-live="polite">{`In the week from Monday 1 June to Sunday 7 June 2026 the job starts ${starts.length} ${starts.length === 1 ? "time" : "times"}.`}{starts.length ? ` First: ${starts.slice(0, 3).join("; ")}${starts.length > 3 ? "; and so on" : ""}. Last: ${starts[starts.length - 1]}.` : ""}</p>
        <Goals items={CRON_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Which tool? ---------- */
export const TOOLS = ["Bash", "awk", "jq", "Python"] as const;
export const JOBS = [
  { job: "Copy last night's archive to a second folder and write one line to the log.", tool: "Bash", why: "It starts programs and moves files. That is what a shell is for." },
  { job: "Find the average number of days in loans.csv, with two decimals.", tool: "awk", why: "One table, one calculation with decimals. Bash itself has only whole numbers." },
  { job: "Take the titles out of a JSON answer from the catalogue.", tool: "jq", why: "JSON has nesting and quoting. jq reads it as data, not as lines." },
  { job: "A booking system with dates, several tables, many rules and its own tests, used for years.", tool: "Python", why: "Long programs with much logic need real data types and error handling." },
  { job: "Delete temporary files older than a week in one folder.", tool: "Bash", why: "One find command does it." },
  { job: "Read a CSV file in which titles may contain semicolons inside quotes.", tool: "Python", why: "Cutting at every semicolon breaks such a file. Python has a module that knows the quoting rules." },
] as const;
export const rightTool = (job: number, tool: string) => JOBS[job].tool === tool;
export function ToolLabSh() {
  const [n, setN] = useState(0);
  const [say, setSay] = useState("Which tool would you take?");
  const [done, setDone] = useState(new Set<number>());
  const pick = (tool: string) => {
    if (!rightTool(n, tool)) return setSay(`Think again. What is the hard part of this job, and is ${tool} made for it?`);
    setDone((d) => new Set(d).add(n));
    setSay(`Yes, ${tool}. ${JOBS[n].why}`);
  };
  const go = (i: number) => { setN(i); setSay("Which tool would you take?"); };
  return (
    <section className="box turn lab" aria-label="Choose the tool">
      <div className="head"><span>Choose the tool</span><small className="muted">{done.size} of {JOBS.length} jobs placed</small></div>
      <div className="pad">
        <p className="lead-in">{JOBS[n].job}</p>
        <div className="row" role="group" aria-label="Tools">{TOOLS.map((t) => <button key={t} type="button" className="btn" onClick={() => pick(t)}>{t}</button>)}</div>
        <p className="lab-says" aria-live="polite">{say}</p>
        <button type="button" className="btn" onClick={() => go((n + 1) % JOBS.length)}>Next job ({n + 1} of {JOBS.length})</button>
      </div>
    </section>
  );
}
