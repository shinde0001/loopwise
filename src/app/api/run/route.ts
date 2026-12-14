import { route } from "@/lib/api";
import { explainRun } from "@/lib/diagnostics/explain";
import { programSchema } from "@/lib/requests";
import { runner } from "@/lib/runner";

export const POST = route(programSchema, async (body) => {
  const result = await runner.run(body);
  return { ...result, explanations: explainRun(result) };
});
