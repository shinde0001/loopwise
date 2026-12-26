import { describe, expect, it } from "vitest";
import { libOutcome, libProgram, WAYS, type Way } from "@/components/lesson/cppilibs";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "cpp", code, stdin: "" });
const ways = Object.values(WAYS).flat() as Way[];

describe("the include lab", () => {
  it("stops in the stage that the lab names, with that message, for every way", async () => {
    for (const way of ways) {
      const r = await run(libProgram(way));
      const want = libOutcome(way);
      if (want.stage === "done") {
        expect([way, r.status]).toEqual([way, "ok"]);
        expect(r.stdout).toBe(want.out);
      } else {
        expect([way, r.status]).toEqual([way, "compile_error"]);
        const text = r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message).join(" | ");
        expect(text).toContain(want.message);
        // The compiler names the header, the linker has no line number.
        const lined = r.diagnostics.some((d) => d.severity === "error" && typeof d.line === "number");
        expect([way, lined]).toEqual([way, want.stage === "compiler"]);
      }
    }
  }, 300_000);
});
