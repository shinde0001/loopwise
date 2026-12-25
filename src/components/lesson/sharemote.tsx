"use client";
import { useState } from "react";
import { count, Goals } from "./start";

/* Interactive parts for the modules "Other machines", "Testing scripts", "Speed" and "Security" (Bash Advanced).
   The rules are exported, so they can be tested against real Bash. */

/* ---------- ssh: two shells read the line ---------- */
/** The one-line pretend ssh of the lessons. Each machine is a folder, and knows its name in BRANCH. */
export const FAKE_SSH = `ssh() { (cd "machines/$1" && BRANCH=$1 bash -c "\${*:2}"); }`;
export const SSH_LINES = [
  { line: `ssh hill "echo $BRANCH"`, sent: "echo central", out: "central" },
  { line: `ssh hill 'echo $BRANCH'`, sent: "echo $BRANCH", out: "hill" },
  { line: `ssh hill "echo \\$BRANCH"`, sent: "echo $BRANCH", out: "hill" },
  { line: `ssh hill echo $BRANCH`, sent: "echo central", out: "central" },
  { line: `ssh hill cat "my notes.txt"`, sent: "cat my notes.txt", out: "cat: my: No such file or directory\ncat: notes.txt: No such file or directory" },
  { line: `ssh hill 'cat "my notes.txt"'`, sent: `cat "my notes.txt"`, out: "call the printer company" },
] as const;
const SSH_GOALS = [["here", "Let Central fill in the name."], ["there", "Let Hill fill in the name."], ["twice", "Get hill printed in two different ways."], ["lost", "Lose the quotes of a file name on the way."], ["kept", "Make the quotes of the file name arrive at Hill."]] as const;
export function TwoShellsLabSh() {
  const [pick, setPick] = useState<number | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const [hill, setHill] = useState(new Set<number>());
  const choose = (i: number) => {
    setPick(i);
    const seen = new Set(hill); if (SSH_LINES[i].out === "hill") seen.add(i); setHill(seen);
    const goal = [i === 0 || i === 3 ? "here" : "", i === 1 || i === 2 ? "there" : "", seen.size >= 2 ? "twice" : "", i === 4 ? "lost" : "", i === 5 ? "kept" : ""].filter(Boolean);
    setWon((w) => new Set([...w, ...goal]));
  };
  const l = pick === null ? null : SSH_LINES[pick];
  return (
    <section className="box turn lab" aria-label="Two shells">
      <div className="head"><span>Two shells</span>{count(won, SSH_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Here at Central, <code>BRANCH</code> is <code>central</code>. On Hill it is <code>hill</code>. Choose a line and follow it.</p>
        <div className="tabs" role="group" aria-label="The line you type">{SSH_LINES.map((x, i) => <button key={x.line} type="button" className="mono" aria-pressed={i === pick} onClick={() => choose(i)}>{x.line}</button>)}</div>
        {l && <>
          <p className="small">1. Your shell reads the line. ssh sends this text to Hill:</p>
          <pre tabIndex={0} className="out" aria-label="Text that travels to Hill">{l.sent}</pre>
          <p className="small">2. Hill's shell reads it again and runs it. On your screen:</p>
          <pre tabIndex={0} className="out" aria-label="Output">{l.out}</pre>
        </>}
        <p className="lab-says" aria-live="polite">{l === null ? "Which shell will fill in $BRANCH?" : l.sent.includes("$") ? "The dollar sign travelled, so Hill filled it in." : l.sent.includes("central") ? "Your own shell filled it in before anything left." : l.out.startsWith("cat:") ? "Your shell removed the quotes, so Hill saw three words." : "The inner quotes travelled inside the outer ones."}</p>
        <Goals items={SSH_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Many machines: who reads the list? ---------- */
export const LOOP_HOSTS = ["harbour", "hill", "park", "central"] as const;
export const LOOPS = [
  { name: "while read, plain ssh", code: "while read -r h; do\n  ssh \"$h\" 'echo \"$BRANCH up\"'\ndone < hosts.txt", eats: true },
  { name: "while read, ssh -n", code: "while read -r h; do\n  ssh -n \"$h\" 'echo \"$BRANCH up\"'\ndone < hosts.txt", eats: false },
  { name: "while read, < /dev/null", code: "while read -r h; do\n  ssh \"$h\" 'echo \"$BRANCH up\"' < /dev/null\ndone < hosts.txt", eats: false },
  { name: "for over an array", code: "hosts=(harbour hill park central)\nfor h in \"${hosts[@]}\"; do\n  ssh \"$h\" 'echo \"$BRANCH up\"'\ndone", eats: false },
] as const;
/** The machines that a loop really asks. A plain ssh in a read loop swallows the rest of the list. */
export const askedHosts = (loop: number, hosts: readonly string[] = LOOP_HOSTS) => (LOOPS[loop].eats ? hosts.slice(0, 1) : [...hosts]);
const LOOP_GOALS = [["eaten", "See a loop that asks only one machine."], ["n", "Fix the read loop with an option of ssh."], ["null", "Fix the read loop with a redirect."], ["array", "Avoid the problem without a read loop."]] as const;
export function HostLoopLabSh() {
  const [loop, setLoop] = useState<number | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const pick = (i: number) => { setLoop(i); setWon((w) => new Set(w).add(LOOP_GOALS[i][0])); };
  const asked = loop === null ? [] : askedHosts(loop);
  return (
    <section className="box turn lab" aria-label="Who reads the list?">
      <div className="head"><span>Who reads the list?</span>{count(won, LOOP_GOALS)}</div>
      <div className="pad">
        <p className="lead-in"><code>hosts.txt</code> names four machines. All of them are up. Choose a loop, guess how many answer, then look.</p>
        <div className="tabs" role="group" aria-label="The loop">{LOOPS.map((l, i) => <button key={l.name} type="button" aria-pressed={i === loop} onClick={() => pick(i)}>{l.name}</button>)}</div>
        {loop !== null && <>
          <pre tabIndex={0} className="codeview" aria-label="The loop"><code>{LOOPS[loop].code}</code></pre>
          <pre tabIndex={0} className="out" aria-label="Output">{asked.map((h) => `${h} up`).join("\n")}</pre>
        </>}
        <p className="lab-says" aria-live="polite">{loop === null ? "How many of the four will answer?" : LOOPS[loop].eats ? `Only ${asked[0]} was asked. Its ssh read ${LOOP_HOSTS.slice(1).join(", ")} from the input and sent them to ${asked[0]}. No error says so.` : "All four were asked. ssh had nothing of the list to read."}</p>
        <Goals items={LOOP_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Settings: which layer wins? ---------- */
export interface Layers { defaults: boolean; branch: boolean; env: boolean }
/** keep_days for Hill: built in 5, defaults.conf 7, hill.conf 14, KEEP_DAYS=3 for one run. The narrowest layer that is there wins. */
export function keepDays(l: Layers): { value: number; from: string } {
  if (l.env) return { value: 3, from: "the environment, for this one run" };
  if (l.branch) return { value: 14, from: "hill.conf" };
  if (l.defaults) return { value: 7, from: "defaults.conf" };
  return { value: 5, from: "the value written in the script" };
}
/** The script that the lab describes. Used by the test, and shown in the lab. */
export const layersScript = (l: Layers) => [
  l.defaults ? "echo 'keep_days=7' > defaults.conf" : "rm -f defaults.conf",
  l.branch ? "echo 'keep_days=14' > hill.conf" : "rm -f hill.conf",
  "keep=5",
  "for f in defaults.conf hill.conf; do",
  "  [[ -f $f ]] || continue",
  "  while IFS='=' read -r key value; do",
  "    [[ $key == keep_days ]] && keep=$value",
  "  done < \"$f\"",
  "done",
  `${l.env ? "KEEP_DAYS=3 " : ""}bash -c 'echo "keep \${KEEP_DAYS:-$1} days"' night "$keep"`,
].join("\n");
const LAYER_GOALS = [["script", "Make the value from the script itself win."], ["branch", "Make Hill's own file win."], ["hidden", "Have three layers, and see only one of them count."], ["night", "Change one run without touching any file."]] as const;
export function LayersLabSh() {
  const [l, setL] = useState<Layers>({ defaults: true, branch: false, env: false });
  const [won, setWon] = useState(new Set<string>());
  const r = keepDays(l);
  const flip = (k: keyof Layers) => {
    const n = { ...l, [k]: !l[k] }; setL(n);
    const v = keepDays(n).value;
    const goal = [v === 5 && "script", v === 14 && "branch", n.defaults && n.branch && n.env && "hidden", n.env && "night"].filter((x): x is string => !!x);
    setWon((w) => new Set([...w, ...goal]));
  };
  const rows: [keyof Layers, string][] = [["defaults", "defaults.conf says keep_days=7"], ["branch", "hill.conf says keep_days=14"], ["env", "this run starts as KEEP_DAYS=3 bash night.sh"]];
  return (
    <section className="box turn lab" aria-label="Which layer wins?">
      <div className="head"><span>Which layer wins?</span>{count(won, LAYER_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The script itself says <code>keep=5</code>. Switch the other layers on and off for the Hill machine.</p>
        <div role="group" aria-label="Layers">{rows.map(([k, text]) => <label key={k} style={{ display: "block" }}><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={l[k]} onChange={() => flip(k)} /> {text}</label>)}</div>
        <pre tabIndex={0} className="out" aria-label="Output" aria-live="polite">{`keep ${r.value} days`}</pre>
        <p className="lab-says" aria-live="polite">{`The value comes from ${r.from}.`}</p>
        <Goals items={LAYER_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Testable scripts: run it, or load it ---------- */
export const nightFile = (guard: boolean) => ['greet() { echo "greet: hello"; }', 'main() { echo "main: the night job runs"; }', ...(guard ? ['if [[ ${BASH_SOURCE[0]} == "$0" ]]; then', "  main", "fi"] : ["main"])].join("\n");
/** What the screen shows after the two lines of the test script. */
export const startOutput = (guard: boolean, how: "bash" | "source") => (how === "bash" ? ["main: the night job runs"] : [...(guard ? [] : ["main: the night job runs"]), "greet: hello"]);
export const startLines = (how: "bash" | "source") => (how === "bash" ? ["bash night.sh"] : ["source night.sh", "greet"]);
const START_GOALS = [["run", "Start the job as a program."], ["oops", "Load the functions, and see the job start by accident."], ["safe", "Load the functions without starting the job."]] as const;
export function RunOrSourceLabSh() {
  const [guard, setGuard] = useState(false);
  const [how, setHow] = useState<"bash" | "source" | null>(null);
  const [won, setWon] = useState(new Set<string>());
  const go = (g: boolean, h: "bash" | "source" | null) => {
    setGuard(g); setHow(h);
    const goal = h === "bash" ? "run" : h === "source" ? (g ? "safe" : "oops") : "";
    if (goal) setWon((w) => new Set(w).add(goal));
  };
  return (
    <section className="box turn lab" aria-label="Run it, or load it">
      <div className="head"><span>Run it, or load it</span>{count(won, START_GOALS)}</div>
      <div className="pad">
        <label><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={guard} onChange={() => go(!guard, how)} /> night.sh has the guard</label>
        <pre tabIndex={0} className="codeview" aria-label="night.sh"><code>{nightFile(guard)}</code></pre>
        <div className="row" role="group" aria-label="How the test uses night.sh">
          <button type="button" className="btn" aria-pressed={how === "bash"} onClick={() => go(guard, "bash")}>bash night.sh</button>
          <button type="button" className="btn" aria-pressed={how === "source"} onClick={() => go(guard, "source")}>source night.sh, then greet</button>
        </div>
        {how && <pre tabIndex={0} className="out" aria-label="Output">{startOutput(guard, how).join("\n")}</pre>}
        <p className="lab-says" aria-live="polite">{how === null ? "Will main run?" : how === "bash" ? "Started as a program: $0 and BASH_SOURCE are both night.sh." : guard ? "Loaded: $0 is the test script, BASH_SOURCE is night.sh. main stays quiet." : "Loaded, but nothing stops the last line: the job ran inside your test."}</p>
        <Goals items={START_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Test runner: what isolation and exit change ---------- */
export const RUN_TESTS = [
  { name: "test_a_new_rate", body: "rate=10; check \"$(fee 2)\" 20" },
  { name: "test_b_normal_rate", body: "check \"$(fee 2)\" 10" },
  { name: "test_c_two_checks", body: "check 3 4; check 5 5" },
  { name: "test_d_last", body: "check 1 1" },
] as const;
export interface RunMode { subshell: boolean; exit: boolean }
export const runnerScript = (m: RunMode) => [
  "rate=5",
  "fee() { echo $(( $1 * rate )); }",
  `check() { [[ $1 == "$2" ]] || { echo "  expected [$2], got [$1]"; ${m.exit ? "exit" : "return"} 1; }; }`,
  ...RUN_TESTS.map((t) => `${t.name}() { ${t.body}; }`),
  "passed=0; failed=0",
  "for t in $(compgen -A function test_); do",
  `  if ${m.subshell ? '( "$t" )' : '"$t"'}; then echo "ok   $t"; passed=$((passed + 1)); else echo "FAIL $t"; failed=$((failed + 1)); fi`,
  "done",
  'echo "$passed passed, $failed failed"',
].join("\n");
/** What the runner prints: the rate leaks without a subshell, return lets a failed first check pass, exit without a subshell ends the runner. */
export function runnerOutput(m: RunMode): string[] {
  const out: string[] = [];
  let rate = 5, passed = 0, failed = 0;
  for (const t of RUN_TESTS) {
    let local = rate, ok = true, stopped = false;
    const check = (a: number, b: number) => {
      if (stopped) return;
      if (a !== b) { out.push(`  expected [${b}], got [${a}]`); if (m.exit) { stopped = true; ok = false; } else ok = false; }
      else if (!m.exit) ok = true;
    };
    if (t.name === "test_a_new_rate") { local = 10; check(2 * local, 20); }
    if (t.name === "test_b_normal_rate") check(2 * local, 10);
    if (t.name === "test_c_two_checks") { check(3, 4); check(5, 5); }
    if (t.name === "test_d_last") check(1, 1);
    if (!m.subshell) rate = local;
    if (stopped && !m.subshell) return out;
    if (ok) { out.push(`ok   ${t.name}`); passed++; } else { out.push(`FAIL ${t.name}`); failed++; }
  }
  return [...out, `${passed} passed, ${failed} failed`];
}
const RUN_GOALS = [["right", "Get the honest result: only test_c fails."], ["leak", "Make test_b fail although fee is right."], ["blind", "Make the broken test_c pass."], ["dead", "Make the runner stop before its summary."]] as const;
export function TestRunLabSh() {
  const [m, setM] = useState<RunMode>({ subshell: false, exit: false });
  const [won, setWon] = useState(new Set<string>());
  const out = runnerOutput(m);
  const flip = (k: keyof RunMode) => {
    const n = { ...m, [k]: !m[k] }; setM(n);
    const o = runnerOutput(n);
    const goal = [o.includes("FAIL test_c_two_checks") && o.includes("ok   test_b_normal_rate") && "right", o.includes("FAIL test_b_normal_rate") && "leak", o.includes("ok   test_c_two_checks") && "blind", !o[o.length - 1].includes("passed") && "dead"].filter((x): x is string => !!x);
    setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Two switches of a test runner">
      <div className="head"><span>Two switches of a test runner</span>{count(won, RUN_GOALS)}</div>
      <div className="pad">
        <p className="lead-in"><code>fee</code> is right: 2 days at the rate of 5 cost 10. <code>test_c</code> is broken on purpose: its first check fails.</p>
        <div role="group" aria-label="Switches">
          <label style={{ display: "block" }}><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={m.subshell} onChange={() => flip("subshell")} /> run each test in a subshell <code>( "$t" )</code></label>
          <label style={{ display: "block" }}><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={m.exit} onChange={() => flip("exit")} /> a failed check ends with <code>exit 1</code> (else <code>return 1</code>)</label>
        </div>
        <pre tabIndex={0} className="codeview" aria-label="The tests"><code>{RUN_TESTS.map((t) => `${t.name}() { ${t.body}; }`).join("\n")}</code></pre>
        <pre tabIndex={0} className="out" aria-label="Output" aria-live="polite">{out.join("\n")}</pre>
        <p className="lab-says" aria-live="polite">{!m.subshell && m.exit ? "exit ended the runner itself: no summary at all." : !m.subshell ? "test_a changed the rate for everybody after it." : !m.exit ? "return only ends the check. The test goes on, and its last check decides." : "Each test runs alone, and the first failed check ends that test only."}</p>
        <Goals items={RUN_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Dry runs: what still happens? ---------- */
export const DRY_RUN_FN = `run() { if [[ $dry == yes ]]; then printf 'would run:'; printf ' %q' "$@"; echo; else "$@"; fi; }`;
export const DRY_STEPS = [
  { line: "run mkdir -p archive", dryScreen: ["would run: mkdir -p archive"], realScreen: [], dryChanges: [], realChanges: ["made the folder archive"] },
  { line: `run cp todo.txt "archive/my todo.txt"`, dryScreen: ["would run: cp todo.txt archive/my\\ todo.txt"], realScreen: [], dryChanges: [], realChanges: ["copied todo.txt"] },
  { line: `run echo "cleaned" > night.log`, dryScreen: [], realScreen: [], dryChanges: ["wrote night.log"], realChanges: ["wrote night.log"], trap: "The > belongs to your shell, not to run. The file is written in both modes." },
  { line: "ls old | wc -l", dryScreen: ["4"], realScreen: ["4"], dryChanges: [], realChanges: [], trap: "Only reads. It is fine that it runs in a dry run too." },
  { line: "rm old/notes.tmp", dryScreen: [], realScreen: [], dryChanges: ["removed old/notes.tmp"], realChanges: ["removed old/notes.tmp"], trap: "Somebody forgot run. A dry run that removes a file is not dry." },
] as const;
export const dryScript = (dry: boolean) => [`dry=${dry ? "yes" : "no"}`, DRY_RUN_FN, ...DRY_STEPS.map((s) => s.line)].join("\n");
/** What a dry or a real run prints, and which changes it makes, in the order of the steps. */
export const dryResult = (dry: boolean) => ({
  screen: DRY_STEPS.flatMap((s) => (dry ? s.dryScreen : s.realScreen)) as string[],
  changes: DRY_STEPS.flatMap((s) => (dry ? s.dryChanges : s.realChanges)) as string[],
});
const DRY_GOALS = [["dry", "Do a dry run."], ["real", "Do a real run."], ["leaks", "Find the two lines that change something in a dry run."]] as const;
export function DryRunLabSh() {
  const [dry, setDry] = useState<boolean | null>(null);
  const [seen, setSeen] = useState(new Set<number>());
  const [won, setWon] = useState(new Set<string>());
  const go = (d: boolean) => { setDry(d); setWon((w) => new Set(w).add(d ? "dry" : "real")); };
  const look = (i: number) => {
    const n = new Set(seen).add(i); setSeen(n);
    if (n.has(2) && n.has(4)) setWon((w) => new Set(w).add("leaks"));
  };
  const r = dry === null ? null : dryResult(dry);
  return (
    <section className="box turn lab" aria-label="What still happens?">
      <div className="head"><span>What still happens?</span>{count(won, DRY_GOALS)}</div>
      <div className="pad">
        <pre tabIndex={0} className="codeview" aria-label="The script"><code>{DRY_STEPS.map((s) => s.line).join("\n")}</code></pre>
        <div className="row" role="group" aria-label="Mode">
          <button type="button" className="btn" aria-pressed={dry === true} onClick={() => go(true)}>dry=yes</button>
          <button type="button" className="btn" aria-pressed={dry === false} onClick={() => go(false)}>dry=no</button>
        </div>
        {r && <>
          <p className="small">On the screen:</p>
          <pre tabIndex={0} className="out" aria-label="Screen">{r.screen.join("\n") || "(nothing)"}</pre>
          <p className="small">Changed on the disk:</p>
          <pre tabIndex={0} className="out" aria-label="Changes" aria-live="polite">{r.changes.join("\n") || "(nothing)"}</pre>
        </>}
        <p className="small">Ask about a line:</p>
        <div className="tabs" role="group" aria-label="Lines">{DRY_STEPS.map((s, i) => <button key={s.line} type="button" className="mono" aria-pressed={seen.has(i)} onClick={() => look(i)}>{s.line}</button>)}</div>
        <p className="lab-says" aria-live="polite">{[...seen].slice(-1).map((i) => ("trap" in DRY_STEPS[i] ? DRY_STEPS[i].trap : "It goes through run, so a dry run only shows it.")).join("") || "Which lines change something even when dry=yes?"}</p>
        <Goals items={DRY_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Finding the slow part: measure halves ---------- */
export const REPORT_PARTS = [
  { name: "A: count the loans", code: "n=$(wc -l < loans.csv)", programs: 1 },
  { name: "B: the kind of each loan", code: "while IFS= read -r line; do kind=$(echo \"$line\" | cut -d';' -f3); done < loans.csv", programs: 13 },
  { name: "C: the three longest loans", code: "sort -t';' -k4,4n loans.csv | tail -n 3 > top.txt", programs: 2 },
  { name: "D: loans of each member", code: "for m in $(cut -d';' -f1 loans.csv | sort -u); do grep -c \"^$m;\" loans.csv; done > members.txt", programs: 9 },
] as const;
/** Programs started by the chosen parts: the numbers that strace counts for them. */
export const partPrograms = (chosen: readonly number[]) => chosen.reduce((sum, i) => sum + REPORT_PARTS[i].programs, 0);
const HALF_GOALS = [["whole", "Measure the whole report."], ["alone", "Measure one part alone."], ["found", "Name the busiest part after three measurements or fewer."]] as const;
export function HalvingLabSh() {
  const [chosen, setChosen] = useState<number[]>([0, 1, 2, 3]);
  const [log, setLog] = useState<string[]>([]);
  const [said, setSaid] = useState("");
  const [won, setWon] = useState(new Set<string>());
  const toggle = (i: number) => setChosen((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i].sort()));
  const measure = () => {
    if (!chosen.length) return;
    setLog((l) => [...l, `parts ${chosen.map((i) => REPORT_PARTS[i].name[0]).join("+")}: ${partPrograms(chosen)} programs`]);
    setWon((w) => new Set([...w, ...(chosen.length === 4 ? ["whole"] : []), ...(chosen.length === 1 ? ["alone"] : [])]));
  };
  const guess = (i: number) => {
    const best = REPORT_PARTS.reduce((b, p, k) => (p.programs > REPORT_PARTS[b].programs ? k : b), 0);
    if (i !== best) return setSaid(`Not ${REPORT_PARTS[i].name[0]}. Which measurement would tell you more?`);
    setSaid(log.length <= 3 ? `Yes, part B: ${REPORT_PARTS[1].programs} of ${partPrograms([0, 1, 2, 3])} programs, found with ${log.length} measurements.` : "Yes, part B. Can you find it with fewer measurements, by halving?");
    if (log.length <= 3 && log.length > 0) setWon((w) => new Set(w).add("found"));
  };
  return (
    <section className="box turn lab" aria-label="Halve the search">
      <div className="head"><span>Halve the search</span>{count(won, HALF_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The report has four parts. Choose some, measure them together, and find the part that starts the most programs.</p>
        <div role="group" aria-label="Parts to measure">{REPORT_PARTS.map((p, i) => <label key={p.name} style={{ display: "block" }}><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={chosen.includes(i)} onChange={() => toggle(i)} /> {p.name}</label>)}</div>
        <button type="button" className="btn" style={{ marginTop: "0.6rem" }} disabled={!chosen.length} onClick={measure}>Measure the chosen parts</button>
        <pre tabIndex={0} className="out" aria-label="Measurements" aria-live="polite">{log.join("\n") || "No measurement yet."}</pre>
        <div className="row" role="group" aria-label="The busiest part is">{REPORT_PARTS.map((p, i) => <button key={p.name} type="button" className="btn" onClick={() => guess(i)}>{`It is ${p.name[0]}`}</button>)}</div>
        <p className="lab-says" aria-live="polite">{said || "Start with half of the parts."}</p>
        <button type="button" className="btn" onClick={() => { setLog([]); setSaid(""); setChosen([0, 1, 2, 3]); }}>Start again</button>
        <Goals items={HALF_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Fewer programs: how the count grows ---------- */
export const PROGRAM_VERSIONS = [
  { name: "two cuts for each line", code: "while IFS= read -r line; do\n  a=$(echo \"$line\" | cut -d';' -f1)\n  b=$(echo \"$line\" | cut -d';' -f2)\ndone < rows.txt", perLine: 2, fixed: 1 },
  { name: "awk inside the loop", code: "while IFS= read -r line; do\n  echo \"$line\" | awk -F';' '{ print $1 }' > /dev/null\ndone < rows.txt", perLine: 1, fixed: 1 },
  { name: "read with IFS", code: "while IFS=';' read -r a b _; do\n  :\ndone < rows.txt", perLine: 0, fixed: 1 },
  { name: "one awk for the file", code: "awk -F';' '{ print $1, $2 }' rows.txt > /dev/null", perLine: 0, fixed: 2 },
] as const;
/** Programs started for a file of n lines, bash itself included. */
export const programsFor = (version: number, n: number) => PROGRAM_VERSIONS[version].fixed + PROGRAM_VERSIONS[version].perLine * n;
export const LINE_COUNTS = [10, 1000, 40000] as const;
const COUNT_GOALS = [["most", "Find the version that starts the most programs for 40 000 lines."], ["flat", "Find a version whose count does not grow at all."], ["hidden", "Find the version that looks fast but still starts a program for each line."]] as const;
export function ProgramCountLabSh() {
  const [v, setV] = useState(0);
  const [n, setN] = useState(10);
  const [won, setWon] = useState(new Set<string>());
  const pick = (version: number, lines: number) => {
    setV(version); setN(lines);
    const goal = [version === 0 && lines === 40000 && "most", PROGRAM_VERSIONS[version].perLine === 0 && "flat", version === 1 && "hidden"].filter((x): x is string => !!x);
    setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="How the count grows">
      <div className="head"><span>How the count grows</span>{count(won, COUNT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Each line of <code>rows.txt</code> looks like <code>Amara;Water;science</code>. Every version takes the first two fields.</p>
        <div className="tabs" role="group" aria-label="Version">{PROGRAM_VERSIONS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === v} onClick={() => pick(i, n)}>{x.name}</button>)}</div>
        <pre tabIndex={0} className="codeview" aria-label="The script"><code>{PROGRAM_VERSIONS[v].code}</code></pre>
        <div className="tabs" role="group" aria-label="Lines in rows.txt">{LINE_COUNTS.map((x) => <button key={x} type="button" aria-pressed={x === n} onClick={() => pick(v, x)}>{x.toLocaleString("en")} lines</button>)}</div>
        <pre tabIndex={0} className="out" aria-label="Programs started" aria-live="polite">{`${programsFor(v, n).toLocaleString("en")} programs started, bash included`}</pre>
        <p className="lab-says" aria-live="polite">{PROGRAM_VERSIONS[v].perLine ? `Every line adds ${PROGRAM_VERSIONS[v].perLine} ${PROGRAM_VERSIONS[v].perLine === 1 ? "program" : "programs"}.` : "The count stays the same, whatever the size of the file."}</p>
        <Goals items={COUNT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Parallel work: slots and a timeline ---------- */
export const SLOT_JOBS = [
  { name: "harbour", mark: "H", steps: 4 }, { name: "hill", mark: "L", steps: 1 }, { name: "park", mark: "P", steps: 3 },
  { name: "river", mark: "R", steps: 2 }, { name: "oak", mark: "O", steps: 2 }, { name: "central", mark: "C", steps: 1 },
] as const;
/** Starts the jobs in list order, each as soon as one of the slots is free, as xargs -P and a wait -n loop do. */
export function schedule(steps: readonly number[], slots: number) {
  const free = Array.from({ length: slots }, () => 0);
  const placed = steps.map((d) => {
    const slot = free.indexOf(Math.min(...free));
    const start = free[slot];
    free[slot] = start + d;
    return { slot, start, end: start + d };
  });
  return { placed, total: Math.max(0, ...placed.map((p) => p.end)) };
}
/** One text row for each slot: the mark of each job for each step it runs, and . for a free step. */
export function timeline(steps: readonly number[], marks: readonly string[], slots: number) {
  const { placed, total } = schedule(steps, slots);
  return Array.from({ length: slots }, (_, s) => {
    const row = Array.from({ length: total }, () => ".");
    placed.forEach((p, i) => { if (p.slot === s) for (let t = p.start; t < p.end; t++) row[t] = marks[i]; });
    return `slot ${s + 1}: ${row.join("")}`;
  });
}
const SLOT_GOALS = [["half", "Finish in half the steps of one slot, or less."], ["floor", "Reach the shortest time that is possible at all."], ["waste", "Add a slot that does not make it any faster."]] as const;
export function SlotLabSh() {
  const [slots, setSlots] = useState(1);
  const [won, setWon] = useState(new Set<string>());
  const steps = SLOT_JOBS.map((j) => j.steps), marks = SLOT_JOBS.map((j) => j.mark);
  const one = schedule(steps, 1).total, best = Math.max(...steps);
  const pick = (n: number) => {
    const before = schedule(steps, slots).total, now = schedule(steps, n).total;
    setSlots(n);
    const goal = [now * 2 <= one && "half", now === best && "floor", n > slots && now === before && "waste"].filter((x): x is string => !!x);
    setWon((w) => new Set([...w, ...goal]));
  };
  const total = schedule(steps, slots).total;
  return (
    <section className="box turn lab" aria-label="Slots and steps">
      <div className="head"><span>Slots and steps</span>{count(won, SLOT_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Six branches must be packed. Each letter is one step of work. Choose how many jobs may run at the same time.</p>
        <div className="tabs" role="group" aria-label="Slots">{[1, 2, 3, 4, 5, 6].map((n) => <button key={n} type="button" aria-pressed={n === slots} onClick={() => pick(n)}>{`-P ${n}`}</button>)}</div>
        <pre tabIndex={0} className="out mono" aria-label="Timeline">{timeline(steps, marks, slots).join("\n")}</pre>
        <p className="small">{SLOT_JOBS.map((j) => `${j.mark} = ${j.name} (${j.steps} ${j.steps === 1 ? "step" : "steps"})`).join(", ")}</p>
        <p className="lab-says" aria-live="polite">{`Done after ${total} steps, against ${one} with one slot.`}{total === best ? ` No number of slots can beat ${best}: harbour alone needs ${best} steps.` : ""}</p>
        <Goals items={SLOT_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Permissions: nine bits for a file and for a folder ---------- */
export const WHO = ["owner", "group", "others"] as const;
/** The nine bits, owner first: r w x r w x r w x. */
export const symbolic = (bits: readonly boolean[]) => bits.map((b, i) => (b ? "rwx"[i % 3] : "-")).join("");
export const octal = (bits: readonly boolean[]) => [0, 1, 2].map((w) => 4 * +bits[w * 3] + 2 * +bits[w * 3 + 1] + +bits[w * 3 + 2]).join("");
/** What one of the three may do with a folder: r lists the names, x lets you in, w with x lets you create and remove names. */
export const folderCan = (r: boolean, w: boolean, x: boolean) => ({ list: r, enter: x, change: w && x });
export const fileCan = (r: boolean, w: boolean, x: boolean) => ({ read: r, change: w, run: x && r });
const MODE_GOALS = [["private", "Make a file that only its owner can read and change: 600."], ["shared", "Let the group read but not change it, and others nothing: 640."], ["dropbox", "Make a folder where others may enter but not list the names."], ["trap", "Make a folder in which others may remove files that are not theirs."]] as const;
export function ModeBitsLabSh() {
  const [bits, setBits] = useState([true, true, false, true, false, false, true, false, false]);
  const [folder, setFolder] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const check = (b: boolean[], f: boolean) => {
    const o = octal(b), others = folderCan(b[6], b[7], b[8]);
    const goal = [!f && o === "600" && "private", !f && o === "640" && "shared", f && others.enter && !others.list && "dropbox", f && others.change && "trap"].filter((x): x is string => !!x);
    setWon((w) => new Set([...w, ...goal]));
  };
  const flip = (i: number) => { const n = bits.map((b, k) => (k === i ? !b : b)); setBits(n); check(n, folder); };
  const kind = (f: boolean) => { setFolder(f); check(bits, f); };
  return (
    <section className="box turn lab" aria-label="Nine bits">
      <div className="head"><span>Nine bits</span>{count(won, MODE_GOALS)}</div>
      <div className="pad">
        <div className="tabs" role="group" aria-label="File or folder">
          <button type="button" aria-pressed={!folder} onClick={() => kind(false)}>a file</button>
          <button type="button" aria-pressed={folder} onClick={() => kind(true)}>a folder</button>
        </div>
        <div role="group" aria-label="Permission bits">{WHO.map((who, w) => (
          <div key={who} className="row">
            <span style={{ minWidth: "4.5rem" }}>{who}</span>
            {["r", "w", "x"].map((letter, k) => <label key={letter}><input type="checkbox" style={{ width: "auto", minHeight: 0 }} checked={bits[w * 3 + k]} onChange={() => flip(w * 3 + k)} /> {letter}</label>)}
          </div>
        ))}</div>
        <pre tabIndex={0} className="out" aria-label="The mode" aria-live="polite">{`${folder ? "d" : "-"}${symbolic(bits)}   chmod ${octal(bits)}`}</pre>
        <ul className="goals-list" aria-live="polite">{WHO.map((who, w) => {
          const [r, wr, x] = [bits[w * 3], bits[w * 3 + 1], bits[w * 3 + 2]];
          if (folder) { const c = folderCan(r, wr, x); return <li key={who}>{`${who}: ${[c.list && "list the names", c.enter && "go in and open files", c.change && "create and remove names"].filter(Boolean).join(", ") || "nothing"}`}{wr && !x ? " (w without x does nothing)" : ""}</li>; }
          const c = fileCan(r, wr, x); return <li key={who}>{`${who}: ${[c.read && "read", c.change && "change", c.run && "run it as a script"].filter(Boolean).join(", ") || "nothing"}`}</li>;
        })}</ul>
        <p className="lab-says">{folder ? "Removing a file is a change of the folder, not of the file." : "Running a script needs r and x: Bash must read the text."}</p>
        <Goals items={MODE_GOALS} won={won} />
      </div>
    </section>
  );
}

/* ---------- Secrets: who can see the password? ---------- */
export const PASS_WAYS = [
  { name: "as an argument", call: "upload --password \"$pw\"" },
  { name: "in an exported variable", call: "export PW=\"$pw\"; upload" },
  { name: "on standard input", call: "printf '%s\\n' \"$pw\" | upload --password-stdin" },
  { name: "written in the script", call: "pw=\"Lib-2026-night\"; upload --password-stdin <<< \"$pw\"" },
] as const;
export const WATCHERS = ["any user, with ps", "every program it starts", "a trace with set -x", "anyone who can read the script"] as const;
/** Who can see the password for each way of passing it. [way][watcher] */
export const SEES: readonly (readonly boolean[])[] = [
  [true, false, true, false],
  [false, true, true, false],
  [false, false, true, false],
  [false, false, true, true],
];
const LEAK_GOALS = [["all", "Look at every way of passing the password."], ["best", "Find the way that only a trace can reveal, if the password is not in the script."], ["worst", "Find the way that every user on the machine can see."]] as const;
export function LeakLabSh() {
  const [way, setWay] = useState<number | null>(null);
  const [seen, setSeen] = useState(new Set<number>());
  const [won, setWon] = useState(new Set<string>());
  const pick = (i: number) => {
    setWay(i); const n = new Set(seen).add(i); setSeen(n);
    const goal = [n.size === PASS_WAYS.length && "all", i === 2 && "best", i === 0 && "worst"].filter((x): x is string => !!x);
    setWon((w) => new Set([...w, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Who can see the password?">
      <div className="head"><span>Who can see the password?</span>{count(won, LEAK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The night job reads the password from a private file into <code>pw</code> and gives it to the program <code>upload</code>.</p>
        <div className="tabs" role="group" aria-label="How the password is passed">{PASS_WAYS.map((p, i) => <button key={p.name} type="button" aria-pressed={i === way} onClick={() => pick(i)}>{p.name}</button>)}</div>
        {way !== null && <>
          <pre tabIndex={0} className="codeview" aria-label="The call"><code>{PASS_WAYS[way].call}</code></pre>
          <ul className="goals-list" aria-live="polite">{WATCHERS.map((w, k) => <li key={w}>{`${w}: ${SEES[way][k] ? "sees it" : "does not see it"}`}</li>)}</ul>
        </>}
        <p className="lab-says" aria-live="polite">{way === null ? "Choose a way, then read who could see the password." : way === 2 ? "Standard input travels through a pipe that nobody else can read. Only your own trace could show it." : way === 0 ? "The arguments of every process are public on the machine." : way === 1 ? "Every child program inherits the environment, and may log it." : "The script is copied, shared and kept in the history."}</p>
        <Goals items={LEAK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* hostile-input: one name, three ways of using it */
export const ATTACK_INPUTS = ["Ana", "Ana members.txt; echo HACKED #", "-v", "Ana Lee"] as const;
export const ATTACK_WAYS = [
  { name: "glued into code", code: "bash -c \"grep -c $name members.txt\"" },
  { name: "quoted argument", code: "grep -c \"$name\" members.txt" },
  { name: "checked, then --", code: "if [[ $name =~ $name_rule ]]; then grep -c -- \"$name\" members.txt; else echo \"refused: not a name\"; fi" },
] as const;
/** What each way prints for each input, with members.txt = Ana Lee, Bo Chan, Ines Diaz and empty standard input. */
export const ATTACK_OUT: string[][] = [
  ["1", "1", "1"],
  ["1\nHACKED", "0", "refused: not a name"],
  ["0", "0", "refused: not a name"],
  ["grep: Lee: No such file or directory\nmembers.txt:1", "1", "1"],
];
const ATTACK_SAYS: string[][] = [
  ["An ordinary name works with every way.", "An ordinary name works with every way.", "An ordinary name works with every way."],
  ["The name became code: grep, then the attacker's echo. It could have been any command.", "The whole text was one pattern. Nothing ran, but the script did not notice the odd name either.", "The name does not look like a name, so it never reaches grep."],
  ["grep took -v as an option, used members.txt as the pattern and read its standard input.", "Quotes do not help: grep still sees -v as an option.", "Refused: a name does not start with a dash. Even without the check, -- would make -v a pattern."],
  ["The space split the name: grep looked for Ana in a file called Lee.", "Quoted, the name stays one argument.", "A space is allowed by the rule, and the name stays one argument."],
];
const ATTACK_GOALS = [["inject", "Make the glued way run the attacker's command."], ["option", "Find an input that even the quoted way gets wrong."], ["safe", "Try every input with the checked way."]] as const;
export function AttackLabSh() {
  const [input, setInput] = useState(0);
  const [way, setWay] = useState(0);
  const [tried, setTried] = useState(new Set<number>([0]));
  const [won, setWon] = useState(new Set<string>());
  const show = (i: number, w: number) => {
    setInput(i); setWay(w);
    const t = w === 2 ? new Set(tried).add(i) : tried; setTried(t);
    const goal = [i === 1 && w === 0 && "inject", i === 2 && w === 1 && "option", w === 2 && t.size === ATTACK_INPUTS.length && "safe"].filter((x): x is string => !!x);
    setWon((g) => new Set([...g, ...goal]));
  };
  return (
    <section className="box turn lab" aria-label="Data or code?">
      <div className="head"><span>Data or code?</span>{count(won, ATTACK_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">The script reads a name from the desk and counts it in <code>members.txt</code> (Ana Lee, Bo Chan, Ines Diaz). The rule is <code>name_rule=&apos;^[A-Za-z][A-Za-z ]*$&apos;</code>.</p>
        <div className="tabs" role="group" aria-label="The name that arrives">{ATTACK_INPUTS.map((n, i) => <button key={n} type="button" aria-pressed={i === input} onClick={() => show(i, way)}>{n}</button>)}</div>
        <div className="tabs" role="group" aria-label="How the script uses it">{ATTACK_WAYS.map((w, i) => <button key={w.name} type="button" aria-pressed={i === way} onClick={() => show(input, i)}>{w.name}</button>)}</div>
        <pre tabIndex={0} className="codeview" aria-label="The line that uses the name"><code>{`name='${ATTACK_INPUTS[input]}'\n${ATTACK_WAYS[way].code}`}</code></pre>
        <pre tabIndex={0} className="out" aria-label="What it prints" aria-live="polite">{ATTACK_OUT[input][way]}</pre>
        <p className="lab-says" aria-live="polite">{ATTACK_SAYS[input][way]}</p>
        <Goals items={ATTACK_GOALS} won={won} />
      </div>
    </section>
  );
}

/* script-review: find the problems in the old close-day script */
export const REVIEW_AREAS = ["Failures", "Input", "Files", "Secrets", "Who runs it"] as const;
export const REVIEW_LINES: { code: string; area?: (typeof REVIEW_AREAS)[number]; why?: string }[] = [
  { code: "#!/bin/bash", area: "Failures", why: "No set -euo pipefail: a step that fails does not stop the script." },
  { code: "# Run by cron every evening, as root.", area: "Who runs it", why: "As root, every mistake has full rights, and PATH is whatever cron gives. Use an account with few rights, and set PATH." },
  { code: "password=\"Lib-2026-night\"", area: "Secrets", why: "The password is in the script, and in every copy of it. Read it from a file with mode 600." },
  { code: "branch=$1", area: "Input", why: "The branch comes from outside and is never checked. Use an allow-list such as ^[a-z]+$." },
  { code: "echo \"Closing the day\"" },
  { code: "cd /var/library/reports", area: "Failures", why: "If cd fails, the script goes on in the wrong folder. Use cd ... || exit 1." },
  { code: "count=$(bash -c \"grep -c '^$branch ' loans.txt\")", area: "Input", why: "The branch is glued into code. Call grep directly, with the branch as an argument." },
  { code: "echo \"$branch: $count loans\" > /tmp/report.txt", area: "Files", why: "A fixed name in /tmp: somebody else can prepare it as a link. Use mktemp." },
  { code: "send-report --password \"$password\" /tmp/report.txt", area: "Secrets", why: "Every account can read arguments while the program runs. Give the password on standard input." },
  { code: "rm /tmp/report.txt", area: "Failures", why: "The clean-up is skipped when the script stops early. Put it in a trap on EXIT." },
  { code: "echo \"Done\"" },
];
const REVIEW_GOALS = [["first", "Find the problem that is not written on any line."], ["all", "Mark every problem."], ["clean", "Show the review with every problem marked and no fine line marked."]] as const;
export function ReviewLabSh() {
  const [marked, setMarked] = useState(new Set<number>());
  const [shown, setShown] = useState(false);
  const [won, setWon] = useState(new Set<string>());
  const bad = REVIEW_LINES.map((l, i) => (l.area ? i : -1)).filter((i) => i >= 0);
  const toggle = (i: number) => {
    const m = new Set(marked); if (m.has(i)) m.delete(i); else m.add(i);
    setMarked(m); setShown(false);
    const goal = [m.has(0) && "first", bad.every((b) => m.has(b)) && "all"].filter((x): x is string => !!x);
    setWon((g) => new Set([...g, ...goal]));
  };
  const show = () => {
    setShown(true);
    if (bad.every((b) => marked.has(b)) && marked.size === bad.length) setWon((g) => new Set([...g, "clean"]));
  };
  const found = bad.filter((b) => marked.has(b)).length;
  const wrong = [...marked].filter((m) => !REVIEW_LINES[m].area).length;
  return (
    <section className="box turn lab" aria-label="Review the old script">
      <div className="head"><span>Review the old script</span>{count(won, REVIEW_GOALS)}</div>
      <div className="pad">
        <p className="lead-in">Mark each line that you would not let through, then show the review. Ask of every line: what if it fails, what if the input is hostile, who else can see or change it, who runs it?</p>
        <ol className="goals-list" aria-label="The script">{REVIEW_LINES.map((l, i) => (
          <li key={l.code}>
            <button type="button" aria-pressed={marked.has(i)} onClick={() => toggle(i)}><code>{l.code}</code></button>
            {shown && (l.area ? <span>{` ${marked.has(i) ? "Found" : "Missed"}, ${l.area}: ${l.why}`}</span> : marked.has(i) ? <span> This line is fine.</span> : null)}
          </li>
        ))}</ol>
        <div className="tabs"><button type="button" onClick={show}>Show the review</button></div>
        <p className="lab-says" aria-live="polite">{shown ? `You found ${found} of ${bad.length} problems${wrong ? `, and marked ${wrong} fine line${wrong > 1 ? "s" : ""}` : ""}.` : `${marked.size} line${marked.size === 1 ? "" : "s"} marked.`}</p>
        <Goals items={REVIEW_GOALS} won={won} />
      </div>
    </section>
  );
}
