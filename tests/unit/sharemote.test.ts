import { expect, it } from "vitest";
import { askedHosts, REVIEW_LINES, ATTACK_INPUTS, ATTACK_OUT, ATTACK_WAYS, dryResult, dryScript, FAKE_SSH, folderCan, octal, symbolic, keepDays, layersScript, LOOP_HOSTS, LOOPS, nightFile, partPrograms, PASS_WAYS, SEES, PROGRAM_VERSIONS, programsFor, REPORT_PARTS, runnerOutput, runnerScript, schedule, SLOT_JOBS, SSH_LINES, startLines, startOutput, timeline } from "@/components/lesson/sharemote";
import { runner } from "@/lib/runner";

const run = async (code: string, stdin = "") => (await runner.run({ language: "bash", code, stdin })).stdout;
/** The pretend ssh of the lesson many-machines: it reads the rest of its input, unless -n is given. */
const EATING_SSH = `ssh() { if [[ $1 == -n ]]; then shift; ssh "$@" < /dev/null; return; fi; (cd "machines/$1" && BRANCH=$1 bash -c "\${*:2}"; s=$?; cat > /dev/null; exit "$s"); }`;

it("the two shells give the output that the lab shows", async () => {
  for (const l of SSH_LINES) {
    const got = await run(`${FAKE_SSH}\nmkdir -p machines/hill\necho "call the printer company" > "machines/hill/my notes.txt"\nBRANCH=central\n${l.line}\necho @@\n${l.line.replace(/^ssh hill/, "printf '%s\\n'")} | paste -sd' '`);
    const [out, sent] = got.split("@@\n");
    expect(out.trimEnd()).toBe(l.out);
    expect(sent.trim()).toBe(l.sent);
  }
}, 30_000);

it("a plain ssh in a read loop asks only the first machine", async () => {
  for (let i = 0; i < LOOPS.length; i++) {
    const got = await run(`${EATING_SSH}\nmkdir -p ${LOOP_HOSTS.map((h) => `machines/${h}`).join(" ")}\nprintf '%s\\n' ${LOOP_HOSTS.join(" ")} > hosts.txt\n${LOOPS[i].code}`);
    expect(got).toBe(askedHosts(i).map((h) => `${h} up\n`).join(""));
  }
}, 30_000);

it("the narrowest layer wins, as the lab says", async () => {
  for (const defaults of [false, true]) for (const branch of [false, true]) for (const env of [false, true]) {
    const l = { defaults, branch, env };
    expect(await run(layersScript(l))).toBe(`keep ${keepDays(l).value} days\n`);
  }
}, 30_000);

it("the guard decides whether main runs, as the lab says", async () => {
  for (const guard of [false, true]) for (const how of ["bash", "source"] as const) {
    const got = await run(`cat > night.sh <<'END'\n${nightFile(guard)}\nEND\n${startLines(how).join("\n")}`);
    expect(got).toBe(startOutput(guard, how).map((x) => `${x}\n`).join(""));
  }
}, 30_000);

it("the runner prints what the lab says, for all four switches", async () => {
  for (const subshell of [false, true]) for (const exit of [false, true]) {
    const m = { subshell, exit };
    expect(await run(runnerScript(m))).toBe(runnerOutput(m).map((x) => `${x}\n`).join(""));
  }
}, 30_000);

it("a dry run shows and changes what the lab says", async () => {
  const look = [
    "[[ -d archive ]] && echo 'made the folder archive'",
    "[[ -f 'archive/my todo.txt' ]] && echo 'copied todo.txt'",
    "[[ -f night.log ]] && echo 'wrote night.log'",
    "[[ -f old/notes.tmp ]] || echo 'removed old/notes.tmp'",
  ].join("\n");
  for (const dry of [true, false]) {
    const r = dryResult(dry);
    expect(await run(`${dryScript(dry)}\necho @@\n${look}`)).toBe(`${[...r.screen, "@@", ...r.changes].join("\n")}\n`);
  }
  expect(await run(`{\n${dryScript(true)}\n} > /dev/null\ncat night.log`)).toBe("would run: echo cleaned\n");
}, 30_000);

it("strace counts the programs that the halving lab shows", async () => {
  for (const p of REPORT_PARTS) {
    const got = await run(`cat > part.sh <<'END'\n${p.code}\nEND\nstrace -f -qq -e trace=execve -o p.txt bash part.sh > /dev/null\necho $(( $(grep -c 'execve(' p.txt) - 1 ))`);
    expect(got).toBe(`${p.programs}\n`);
  }
  expect(partPrograms([0, 1])).toBe(14);
}, 30_000);

it("each version starts as many programs as the lab says", async () => {
  for (let v = 0; v < PROGRAM_VERSIONS.length; v++) for (const n of [5, 20]) {
    const got = await run(`seq ${n} | sed 's/.*/Amara;Water &;science/' > rows.txt\ncat > v.sh <<'END'\n${PROGRAM_VERSIONS[v].code}\nEND\nstrace -f -qq -e trace=execve -o p.txt bash v.sh\ngrep -c 'execve(' p.txt`);
    expect(got).toBe(`${programsFor(v, n)}\n`);
  }
}, 60_000);

it("the slot timeline starts each job as soon as a slot is free", () => {
  const steps = SLOT_JOBS.map((j) => j.steps), marks = SLOT_JOBS.map((j) => j.mark);
  expect(schedule(steps, 1).total).toBe(13);
  expect(schedule(steps, 6).total).toBe(4);
  expect(timeline(steps, marks, 2)).toEqual(["slot 1: HHHHRRC", "slot 2: LPPPOO."]);
  expect(timeline(steps, marks, 4)).toEqual(["slot 1: HHHH", "slot 2: LOO.", "slot 3: PPP.", "slot 4: RRC."]);
});

it("the nine bits read as chmod and stat read them", async () => {
  const modes = [[true, true, false, true, false, false, false, false, false], [true, true, true, true, false, true, false, false, true], [false, true, false, false, false, false, true, true, true]];
  for (const b of modes) expect(await run(`touch f\nchmod ${octal(b)} f\nstat -c '%A' f`)).toBe(`-${symbolic(b)}\n`);
});

it("a folder lets its owner list, enter and change exactly as the lab says", async () => {
  for (let m = 0; m < 8; m++) {
    const [r, w, x] = [!!(m & 4), !!(m & 2), !!(m & 1)];
    const got = await run(`mkdir d\necho hi > d/f\nchmod ${m}00 d\nls d > /dev/null 2>&1 && echo list\ncat d/f > /dev/null 2>&1 && echo enter\ntouch d/new 2> /dev/null && echo change\nchmod 700 d`);
    const c = folderCan(r, w, x);
    expect(got).toBe([c.list && "list", c.enter && "enter", c.change && "change"].filter(Boolean).map((s) => `${s}\n`).join(""));
  }
}, 30_000);

it("the password is visible where the leak lab says", async () => {
  const upload = ["cat > up.sh <<'END'", 'p=$(< pw.txt)', 'l=$(tr "\\0" " " < /proc/$$/cmdline)', '[[ $l == *"$p"* ]] && echo ps', 'bash -c \'[[ ${PW:-} == "$(< pw.txt)" ]] && echo child\'', 'cat > /dev/null', "END", 'upload() { bash up.sh "$@"; }'].join("\n");
  for (let i = 0; i < PASS_WAYS.length; i++) {
    const got = await run(`${upload}\necho 'Lib-2026-night' > pw.txt\nIFS= read -r pw < pw.txt\nset -x\n${PASS_WAYS[i].call}\n{ set +x; } 2> /dev/null\necho "$pw" > /dev/null`);
    const lines = got.split("\n");
    expect(lines.includes("ps")).toBe(SEES[i][0]);
    expect(lines.includes("child")).toBe(SEES[i][1]);
    expect(lines.some((l) => l.startsWith("+") && l.includes("Lib-2026-night"))).toBe(SEES[i][2]);
    expect(PASS_WAYS[i].call.includes("Lib-2026-night")).toBe(SEES[i][3]);
  }
}, 30_000);

it("each way of using a hostile name prints what the lab shows", async () => {
  for (let i = 0; i < ATTACK_INPUTS.length; i++) for (let w = 0; w < ATTACK_WAYS.length; w++) {
    const got = await run(`printf '%s\\n' 'Ana Lee' 'Bo Chan' 'Ines Diaz' > members.txt\nname_rule='^[A-Za-z][A-Za-z ]*$'\nname='${ATTACK_INPUTS[i]}'\n{ ${ATTACK_WAYS[w].code}; } < /dev/null`);
    expect(got.trimEnd()).toBe(ATTACK_OUT[i][w]);
  }
}, 60_000);

it("the glued line of the old script runs a hostile branch as code", async () => {
  const got = await run(`printf '%s\\n' 'hill Dune' > loans.txt\nbranch="x' loans.txt; echo HACKED; echo '"\n${REVIEW_LINES[6].code}\necho "$count"`);
  expect(got).toContain("HACKED");
  expect(await run(`printf '%s\\n' 'hill Dune' 'hill Emma' > loans.txt\nbranch=hill\n${REVIEW_LINES[6].code}\necho "$count"`)).toBe("2\n");
}, 30_000);
