import { expect, it } from "vitest";
import { readLesson } from "../../src/lib/content/load";
import { TutorError } from "../../src/lib/tutor/gemini";
import { material } from "../../src/lib/tutor/prompt";
import { makePractice, submitPractice } from "../../src/lib/tutor/practice";
import { keySchema } from "../../src/lib/requests";

const lesson = readLesson("c", "beginner", "for-loops")!;
const program = (body: string) => `#include <stdio.h>\n\nint main(void) {\n    int n;\n    scanf("%d", &n);\n${body}\n    return 0;\n}\n`;
const solution = program(`    for (int i = 1; i <= n; i++) {\n        printf("Bag %d\\n", i);\n    }`);
const good = {
  title: "Bags on the belt", story: "A small airport numbers the bags on the belt.", task: "Read n. Print one line for each bag.", hint: "Which numbers does i take?",
  starter: program("    printf(\"%d\\n\", n);"), solution, notes: "The loop counts from 1 to n.",
  tests: [{ about: "three bags", stdin: "3\n", expect: "Bag 1\nBag 2\nBag 3\n" }, { about: "one bag", stdin: "1\n", expect: "Bag 1\n" }, { about: "SECRET no bags", stdin: "0\n", expect: "\n" }],
};
/** A fake Gemini that gives these answers, one after the other. */
const gemini = (answers: unknown[], seen: string[] = []) => (async (_: string, init: RequestInit) => {
  seen.push(String(init.body));
  const a = answers.shift();
  return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: typeof a === "string" ? a : JSON.stringify(a) }] } }] }));
}) as unknown as typeof fetch;
const make = (fetcher: typeof fetch) => makePractice({ userId: "asha", lesson, key: "k".repeat(30), model: "m", known: ["What a program is"], fetcher });
const refused = async (p: Promise<unknown>) => { try { await p; } catch (e) { return (e as TutorError).kind; } return "shown"; };

it("shows an exercise that passes its own tests, without its solution or hidden tests", async () => {
  const seen: string[] = [];
  const e = await make(gemini([good], seen));
  expect(e.samples).toHaveLength(2);
  expect(e.hiddenCount).toBe(1);
  expect(JSON.stringify(e)).not.toMatch(/SECRET|i <= n|counts from 1/);
  expect(seen[0]).not.toContain(lesson.exercises[0].solutionNotes.slice(0, 30));

  expect(await submitPractice("someone else", e.id, solution)).toBeNull();
  for (let i = 1; i <= 3; i++) {
    const r = (await submitPractice("asha", e.id, good.starter))!;
    expect(r.status).toBe("failed");
    expect(!!r.solution).toBe(i === 3); // it opens after three real attempts
  }
  expect((await submitPractice("asha", e.id, solution))!.status).toBe("passed");
}, 60_000);

it("never shows an exercise that is wrong, and lets Gemini repair it once", async () => {
  const wrong = { ...good, tests: [{ about: "three bags", stdin: "3\n", expect: "Bag 0\nBag 1\nBag 2\n" }] };
  const seen: string[] = [];
  expect((await make(gemini([wrong, good], seen))).title).toBe(good.title);
  expect(seen[1]).toContain("did not pass your own tests");
  expect(await refused(make(gemini([wrong, wrong])))).toBe("unproved");
  expect(await refused(make(gemini(["not json", { ...good, starter: solution }])))).toBe("unproved"); // the starter would give it away
}, 60_000);

it("accepts old and new Gemini keys, and asks for feedback without the model answer", () => {
  expect(keySchema.safeParse("AIzaTESTKEY_0123456789abcdef").success).toBe(true);
  expect(keySchema.safeParse("AQ.TESTKEY_0123456789abcdef").success).toBe(true);
  expect(keySchema.safeParse("bad key with spaces 12345").success).toBe(false);
  const m = material({ lessonTitle: lesson.title, ownWords: lesson.ownWords.prompt }, "words", { question: "A loop repeats." });
  expect(m).toContain("A loop repeats.");
  expect(m).not.toContain(lesson.ownWords.model.slice(0, 30));
});
