import { readFileSync } from "node:fs";
import { runner } from "@/lib/runner";
import { explainRun } from "@/lib/diagnostics/explain";
for (const f of process.argv.slice(2)) {
  const r = await runner.run({ language: "cpp", code: readFileSync(f, "utf8"), stdin: "" });
  console.log("==", f.split("/").pop(), r.status, JSON.stringify(r.stdout), JSON.stringify(explainRun(r).map((e) => [e.mistake, e.title, e.why, e.fix, e.line])), r.diagnostics.map((d) => d.line + ": " + d.message).join(" | "), r.stderr.slice(0, 300));
}
