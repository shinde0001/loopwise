import { and, eq, inArray, isNotNull, lte } from "drizzle-orm";
import { db, schema } from "@/db";
import { readLesson } from "@/lib/content/load";
import type { Question } from "@/lib/content/schema";

/** Days until the next review, after 0, 1, 2, 3 and 4 passed reviews. After the fifth, the lesson is kept. */
export const INTERVALS = [1, 3, 7, 16, 35];
export const QUESTIONS_PER_REVIEW = 4;
const DAY = 86_400_000;
const { review, attempt, lessonProgress } = schema;

export function scheduleFirstReview(userId: string, lessonId: string, from: Date) {
  db().insert(review).values({ userId, lessonId, step: 0, dueAt: new Date(from.getTime() + INTERVALS[0] * DAY) }).onConflictDoNothing().run();
}

/** Lessons completed before reviews existed get their first review now. */
function backfill(userId: string) {
  const done = db().select().from(lessonProgress).where(and(eq(lessonProgress.userId, userId), isNotNull(lessonProgress.completedAt))).all();
  for (const p of done) scheduleFirstReview(userId, p.lessonId, p.completedAt!);
}

export function reviews(userId: string, now = new Date()) {
  backfill(userId);
  const all = db().select().from(review).where(eq(review.userId, userId)).all();
  const due = all.filter((r) => r.dueAt && r.dueAt <= now).sort((a, b) => a.dueAt!.getTime() - b.dueAt!.getTime());
  const next = all.filter((r) => r.dueAt && r.dueAt > now).sort((a, b) => a.dueAt!.getTime() - b.dueAt!.getTime())[0];
  return { due, next, kept: all.filter((r) => !r.dueAt).length, all };
}
export const dueCount = (userId: string) => backfill(userId) ?? db().select({ id: review.lessonId }).from(review).where(and(eq(review.userId, userId), lte(review.dueAt, new Date()))).all().length;

/** Questions the student got wrong last time come first. The rest change from day to day. */
export function pickQuestions(userId: string, lessonId: string, day = new Date()): Question[] {
  const [language, level, id] = lessonId.split("/");
  const l = readLesson(language, level, id);
  if (!l) return [];
  const pool = [...l.check, ...l.asks];
  const rows = db().select().from(attempt).where(and(eq(attempt.userId, userId), eq(attempt.lessonId, lessonId), inArray(attempt.itemId, pool.map((q) => q.id)))).all();
  const last = new Map<string, boolean | null>();
  for (const r of rows.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())) last.set(r.itemId, r.correct);
  const seed = Math.floor(day.getTime() / DAY);
  const mix = (s: string) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261 ^ seed) >>> 0;
  return pool.map((q) => ({ q, wrong: last.get(q.id) === false ? 0 : 1, r: mix(q.id) }))
    .sort((a, b) => a.wrong - b.wrong || a.r - b.r).slice(0, QUESTIONS_PER_REVIEW).map((x) => x.q);
}

/** Passed: the gap grows. Failed: the lesson comes back tomorrow, and the steps begin again. */
export function finishReview(userId: string, lessonId: string, right: number, total: number, now = new Date()) {
  const row = db().select().from(review).where(and(eq(review.userId, userId), eq(review.lessonId, lessonId))).get();
  const passed = right >= Math.ceil(total * 0.75);
  const step = passed ? (row?.step ?? 0) + 1 : 0;
  const dueAt = step >= INTERVALS.length ? null : new Date(now.getTime() + INTERVALS[step] * DAY);
  db().insert(review).values({ userId, lessonId, step, dueAt, lastAt: now })
    .onConflictDoUpdate({ target: [review.userId, review.lessonId], set: { step, dueAt, lastAt: now } }).run();
  return { passed, step, dueAt };
}
