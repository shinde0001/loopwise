import { expect, it } from "vitest";
import { readLesson } from "../../src/lib/content/load";
import { publicExercise } from "../../src/lib/content/public";
import { ask, TutorError } from "../../src/lib/tutor/gemini";
import { material, SYSTEM } from "../../src/lib/tutor/prompt";

const KEY = "AIzaTESTKEY_0123456789abcdef";
const fake = (status: number, body: unknown, seen: { url?: string; init?: RequestInit } = {}) =>
  (async (url: string, init: RequestInit) => { seen.url = url; seen.init = init; return new Response(JSON.stringify(body), { status }); }) as unknown as typeof fetch;
const call = (fetcher: typeof fetch) => ask({ key: KEY, model: "gemini-3.1-flash-lite", system: "s", messages: [{ role: "user", text: "hi" }], fetcher });
const fails = async (fetcher: typeof fetch) => { try { await call(fetcher); } catch (e) { return (e as TutorError).kind; } return "no error"; };

it("sends the key in a header, never in the address, and reads the answer", async () => {
  const seen: { url?: string; init?: RequestInit } = {};
  expect(await call(fake(200, { candidates: [{ content: { parts: [{ text: "Look at " }, { text: "line 5." }] } }] }, seen))).toBe("Look at line 5.");
  expect(seen.url).not.toContain(KEY);
  expect((seen.init!.headers as Record<string, string>)["x-goog-api-key"]).toBe(KEY);
  expect(seen.url).toContain("/models/gemini-3.1-flash-lite:generateContent");
});

it("names each kind of problem, and no message contains the key", async () => {
  expect(await fails(fake(400, { error: { status: "INVALID_ARGUMENT", details: [{ reason: "API_KEY_INVALID" }] } }))).toBe("bad_key");
  expect(await fails(fake(403, {}))).toBe("bad_key");
  expect(await fails(fake(429, {}))).toBe("limit");
  expect(await fails(fake(404, {}))).toBe("model");
  expect(await fails(fake(200, { candidates: [] }))).toBe("blocked");
  expect(await fails((async () => { throw new Error(`network down ${KEY}`); }) as unknown as typeof fetch)).toBe("offline");
  try { await call(fake(500, {})); } catch (e) { expect(String(e) + JSON.stringify(e)).not.toContain(KEY); }
});

it("tells Gemini the task and the visible tests, but never solutions or hidden tests", () => {
  const l = readLesson("c", "beginner", "for-loops")!;
  for (const e of l.exercises) {
    const m = material({ lessonTitle: l.title, exercise: publicExercise(e, l.starters[e.id]), code: "int main(void) {}" }, "hint", { rung: 0 });
    expect(m).toContain(e.task.slice(0, 30));
    expect(m).not.toContain(e.solutionNotes.slice(0, 30));
    expect(m).not.toContain(l.solutions[e.id].trim().split("\n").slice(3, 5).join("\n"));
    for (const t of e.tests.filter((x) => x.hidden)) expect(m).not.toContain(t.about);
    for (const t of e.tests.filter((x) => !x.hidden)) expect(m).toContain(JSON.stringify(t.expect));
  }
  expect(SYSTEM).toMatch(/Never write the complete solution/);
});
