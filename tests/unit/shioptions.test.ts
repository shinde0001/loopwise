import { expect, it } from "vitest";
import { callerScript, COUNT_SCRIPT, ENVS, FILE_LINES, getoptsSh, INPUTS, LAST, MODES, OPTS, SENDS, SETTING_SCRIPT, settingSh, sourceSh, streamSh, toolScript, WAYS, WORDS } from "@/components/lesson/shioptions";
import { runner } from "@/lib/runner";

const run = async (code: string) => (await runner.run({ language: "bash", code, stdin: "" })).stdout;
const file = (name: string, text: string) => `cat > ${name} <<'END'\n${text}\nEND`;
const lines = (s: string) => s.split("\n").slice(0, -1);

it("getopts lab matches real getopts", async () => {
  let all: string[][] = [[]];
  const cases: string[][] = [[]];
  for (let n = 0; n < 3; n++) { all = all.flatMap((a) => WORDS.map((w) => [...a, w])); cases.push(...all); }
  const loop = `f() { local OPTIND=1 OPTARG opt\nwhile getopts ':qn:' opt; do echo "opt=$opt\${OPTARG+ OPTARG=$OPTARG}"; done\nshift $((OPTIND - 1)); echo "|$*"; }`;
  for (let i = 0; i < cases.length; i += 100) {
    const some = cases.slice(i, i + 100);
    const got = (await run([loop, ...some.map((c) => `f ${c.join(" ")}\necho '@@'`)].join("\n"))).split("@@\n").slice(0, -1).map(lines);
    expect(got).toEqual(some.map((c) => { const r = getoptsSh(c); return [...r.rounds, `|${r.rest.join(" ")}`]; }));
  }
}, 60_000);

it("stream lab matches the real script", async () => {
  for (const m of MODES) for (const s of SENDS) for (const i of INPUTS) {
    const r = streamSh(m, s, i);
    const got = await run(`${file("count.sh", COUNT_SCRIPT)}\nbash count.sh ${m === "plain" ? "" : m} ${i} ${s}\necho "@@ $?"\n${s ? `cat ${s.split(" ")[1]}` : ""}`);
    expect(got).toBe([...r.screen, `@@ ${r.status}`, ...r.file, ""].join("\n"));
  }
}, 60_000);

it("setting lab matches the real script", async () => {
  for (const f of FILE_LINES) for (const e of ENVS) for (const o of OPTS) {
    const env = e === "unset" ? "" : `LIB_DAYS=${e === "empty" ? "" : e} `;
    const got = await run(`${file("report.sh", SETTING_SCRIPT)}\n${file("library.conf", f === "none" ? "" : f)}\n${env}bash report.sh ${o === "none" ? "" : o}`);
    expect(got).toBe(`${settingSh(f, e, o).days}\n`);
  }
}, 60_000);

it("source lab matches real Bash", async () => {
  for (const w of WAYS) for (const l of LAST) {
    const r = sourceSh(w, l);
    const got = await run(`${file("tool.sh", toolScript(l))}\n${file("main.sh.txt", callerScript(w))}\nbash main.sh.txt\necho "@@ $?"`);
    expect(got).toBe([...r.screen, `@@ ${r.status}`, ""].join("\n"));
  }
}, 60_000);
