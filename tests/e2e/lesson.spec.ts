import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import Database from "better-sqlite3";
import { expect, test, type Locator, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { parse } from "yaml";
import { publicQuestion } from "../../src/lib/content/public";
import type { LessonData, Question, TaskData } from "../../src/lib/content/schema";

// Several parts of these tests can run at the same time, each with its own server and database (see scripts/e2e.sh).
const PORT = Number(process.env.E2E_PORT ?? 3100), LOCAL = PORT + 1;
const DATA = `data/e2e-${PORT}`;
const LEVEL_OF = new Map<string, string>();
/** The course the running test is about. Tests for one lesson or page use C. */
let LANG = "c";
const EXT: Record<string, string> = { c: "c", cpp: "cpp", python: "py", bash: "sh", rust: "rs" };
/** Every course the robot goes through. */
const COURSES = [["c", "beginner"], ["c", "intermediate"], ["c", "advanced"], ["c", "ai"], ["python", "beginner"], ["bash", "beginner"], ["cpp", "beginner"], ["python", "intermediate"], ["rust", "beginner"], ["rust", "intermediate"], ["rust", "advanced"], ["bash", "intermediate"], ["cpp", "intermediate"], ["cpp", "advanced"], ["python", "advanced"], ["bash", "advanced"], ["python", "ai"], ["cpp", "ai"], ["python", "deep"], ["bash", "ai"], ["rust", "ai"]] as const;
const courseName = (language: string, level: string) => (language === "c" ? level : `${language} ${level}`);
test.beforeEach(() => { LANG = "c"; });
const dirOf = (lesson: string) => `content/${LANG}/${LEVEL_OF.get(`${LANG}/${lesson}`) ?? "beginner"}/${lesson}`;
const dataOf = (lesson: string) => parse(readFileSync(`${dirOf(lesson)}/lesson.yaml`, "utf8")) as LessonData;
const solutionOf = (lesson: string, id: string) => readFileSync(`${dirOf(lesson)}/exercises/${id}.solution.${EXT[LANG]}`, "utf8");
/** Every written lesson of a level, in course order. */
const lessonsOf = (level: string) => {
  const map = parse(readFileSync(`content/maps/${LANG}-${level}.yaml`, "utf8")) as { modules: { lessons: { id: string }[] }[] };
  return map.modules.flatMap((m) => m.lessons.map((l) => l.id)).filter((id) => { LEVEL_OF.set(`${LANG}/${id}`, level); return existsSync(dirOf(id)); });
};
const FIRST = lessonsOf("beginner");
/** E2E_PART=2/3 takes the second third of a level. Without it, all lessons. */
const part = (all: string[]) => {
  const [n, of] = (process.env.E2E_PART ?? "1/1").split("/").map(Number);
  return all.slice(Math.floor(((n - 1) * all.length) / of), Math.floor((n * all.length) / of));
};
const data = dataOf("for-loops");
const URL = "/learn/c/beginner/for-loops";
const solution = (id: string) => solutionOf("for-loops", id);
// As on the page: stars inside backticks are code, outside they mark strong words.
const plain = (s: string) => s.split("`").map((part, i) => (i % 2 ? part : part.replaceAll("**", ""))).join("");

/** Everything that keeps people with a screen reader, a keyboard or weak eyes out. */
async function barriers(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  return violations.flatMap((v) => v.nodes.slice(0, 3).map((n) => `${v.id}: ${n.target.join(" ")} ${n.any[0]?.message ?? n.all[0]?.message ?? ""}`));
}
async function signUp(page: Page) {
  await page.goto("/login");
  await page.getByLabel("Your name").fill("Asha");
  await page.getByLabel("Email").fill(`asha${Date.now()}${Math.random()}@example.com`);
  await page.getByLabel("Password").fill("correct horse battery");
  // The server allows only a few sign-ups every ten seconds, so this may need a second try.
  await expect(async () => {
    if (page.url().endsWith("/login")) await page.getByRole("button", { name: "Create account" }).click();
    await page.waitForURL("**/learn/c/beginner", { timeout: 4_000 });
  }).toPass({ timeout: 40_000 });
}
/** Marks every lesson before this one as complete, for the newest student. */
function openLesson(lesson: string, data = DATA, level = LEVEL_OF.get(`${LANG}/${lesson}`) ?? "beginner") {
  const d = new Database(`${data}/loopwise.db`, { fileMustExist: true });
  const { id } = d.prepare("select id from user order by created_at desc, rowid desc limit 1").get() as { id: string };
  const add = d.prepare("insert or replace into lesson_progress(user_id, lesson_id, furthest_step, check_score, completed_at, updated_at) values(?, ?, 9, 100, ?, ?)");
  const all = lessonsOf(level);
  for (const l of (all.includes(lesson) ? all.slice(0, all.indexOf(lesson)) : all)) add.run(id, `${LANG}/${level}/${l}`, 1, 1);
  d.close();
}
/** An option can lie half under the fixed bar at the bottom, where a click on its middle hits the bar. So it is scrolled to the middle first. */
async function pick(box: Locator, n: number) {
  const option = box.getByRole("radio").nth(n);
  await option.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  await option.click();
  await expect(option).toHaveAttribute("aria-checked", "true");
}
async function answer(box: Locator, q: Question) {
  // Two options can differ only by spaces, which a name does not keep. So the option is taken by its place on the page, which is shuffled.
  if (q.type === "choice") await pick(box, publicQuestion(q).choices!.findIndex((c) => q.options[c.id].correct));
  if (q.type === "output") await box.getByRole("textbox").fill(q.answer);
  if (q.type === "blank") await box.getByRole("textbox").fill(q.accept[0]);
  if (q.type === "bug") await box.getByRole("button", { name: new RegExp(`^Line ${q.line}:`) }).click();
  if (q.type === "order") for (const l of q.lines) await box.getByRole("group", { name: "Lines to choose from" }).locator("button", { hasText: new RegExp(`^${l.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&").replace(/"/g, "\\x22").replace(/'/g, "\\x27")}$`) }).first().click();
}
const box = (page: Page, prompt: string) => page.locator("section.box", { has: page.getByText(plain(prompt), { exact: true }) }).last();
async function type(scope: Locator, code: string) {
  await scope.locator(".cm-content").fill(code);
}

/** Does everything a student does, from the first step to "Lesson complete". */
async function complete(page: Page, lesson: string) {
  const data = dataOf(lesson);
  const next = page.getByRole("button", { name: "Continue", exact: true });
  const mdx = readFileSync(`${dirOf(lesson)}/lesson.mdx`, "utf8").split(/^=== /m).slice(1);

  for (const [i, step] of mdx.entries()) {
    if (step.startsWith("prove")) break;
    for (const [, id] of step.matchAll(/<Ask id="([^"]+)"/g)) {
      const q = data.asks.find((a) => a.id === id)!;
      const b = box(page, q.prompt);
      await answer(b, q);
      await b.getByRole("button", { name: "Check", exact: true }).click();
      await expect(b.getByText("Right.", { exact: true }), id).toBeVisible();
    }
    for (const [, id] of step.matchAll(/<Exercise id="([^"]+)"/g)) {
      const e = data.exercises.find((x) => x.id === id)!;
      const b = page.getByRole("region", { name: `Exercise: ${e.title}` });
      await type(b, solutionOf(lesson, id));
      await b.getByRole("button", { name: "Submit" }).click();
      await expect(b.getByText(/^Solved\. (All|The screen)/), id).toBeVisible({ timeout: 30_000 });
    }
    if (i < mdx.length - 1) await next.click();
  }

  // First a failed check, then a passed one.
  const check = page.getByRole("region", { name: "Lesson check" });
  for (const q of data.check) {
    const part = check.locator(".pad", { has: page.getByText(plain(q.prompt), { exact: true }) });
    if (q.type === "choice") await pick(part, publicQuestion(q).choices!.findIndex((c) => !q.options[c.id].correct));
    else if (q.type === "output" || q.type === "blank") await part.getByRole("textbox").fill("no");
    else await answer(part, q);
  }
  await check.getByRole("button", { name: "Check my answers" }).click();
  await expect(check.getByText(/You need 80%/)).toBeVisible();
  for (const q of data.check.filter((x) => ["choice", "output", "blank"].includes(x.type))) await answer(check.locator(".pad", { has: page.getByText(plain(q.prompt), { exact: true }) }), q);
  await check.getByRole("button", { name: "Check my answers" }).click();
  await expect(check.getByText("You scored 100%.")).toBeVisible();
  await next.click();
  await expect(page.getByText("Lesson complete", { exact: true })).toBeVisible();
}

test("a student can complete the whole lesson", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await signUp(page);
  // A new student who wants to skip ahead is told why this lesson is closed, and where to begin.
  await page.goto(URL);
  await expect(page.getByText(/“for loops” is still closed\..*Your place is “What a program is”/)).toBeVisible();
  openLesson("for-loops");
  await page.goto("/learn/c/beginner");
  await page.getByRole("link", { name: "for loops", exact: true }).click();
  await complete(page, "for-loops");
  await page.getByRole("region", { name: "Your result" }).getByRole("link", { name: "Course map" }).click();
  await expect(page.locator("li.done", { hasText: "for loops" })).toBeVisible();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Well done. Ready for the next one?" })).toBeVisible();
  expect(errors).toEqual([]);
});

for (const [language, level] of COURSES) test(`a student can go through every ${courseName(language, level)} lesson, one after the other`, async ({ page }) => {
  LANG = language;
  const all = lessonsOf(level), LESSONS = part(all);
  test.setTimeout(3_600_000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await signUp(page);
  openLesson(LESSONS[0]);
  for (const lesson of LESSONS) {
    const after = all[all.indexOf(lesson) + 1];
    await page.goto(`/learn/${LANG}/${level}`);
    // The lesson after this one is still closed, so nobody skips ahead by accident.
    if (after) await expect(page.locator(`a[href$="/${after}"]`)).toHaveCount(0);
    await page.locator(`li a[href$="/${lesson}"]`).first().click();
    await page.waitForURL(`**/${lesson}`);
    const html = await (await page.request.get(page.url())).text();
    const d = dataOf(lesson);
    // React writes & < > " ' as entities in the HTML, and as \u0026 and friends in the page data.
    const t = d.exercises[0].title;
    const forms = [t, t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;"), t.replace(/&/g, "\\u0026").replace(/</g, "\\u003c").replace(/>/g, "\\u003e")];
    expect(forms.some((f) => html.includes(f)), t).toBe(true);
    // The lesson may teach a fact in the same words. Only words that stand nowhere in its text would be a leak.
    const text = readFileSync(`${dirOf(lesson)}/lesson.mdx`, "utf8") + JSON.stringify((d as { example?: unknown }).example ?? "") + JSON.stringify([...d.asks, ...d.check].map((q) => (q.type === "choice" ? q.options.map((o) => o.text) : "")));
    const secret = (words: string, id: string) => { if (!text.includes(words)) expect(html, id).not.toContain(words); };
    for (const e of d.exercises) secret(e.solutionNotes.slice(0, 40), e.id);
    for (const q of [...d.asks, ...d.check]) secret(q.explain.slice(0, 35), q.id);
    await complete(page, lesson);
  }
  expect(errors).toEqual([]);

});

for (const [language, level] of COURSES) test(`every ${courseName(language, level)} lesson fits its screen and is open to everybody`, async ({ page }) => {
  LANG = language;
  test.setTimeout(3_600_000);
  const LESSONS = part(lessonsOf(level));
  await signUp(page);
  openLesson("", DATA, level); // every lesson
  const bad: string[] = [];
  for (const [name, width, theme] of [["desktop-light", 1280, "light"], ["desktop-dark", 1280, "dark"], ["phone-light", 390, "light"]] as const) {
    await page.setViewportSize({ width, height: 850 });
    await page.evaluate((t) => localStorage.setItem("theme", t), theme);
    for (const lesson of LESSONS) {
      await page.goto(`/learn/${LANG}/${level}/${lesson}`);
      for (const label of ["The problem", "The idea", "Look inside", "Read it", "Predict it", "Write it", "Solve it", "Use it well", "Prove it", "What comes next"]) {
        await page.getByRole("button", { name: label, exact: true }).click();
        await page.waitForTimeout(100);
        const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (wide > 0) bad.push(`${name} ${lesson} ${label}: ${wide}px too wide`);
        if (name !== "phone-light") bad.push(...(await barriers(page)).map((b) => `${name} ${lesson} ${label}: ${b}`));
        if (label === "Look inside" || lesson === LESSONS[0]) await page.screenshot({ path: `test-results/shots/${name}-${lesson}-${label.replaceAll(" ", "-")}.png`, fullPage: true });
      }
    }
  }
  expect([...new Set(bad)]).toEqual([]);
});

test("a project grows step by step, and a challenge ends with a debrief", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await signUp(page);
  await page.goto("/learn/c/beginner/task/night-shift");
  await expect(page.getByText(/“The night shift” is still closed/)).toBeVisible();
  openLesson("why-functions");

  const yaml = (id: string) => parse(readFileSync(`content/c/beginner/tasks/${id}.yaml`, "utf8")) as TaskData;
  const solve = async (s: TaskData["stages"][number], code = s.solution) => {
    const b = page.getByRole("region", { name: `Exercise: ${s.title}` });
    await type(b, code);
    await b.getByRole("button", { name: "Submit" }).click();
    return b;
  };
  for (const id of ["number-guessing-game", "night-shift"]) {
    const t = yaml(id);
    await page.goto("/learn/c/beginner");
    await page.getByRole("link", { name: t.title, exact: true }).click();
    await page.waitForURL(`**/task/${id}`);
    const html = await (await page.request.get(page.url())).text();
    expect(html).toContain(t.stages[0].title);
    for (const s of t.stages) {
      expect(html).not.toContain(s.solutionNotes.slice(0, 40));
      for (const x of s.tests.filter((y) => y.hidden)) expect(html).not.toContain(x.about);
    }
    expect(html).not.toContain(t.debrief.spot.slice(0, 30));
    if (t.kind === "challenge") await page.getByRole("button", { name: "Start the clock" }).click();
    const wrong = t.stages[0].wrong[0];
    await expect((await solve(t.stages[0], t.stages[0].solution.replace(wrong.find, wrong.put))).getByText(/of \d+ tests passed/)).toBeVisible({ timeout: 20_000 });
    for (const [i, s] of t.stages.entries()) {
      await expect((await solve(s)).getByText(/^Solved\. All/), s.id).toBeVisible({ timeout: 20_000 });
      if (t.stages[i + 1]) {
        await page.getByRole("button", { name: `Go on with step ${i + 2}` }).click();
        // The program comes along into the next step.
        await expect(page.locator(".cm-content")).toContainText("secret");
      }
    }
    await expect(page.getByRole("region", { name: "Debrief" })).toBeVisible();
    if (t.kind === "challenge") await expect(page.getByText(/^Solved in \d+ min \d+ s\.$/)).toBeVisible();
    for (const [name, width, theme] of [["light", 1280, "light"], ["dark", 1280, "dark"], ["phone", 360, "light"]] as const) {
      await page.setViewportSize({ width, height: 850 });
      await page.evaluate((x) => localStorage.setItem("theme", x), theme);
      await page.reload();
      await page.waitForTimeout(200);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${id} ${name}`).toBeLessThanOrEqual(0);
      await page.screenshot({ path: `test-results/shots/task-${id}-${name}.png`, fullPage: true });
    }
    await page.setViewportSize({ width: 1280, height: 850 });
  }
  await page.goto("/learn/c/beginner");
  await expect(page.locator("li.done", { hasText: "The night shift" })).toBeVisible();
  await page.screenshot({ path: "test-results/shots/task-map.png", fullPage: true });
  expect(errors).toEqual([]);
});

test("the AI teacher helps with the student's own key, and never sees answers", async ({ page }) => {
  // A fake Gemini that records what it receives.
  const seen: { key: string; body: string }[] = [];
  let reply = 200, text = "What does `i <= n` do when n is 0?";
  const fake = createServer((req, res) => {
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", () => {
      seen.push({ key: String(req.headers["x-goog-api-key"]), body });
      res.writeHead(reply, { "content-type": "application/json" });
      res.end(JSON.stringify(reply === 200 ? { candidates: [{ content: { parts: [{ text }] } }] } : {}));
    });
  });
  await new Promise<void>((r) => fake.listen(PORT + 99, "127.0.0.1", r));
  try {
    await signUp(page);
    openLesson("for-loops");
    await page.goto(URL);
    await page.getByRole("button", { name: "Solve it" }).click();
    const b = page.getByRole("region", { name: "Exercise: The ticket machine" });
    await expect(b.getByRole("link", { name: /Add your free Gemini key/ })).toBeVisible();

    const key = "AQ.FAKE_KEY_for_tests_0123456789";
    await page.goto("/settings");
    await page.getByLabel("Gemini key").fill(key);
    await page.getByRole("button", { name: "Save and test" }).click();
    await expect(page.getByText("It works.")).toBeVisible();

    await page.goto(URL);
    await page.getByRole("button", { name: "Solve it" }).click();
    const t = b.getByRole("region", { name: "AI teacher" });
    await t.getByRole("button", { name: "Hint 1 of 4" }).click();
    await expect(t.getByText("What does")).toBeVisible();
    await expect(t.getByRole("button", { name: "Hint 2 of 4" })).toBeVisible();
    const sent = seen.at(-1)!;
    expect(sent.key).toBe(key);
    const e = data.exercises.find((x) => x.id === "tickets")!;
    expect(sent.body).toContain("ticket");
    expect(sent.body).not.toContain(e.solutionNotes.slice(0, 30));
    for (const x of e.tests.filter((y) => y.hidden)) expect(sent.body).not.toContain(x.about);

    // Another exercise: proved on the server, then solved by the student.
    const frame = (body: string) => `#include <stdio.h>\n\nint main(void) {\n${body}\n    return 0;\n}\n`;
    const solved = frame('    for (int i = 1; i <= 3; i++) {\n        printf("Bag %d\\n", i);\n    }');
    text = JSON.stringify({ title: "Bags on the belt", story: "An airport numbers its bags.", task: "Print three bags with a loop.", hint: "Where does i start?", starter: frame("    "), solution: solved, notes: "PRACTICE-SECRET note", tests: [{ about: "the belt", stdin: "", expect: "Bag 1\nBag 2\nBag 3\n" }] });
    await page.getByRole("button", { name: "Give me an exercise" }).click();
    const p = page.getByRole("region", { name: "Exercise: Bags on the belt" });
    await expect(p).toBeVisible({ timeout: 30_000 });
    expect(await page.content()).not.toContain("PRACTICE-SECRET");
    await type(p, solved);
    await p.getByRole("button", { name: "Submit" }).click();
    await expect(p.getByText(/^Solved\./)).toBeVisible({ timeout: 30_000 });

    // Feedback on the student's own words. The model answer is not sent.
    text = "You named the counter. That is right.";
    await page.getByRole("button", { name: "Prove it" }).click();
    const w = page.getByRole("region", { name: "In your own words" });
    await w.getByRole("textbox").fill("A for loop repeats a block and counts with a variable.");
    await w.getByRole("button", { name: "Compare with a model answer" }).click();
    await w.getByRole("button", { name: /Ask the AI teacher/ }).click();
    await expect(w.getByText("You named the counter.")).toBeVisible();
    expect(seen.at(-1)!.body).not.toContain(data.ownWords.model.slice(0, 40));
    await page.getByRole("button", { name: "Solve it" }).click();

    reply = 429;
    await t.getByRole("textbox", { name: "Your question to the teacher" }).fill("Why do I need a loop?");
    await t.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(t.getByText(/free Gemini limit is used up/)).toBeVisible();
  } finally {
    fake.close();
  }
});

test("finished lessons come back as reviews, and the progress page shows what is known", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await signUp(page);
  await page.goto("/review");
  await expect(page.getByText("No reviews yet.")).toBeVisible();
  openLesson("printf"); // the ten lessons before it are complete, so they are due tomorrow at the latest
  await page.goto("/review");
  await expect(page.getByRole("link", { name: /^Review \(10\)$/ })).toBeVisible();
  for (let n = 0; n < 2; n++) {
    const set = page.getByRole("region", { name: /^Review: / });
    const title = (await set.getAttribute("aria-label"))!.slice("Review: ".length);
    const lesson = FIRST.find((l) => dataOf(l).title === title)!;
    const qs = [...dataOf(lesson).check, ...dataOf(lesson).asks];
    for (const part of await set.locator(".pad:has(.prompt)").all()) {
      const text = await part.locator(".prompt").first().innerText();
      const q = qs.find((x) => plain(x.prompt).replace(/\s+/g, " ") === text.replace(/\s+/g, " "))!;
      expect(q, text).toBeTruthy();
      if (n === 0) await answer(part, q); // the first one right, the second one wrong
      else if (q.type === "choice") await part.getByRole("radio", { name: plain(q.options.find((o) => !o.correct)!.text), exact: true }).click();
      else if (q.type === "output" || q.type === "blank") await part.getByRole("textbox").fill("wrong");
      else await answer(part, q);
    }
    await set.getByRole("button", { name: "Check my answers" }).click();
    await expect(set.getByText(n === 0 ? /next review of this lesson is in 3 days/ : /comes back tomorrow|next review/)).toBeVisible();
    await set.getByRole("button", { name: "Next" }).click();
    await expect(page.getByRole("region", { name: `Review: ${title}` })).toHaveCount(0);
  }
  await expect(page.getByRole("link", { name: /^Review \(8\)$/ })).toBeVisible();

  await page.getByRole("link", { name: "Progress", exact: true }).click();
  await expect(page.getByText("10", { exact: true }).first()).toBeVisible();
  await expect(page.locator(".badges li.got", { hasText: "First program" })).toBeVisible();
  await expect(page.locator(".badges li:not(.got)", { hasText: "Builder" })).toBeVisible();
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ["/progress", "/review"]) {
      await page.goto(path);
      const wide = await page.evaluate(() => [...document.querySelectorAll("body *")]
        .filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1 && !e.closest(".tiles"))
        .slice(0, 3).map((e) => `${e.tagName}.${e.className} ${(e.textContent ?? "").slice(0, 40)}`));
      expect(wide, `${path} ${width}`).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${path} ${width}`).toBeLessThanOrEqual(0);
      await page.screenshot({ path: `test-results/shots/${path.slice(1)}-${width}.png`, fullPage: true });
    }
  }
  expect(errors).toEqual([]);
});

test("mistakes get useful help", async ({ page }) => {
  await signUp(page);
  openLesson("for-loops");
  await page.goto(URL);
  await page.getByRole("button", { name: "Solve it" }).click();
  const b = page.getByRole("region", { name: "Exercise: The ticket machine" });
  const submit = b.getByRole("button", { name: "Submit" });

  await type(b, solution("tickets").replace('i);\n', 'i)\n'));
  await submit.click();
  await expect(b.getByText(/A semicolon is missing/)).toBeVisible({ timeout: 20_000 });
  await expect(b.locator(".cm-problem")).toContainText("printf");

  await type(b, solution("tickets").replace("i <= n", "i < n"));
  await submit.click();
  await expect(b.getByText(/One line is missing/)).toBeVisible({ timeout: 20_000 });

  await type(b, solution("tickets").replace("i++", "i--").replace('printf("Ticket %d\\n", i);', ""));
  await b.getByRole("button", { name: "Run", exact: true }).click();
  await expect(b.locator(".tip").first()).toBeVisible({ timeout: 20_000 });

  // Wrong only for the hidden case n = 0: says what it is about, not what it is.
  await type(b, solution("tickets").replace("for (int i = 1;", 'if (n == 0) printf("none");\n    for (int i = 1;'));
  await submit.click();
  await expect(b.getByText("no customers at all")).toBeVisible({ timeout: 20_000 });
  await expect(b.getByText(/Its input is hidden/)).toBeVisible();
});

test("the visualizer steps through a program", async ({ page }) => {
  await signUp(page);
  openLesson("for-loops");
  await page.goto(URL);
  await page.getByRole("button", { name: "Look inside" }).click();
  await page.getByRole("button", { name: "Start the program" }).click();
  const t = page.getByRole("region", { name: "Step through the program" });
  const next = t.getByRole("button", { name: "Next" });
  await next.click();
  await expect(t.getByText(/i is now 1\. Next: line 5/)).toBeVisible();
  await next.click();
  await expect(t.getByText(/Printed "Note 1\\n"/)).toBeVisible();
  await next.click();
  await expect(t.getByText(/i changed from 1 to 2/)).toBeVisible();
  while (await next.isEnabled()) await next.click();
  await expect(t.getByText(/The program has finished/)).toBeVisible();
});

test("line numbers stay next to their lines in every editor", async ({ page }) => {
  await signUp(page);
  openLesson("for-loops");
  await page.goto(URL);
  for (const step of ["Write it", "Solve it", "Use it well"]) {
    await page.getByRole("button", { name: step }).click();
    for (const editor of await page.locator(".cm-editor:visible").all()) {
      await editor.scrollIntoViewIfNeeded();
      await expect(async () => {
        const line = (await editor.locator(".cm-line").nth(8).boundingBox())!;
        const number = (await editor.locator(".cm-lineNumbers .cm-gutterElement", { hasText: /^9$/ }).boundingBox())!;
        expect(Math.abs(line.y - number.y)).toBeLessThan(3);
      }).toPass({ timeout: 2_000 });
    }
  }
});

test("answers stay on the server and strangers stay out", async ({ page, request }) => {
  expect((await request.post("/api/run", { data: { language: "c", code: "" } })).status()).toBe(403);
  expect((await request.post("/api/run", { data: { language: "c", code: "" }, headers: { origin: `http://127.0.0.1:${PORT}` } })).status()).toBe(401);
  await signUp(page);
  openLesson("for-loops");
  const evil = await page.request.post("/api/run", { data: { language: "c", code: "" }, headers: { origin: "https://evil.example" } });
  expect(evil.status()).toBe(403);
  const html = await (await page.request.get(URL)).text();
  expect(html).toContain("The ticket machine");
  for (const e of data.exercises) {
    expect(html).not.toContain(e.solutionNotes.slice(0, 40));
    for (const t of e.tests.filter((x) => x.hidden)) expect(html).not.toContain(t.about);
  }
  for (const q of [...data.asks, ...data.check]) expect(html, q.id).not.toContain(q.explain.slice(0, 35));
  expect(html).not.toContain(data.ownWords.model.slice(0, 40));
});

test("pages fit a phone and look right in both themes", async ({ page }) => {
  await signUp(page);
  openLesson("for-loops");
  for (const [name, width, theme] of [["desktop-light", 1280, "light"], ["desktop-dark", 1280, "dark"], ["phone-light", 390, "light"]] as const) {
    await page.setViewportSize({ width, height: 850 });
    await page.evaluate((t) => localStorage.setItem("theme", t), theme);
    const shot = async (what: string) => {
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(wide, `${name} ${what} is too wide`).toBeLessThanOrEqual(0);
      await page.screenshot({ path: `test-results/shots/${name}-${what}.png`, fullPage: true });
    };
    await page.goto("/"); await shot("home");
    await page.goto("/start");
    await page.getByRole("radio", { name: /^Never/ }).click();
    await page.getByRole("radio", { name: /do not know/ }).click();
    await expect(page.getByText("Start with C Beginner")).toBeVisible(); await shot("start");
    await page.goto("/learn/c/beginner"); await shot("map");
    await page.goto("/learn/c"); await shot("language");
    await page.goto("/learn/python/advanced"); await shot("planned");
    await page.goto("/playground"); await shot("playground");
    await page.goto(URL);
    for (const [label, what] of [["The problem", "open"], ["The idea", "idea"], ["Look inside", "inside"], ["Solve it", "solve"], ["Use it well", "judge"]]) {
      await page.getByRole("button", { name: label }).click();
      if (what === "inside") {
        await page.getByRole("button", { name: "Start the program" }).click().catch(() => {});
        await page.getByRole("region", { name: "Step through the program" }).getByRole("slider").fill("3");
      }
      // The large parts must also be there on a phone.
      if (what === "open") await expect(page.getByRole("group", { name: /cash machine/ })).toBeVisible();
      if (what === "solve") await expect(page.getByRole("region", { name: "Exercise: The ticket machine" })).toBeVisible();
      await page.waitForTimeout(150); // let the editors settle
      await shot(what);
    }
    await page.goto("/"); await shot("home-again");
  }
});

test("without accounts the platform opens directly and remembers progress", async ({ page, context, request }) => {
  const home = `http://127.0.0.1:${LOCAL}`;
  await page.goto(`${home}/login`);
  await expect(page).toHaveURL(`${home}/`);
  await expect(page.getByText(/Sign (in|out)/)).toHaveCount(0);
  // First visit: we ask. The search only promises what exists.
  await expect(page.getByRole("heading", { name: "What do you want to learn today?" })).toBeVisible();
  const ask = page.getByRole("textbox", { name: "Type what you want to learn" });
  await ask.fill("zebra");
  await expect(page.getByText(/Nothing found/)).toBeVisible();
  await ask.fill("what a program is");
  await expect(page.locator(".found a").first()).toContainText("What a program is");
  await ask.press("Enter");
  await expect(page).toHaveURL(`${home}/learn/c/beginner/what-is-a-program`);
  await expect(async () => {
    await page.goto(home);
    await expect(page.getByText("You stopped at step 1 of 10: The problem.")).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
  await page.getByRole("link", { name: "C", exact: true }).click();
  for (const level of ["Beginner", "Intermediate", "Advanced"]) await expect(page.getByRole("link", { name: level, exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Beginner", exact: true }).click();
  await page.getByRole("link", { name: "What a program is", exact: true }).click();
  const saved = page.waitForResponse((x) => x.url().endsWith("/api/progress") && x.request().postDataJSON().step === 1);
  await page.getByRole("button", { name: "Continue", exact: true }).click();
  await saved;
  await context.clearCookies();
  // From inside a lesson, Home is one click away.
  await page.getByRole("link", { name: "Home", exact: true }).click();
  await expect(page).toHaveURL(`${home}/`);
  // Coming back: we offer to go on.
  await expect(page.getByRole("heading", { name: "Welcome back. Shall we continue?" })).toBeVisible();
  await expect(page.getByText("You stopped at step 2 of 10: The idea.")).toBeVisible();
  await page.getByRole("link", { name: "Continue the lesson" }).click();
  await expect(page.getByRole("heading", { name: "A list of orders" })).toBeVisible();
  // Open to the person at this computer, still closed to other websites.
  const evil = await request.post(`${home}/api/run`, { data: { language: "c", code: "" }, headers: { origin: "https://evil.example" } });
  expect(evil.status()).toBe(403);
});

test("every language and level has a page", async ({ page }) => {
  for (const l of ["c", "cpp", "python"]) for (const path of ["", "/beginner", "/intermediate", "/advanced"]) {
    expect((await page.goto(`http://127.0.0.1:${LOCAL}/learn/${l}${path}`))!.status(), l + path).toBe(200);
  }
  expect((await page.goto(`http://127.0.0.1:${LOCAL}/learn/java`))!.status()).toBe(404);
});

test("only the student can stop the runaway machine, and the loop lab counts goals", async ({ page }) => {
  await page.goto(`http://127.0.0.1:${LOCAL}/learn/c/beginner`);
  openLesson("for-loops", `${DATA}/local`);
  await page.goto(`http://127.0.0.1:${LOCAL}${URL}`);
  await page.getByRole("button", { name: "The problem" }).click();
  const machine = page.getByRole("group", { name: /cash machine/ });
  await expect(machine.getByText("The customer asked for 5. The machine does not stop.")).toBeVisible({ timeout: 10_000 });
  await machine.getByRole("button", { name: "Cut the power" }).click();
  await expect(machine.getByText(/^You cut the power at \d+ notes/)).toBeVisible();
  await page.getByRole("button", { name: "The idea" }).click();
  const lab = page.getByRole("region", { name: "Loop lab" });
  await lab.getByLabel("Limit").fill("");
  await expect(lab.getByText("Put a whole number in every box.")).toBeVisible();
  await expect(lab.getByText("0 of 5 goals reached")).toBeVisible();
  await lab.getByLabel("Limit").fill("4");
  await expect(lab.getByText("1 of 5 goals reached")).toBeVisible();
  await lab.getByLabel("Change per round").fill("0");
  await expect(lab.getByText(/i never changes, so the test stays true/)).toBeVisible();
  await expect(lab.getByText("2 of 5 goals reached")).toBeVisible();
});
