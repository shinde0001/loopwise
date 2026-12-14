import { route } from "@/lib/api";
import { explainRun } from "@/lib/diagnostics/explain";
import { programSchema } from "@/lib/requests";
import { runner } from "@/lib/runner";

export const POST = route(programSchema, async (body) => {
  const t = await runner.trace(body);
  const status = t.status === "ok" ? ("ok" as const) : t.status;
  return { ...t, explanations: explainRun({ status, diagnostics: t.diagnostics, stderr: "", signal: null }) };
});
