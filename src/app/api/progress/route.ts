import { z } from "zod";
import { route } from "@/lib/api";
import { lessonKey } from "@/lib/content/load";
import { saveStep } from "@/lib/mastery/progress";
import { lessonFrom, lessonRef } from "@/lib/requests";

export const POST = route(z.object({ ref: lessonRef, step: z.number().int().min(0).max(9) }), async ({ ref, step }, user) => {
  saveStep(user.id, lessonKey(lessonFrom(ref)), step);
  return { ok: true };
});
