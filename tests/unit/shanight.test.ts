import { expect, it } from "vitest";
import { alertGoals, alertsFor, CONTEXT_LOG, contextGoals, firstFailing, FAULTS, grepContext, limitMessages, logNames, missedGoals, missedRuns, overlap, overlapGoals, planGoals, READINGS, REPORT_GROUPS, REPORT_LOG, reportAwk, reportCounts, restoreGoals, restoreNeeds, rotateLogs, rotateScript, syncCopies, syncScript, SYNC_METHODS, weekArchives } from "@/components/lesson/shanight";
import { runner } from "@/lib/runner";

const run = async (code: string, stdin = "") => (await runner.run({ language: "bash", code, stdin })).stdout;
const lines = (s: readonly string[]) => s.map((l) => `${l}\n`).join("");

it("cron skips switched-off nights, the timer catches up once per pause", () => {
  const off = [false, true, true, false, true, false, false];
  const { cron, timer } = missedRuns(off);
  expect(cron).toEqual(["Mon 02:30", "Thu 02:30", "Sat 02:30", "Sun 02:30"]);
  expect(timer).toEqual(["Mon 02:30", "Wed 07:00 (catch-up)", "Thu 02:30", "Fri 07:00 (catch-up)", "Sat 02:30", "Sun 02:30"]);
  expect(missedGoals([false, true, false, true, false, false, false])).toEqual(["two"]);
  expect(missedGoals([true, true, true, false, false, false, false])).toEqual(["three"]);
  expect(missedGoals([true, false, true, false, true, false, false])).toEqual(["pauses"]);
  expect(missedRuns([false, false, false, false, false, false, true]).timer.at(-1)).toBe("Sun 07:00 (catch-up)");
});

it("a lock stops two runs at the same time", () => {
  expect(overlapGoals(45, 0)).toEqual(["clash"]);
  expect(overlap(45, 1).map((s) => s.say)).toEqual(["ran 02:00 to 02:45", "refused at once", "ran 03:00 to 03:45", "refused at once"]);
  expect(overlapGoals(45, 1)).toEqual(["refused"]);
  expect(overlap(40, 2)[1].say).toBe("waited 10 min, ran 02:40 to 03:20");
  expect(overlapGoals(50, 2)).toContain("gaveup");
  expect(overlapGoals(20, 1)).toEqual([]);
});

it("the rotation of the lab is the rotation of real Bash", async () => {
  for (const keep of [1, 2, 3]) {
    let logs: Record<string, string[]> = { "job.log": ["night 1"] };
    let script = rotateScript(keep) + "\necho 'night 1' > job.log";
    for (let n = 2; n <= 5; n++) { logs = rotateLogs(logs, keep); logs["job.log"] = [`night ${n}`]; script += `\nrotate\necho 'night ${n}' > job.log`; }
    script += "\nfor f in $(ls job.log* | sort); do echo \"$f $(cat \"$f\")\"; done";
    const want = logNames(logs).sort().map((k) => `${k} ${logs[k].join(" ")}\n`).join("");
    expect(await run(script)).toBe(want);
    expect(logNames(logs)).toHaveLength(keep + 1);
  }
}, 30_000);

it("alerts on a change send one message per change, and the same as Bash", async () => {
  const bad = [false, true, true, true, false, false, true, true, false, false];
  expect(alertsFor(bad, 0)).toHaveLength(5);
  expect(alertsFor(bad, 1)).toEqual(["night 2: the backup failed", "night 5: the backup works again", "night 7: the backup failed", "night 9: the backup works again"]);
  expect(alertGoals(Array(10).fill(true), 0)).toEqual(["flood"]);
  expect(alertGoals([true, true, true, true, true, false, false, false, false, false], 1)).toEqual(["two"]);
  expect(alertGoals(Array(10).fill(true), 1)).toEqual(["quiet"]);
  const script = `last=ok; n=0\nwhile read -r now; do n=$((n + 1)); if [[ $now != "$last" ]]; then if [[ $now == bad ]]; then echo "night $n: the backup failed"; else echo "night $n: the backup works again"; fi; fi; last=$now; done`;
  expect(await run(script, lines(bad.map((b) => (b ? "bad" : "ok"))))).toBe(lines(alertsFor(bad, 1)));
}, 30_000);

it("the context of the lab is what grep -n -B -A prints", async () => {
  for (const [b, a] of [[0, 0], [1, 0], [2, 1], [1, 3], [3, 3]]) {
    expect(await run(`printf '%s\\n' ${CONTEXT_LOG.map((l) => `'${l}'`).join(" ")} > app.log\ngrep -n -B ${b} -A ${a} ERROR app.log`)).toBe(lines(grepContext(CONTEXT_LOG, b, a)));
  }
  expect(contextGoals(1, 0)).toContain("why");
}, 30_000);

it("the awk report of the lab counts like real awk", async () => {
  for (let g = 0; g < REPORT_GROUPS.length; g++) for (const errors of [false, true]) {
    const got = await run(`awk '${reportAwk(g, errors)}' | LC_ALL=C sort`, lines(REPORT_LOG));
    expect(got).toBe(reportCounts(g, errors).map(([k, n]) => `${k} ${n}\n`).join(""));
  }
  expect(reportCounts(1, true)).toEqual([["hill", 1], ["station", 2]]);
}, 30_000);

it("two limits stop the flapping", () => {
  expect(limitMessages(READINGS, 90, 90).length).toBeGreaterThanOrEqual(6);
  expect(limitMessages(READINGS, 90, 80)).toEqual(["reading 3: ALERT 91%", "reading 13: ok again 79%"]);
});

it("plans: space against the archives a restore needs", () => {
  expect(weekArchives(0).reduce((s, x) => s + x.size, 0)).toBe(700);
  expect(weekArchives(1).reduce((s, x) => s + x.size, 0)).toBe(160);
  expect(weekArchives(2).reduce((s, x) => s + x.size, 0)).toBe(310);
  expect(restoreNeeds(1, 6)).toHaveLength(7);
  expect(restoreNeeds(2, 6)).toEqual(["full-Sun", "diff-Sat"]);
  expect(planGoals(2, 6)).toEqual(["two"]);
  expect(planGoals(1, 6)).toEqual(["small", "seven"]);
});

it("the copies of the lab are the copies of real cp and cmp", async () => {
  for (let m = 0; m < SYNC_METHODS.length; m++) {
    const [copied, after] = (await run(syncScript(m))).split("@@\n");
    expect(copied).toBe(lines(syncCopies(m)));
    expect(after).toBe(m === 1 ? "ok\nok\nOLD\nok\n" : "ok\nok\nok\nok\n");
  }
}, 30_000);

it("only checks with a real restore catch every bad archive", () => {
  expect(FAULTS.map((_, f) => firstFailing(f, [0, 1, 2, 3]))).toEqual([null, 0, 1, 2, 3]);
  expect(restoreGoals([0])).toEqual(["fooled"]);
  expect(restoreGoals([2, 3])).toEqual(["all", "least"]);
  expect(restoreGoals([0, 1, 2, 3])).toEqual(["all"]);
});
