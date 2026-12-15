import { and, count, desc, eq, inArray } from "drizzle-orm";
import { db, schema } from "@/db";
import { lessonKey, writtenLessons, type Lesson, type Task } from "@/lib/content/load";
import { scheduleFirstReview } from "./review";
import type { Course } from "@/lib/content/schema";

export const PASS_SCORE = 80;
const { attempt, lessonProgress } = schema;

export function recordAttempt(a: typeof attempt.$inferInsert) {
  db().insert(attempt).values(a).run();
}

export function getProgress(userId: string, lessonId: string) {
  return db().select().from(lessonProgress)
    .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.lessonId, lessonId))).get();
}

export function solvedItems(userId: string, lessonId: string): Set<string> {
  const rows = db().selectDistinct({ itemId: attempt.itemId }).from(attempt)
    .where(and(eq(attempt.userId, userId), eq(attempt.lessonId, lessonId), eq(attempt.correct, true))).all();
  return new Set(rows.map((r) => r.itemId));
}

export function missesOn(userId: string, lessonId: string, itemId: string) {
  return db().select({ n: count() }).from(attempt).where(and(eq(attempt.userId, userId), eq(attempt.lessonId, lessonId), eq(attempt.itemId, itemId), eq(attempt.correct, false))).get()!.n;
}

export function saveStep(userId: string, lessonId: string, step: number) {
  const before = getProgress(userId, lessonId);
  const furthestStep = Math.max(before?.furthestStep ?? 0, step);
  db().insert(lessonProgress).values({ userId, lessonId, furthestStep })
    .onConflictDoUpdate({ target: [lessonProgress.userId, lessonProgress.lessonId], set: { furthestStep, updatedAt: new Date() } }).run();
}

export function saveCheck(userId: string, lessonId: string, score: number) {
  const checkScore = Math.max(getProgress(userId, lessonId)?.checkScore ?? 0, score);
  db().insert(lessonProgress).values({ userId, lessonId, checkScore })
    .onConflictDoUpdate({ target: [lessonProgress.userId, lessonProgress.lessonId], set: { checkScore, updatedAt: new Date() } }).run();
}

/** Marks the lesson complete once the check is passed and required exercises are solved. */
export function updateCompletion(userId: string, lesson: Lesson) {
  const id = lessonKey(lesson);
  const p = getProgress(userId, id);
  const solved = solvedItems(userId, id);
  const missing = lesson.exercises.filter((e) => e.required && !solved.has(e.id)).map((e) => e.title);
  const passed = (p?.checkScore ?? 0) >= PASS_SCORE;
  if (p && passed && !missing.length && !p.completedAt) {
    db().update(lessonProgress).set({ completedAt: new Date() })
      .where(and(eq(lessonProgress.userId, userId), eq(lessonProgress.lessonId, id))).run();
    scheduleFirstReview(userId, id, new Date());
  }
  return { complete: passed && !missing.length, passed, missing };
}

export type LessonState = "planned" | "locked" | "open" | "started" | "done";

/** A lesson opens when the lesson before it is complete, or is not written yet.
 *  A lesson that was started stays open. */
export function courseStates(userId: string | null, language: string, level: string, course: Course): Record<string, LessonState> {
  const ids = course.modules.flatMap((m) => m.lessons.map((l) => l.id));
  const written = writtenLessons(language, level);
  const rows = userId
    ? db().select().from(lessonProgress)
        .where(and(eq(lessonProgress.userId, userId), inArray(lessonProgress.lessonId, ids.map((id) => `${language}/${level}/${id}`)))).all()
    : [];
  const byId = new Map(rows.map((r) => [r.lessonId.split("/")[2], r]));
  let reachable = true;
  const out: Record<string, LessonState> = {};
  for (const id of ids) {
    if (!written.has(id)) { out[id] = "planned"; reachable = true; continue; }
    const p = byId.get(id);
    out[id] = p?.completedAt ? "done" : p ? "started" : reachable ? "open" : "locked";
    reachable = !!p?.completedAt;
  }
  return out;
}

/** A project or challenge opens with the lesson it belongs to. Solving it leaves a mark, but never blocks a lesson. */
export function taskState(userId: string | null, task: Task, states: Record<string, LessonState>): LessonState {
  const solved = userId ? solvedItems(userId, lessonKey(task)) : new Set<string>();
  if (task.stages.filter((s) => s.required).every((s) => solved.has(s.id))) return "done";
  if (solved.size) return "started";
  return states[task.after] === "done" ? "open" : "locked";
}

export function latestLesson(userId: string) {
  return db().select().from(lessonProgress).where(eq(lessonProgress.userId, userId)).orderBy(desc(lessonProgress.updatedAt)).get();
}
