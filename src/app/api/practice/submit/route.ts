import { z } from "zod";
import { route } from "@/lib/api";
import { submitPractice } from "@/lib/tutor/practice";

export const POST = route(z.object({ id: z.uuid(), code: z.string().max(50_000) }), async ({ id, code }, user) =>
  (await submitPractice(user.id, id, code)) ?? { gone: true });
