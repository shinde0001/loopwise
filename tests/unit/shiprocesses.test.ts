import { expect, it } from "vitest";
import { batchSh, BRANCHES, HANDLERS, NAMES, ROUTES, routeSh, SIGNALS, signalSh, SIZES, SPLITS, waitScript, WAITS, waitSh, workerScript } from "@/components/lesson/shiprocesses";
import { runner } from "@/lib/runner";

const run = async (code: string) => (await runner.run({ language: "bash", code, stdin: "" })).stdout;
const lines = (s: string) => s.split("\n").filter(Boolean);

it("signal lab matches real signals", async () => {
  for (const s of SIGNALS) for (const h of HANDLERS) {
    const r = signalSh(s, h);
    const got = await run(`cat > worker.sh <<'END'\n${workerScript(s, h)}\nEND\n{ bash worker.sh; st=$?; } 2>/dev/null\necho "@@ $st"\n[[ -e work.lock ]] && echo lock`);
    expect(lines(got), `${s} ${h}`).toEqual([...r.screen, `@@ ${r.status}`, ...(r.lock ? ["lock"] : [])]);
  }
}, 90_000);

it("wait lab matches the real script", async () => {
  for (const way of WAITS) for (let bits = 0; bits < 8; bits++) {
    const down = BRANCHES.map((_, i) => !!(bits & (1 << i)));
    expect(lines(await run(waitScript(down, way)))).toEqual(waitSh(down, way));
  }
}, 90_000);

it("route lab matches real redirections", async () => {
  for (const route of ROUTES) {
    const r = routeSh(route);
    const got = await run(`talk() { echo good; echo bad >&2; }\ntalk ${route}\necho '@@'\n[[ -e log ]] && cat log`);
    const [screen, file] = got.split("@@\n");
    expect([lines(screen), lines(file)], route).toEqual([r.screen, r.file]);
  }
}, 90_000);

it("batch lab matches real xargs", async () => {
  for (const split of SPLITS) for (const size of SIZES) {
    const sep = split === "-0" ? "\\0" : "\\n";
    const got = await run(`printf '%s${sep}' ${NAMES.map((n) => `'${n}'`).join(" ")} | xargs ${split === "-0" ? "-0" : ""} ${size === "all" ? "" : size} bash -c 'printf "[%s]" "$@"; echo' _`);
    expect(lines(got)).toEqual(batchSh(split, size).map((r) => r.map((a) => `[${a}]`).join("")));
  }
}, 60_000);
