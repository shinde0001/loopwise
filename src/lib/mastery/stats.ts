import { and, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { getCourse, getTasks, readLesson } from "@/lib/content/load";

const DAY = 86_400_000;
export const words = (slug: string) => slug.replaceAll("-", " ").replace(/^./, (c) => c.toUpperCase());

/** For every item, the concept it trains and the lesson where it is taught. */
function conceptsOf(language: string, level: string) {
  const items = new Map<string, { concept: string; lesson: string; title: string; weight: number }>();
  for (const m of getCourse(language, level)?.modules ?? []) for (const x of m.lessons) {
    const l = readLesson(language, level, x.id);
    if (!l) continue;
    const key = `${language}/${level}/${l.id}`;
    for (const q of [...l.asks, ...l.check]) items.set(`${key}#${q.id}`, { concept: q.concept, lesson: l.id, title: l.title, weight: 1 });
    for (const e of l.exercises) items.set(`${key}#${e.id}`, { concept: e.concept, lesson: l.id, title: l.title, weight: 2 });
  }
  for (const t of getTasks(language, level)) for (const s of t.stages) items.set(`${language}/${level}/${t.id}#${s.id}`, { concept: s.concept, lesson: t.after, title: t.title, weight: 2 });
  return items;
}

export interface Concept { name: string; lesson: string; title: string; mastery: number; tries: number }

/**
 * Mastery of a concept: the share of right answers, where the latest answer to each item counts,
 * an exercise counts double, and older answers count less (half after 30 days).
 */
export function progress(userId: string, language = "c", level = "beginner", now = new Date()) {
  const items = conceptsOf(language, level);
  const rows = db().select().from(schema.attempt).where(eq(schema.attempt.userId, userId)).all()
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const last = new Map<string, { correct: boolean; at: Date }>();
  const firstTry = new Map<string, boolean>();
  const mistakes = new Map<string, { count: number; lesson: string; title: string }>();
  for (const r of rows) {
    const key = `${r.lessonId}#${r.itemId}`;
    const item = items.get(key);
    if (r.correct !== null) { last.set(key, { correct: r.correct, at: r.createdAt }); if (!firstTry.has(key)) firstTry.set(key, r.correct); }
    if (r.mistake && r.correct === false && item) {
      const m = mistakes.get(r.mistake) ?? { count: 0, lesson: item.lesson, title: item.title };
      m.count++; mistakes.set(r.mistake, m);
    }
  }
  const byConcept = new Map<string, Concept & { w: number; s: number }>();
  for (const [key, a] of last) {
    const item = items.get(key);
    if (!item) continue;
    const w = item.weight * 0.5 ** ((now.getTime() - a.at.getTime()) / DAY / 30);
    const c = byConcept.get(item.concept) ?? { name: item.concept, lesson: item.lesson, title: item.title, mastery: 0, tries: 0, w: 0, s: 0 };
    c.w += w; c.s += a.correct ? w : 0; c.tries++;
    byConcept.set(item.concept, c);
  }
  const concepts = [...byConcept.values()].map(({ w, s, ...c }) => ({ ...c, mastery: w ? s / w : 0 }));
  const days = new Set(rows.map((r) => Math.floor((r.createdAt.getTime() - r.createdAt.getTimezoneOffset() * 60_000) / DAY)));
  // Points come from showing knowledge, never from clicking: each item counts once, the first time it is right.
  let xp = 0;
  const counted = new Set<string>();
  for (const r of rows) {
    const key = `${r.lessonId}#${r.itemId}#${r.kind === "review" ? Math.floor(r.createdAt.getTime() / DAY) : ""}`;
    if (!r.correct || counted.has(key)) continue;
    counted.add(key);
    const item = items.get(`${r.lessonId}#${r.itemId}`);
    xp += r.kind === "review" ? 5 : item?.weight === 2 ? (firstTry.get(`${r.lessonId}#${r.itemId}`) ? 30 : 20) : 2;
  }
  const solvedAfterMistake = [...last].filter(([k, a]) => a.correct && firstTry.get(k) === false && items.get(k)?.weight === 2).length;
  return {
    strong: concepts.filter((c) => c.tries >= 3 && c.mastery >= 0.85).sort((a, b) => b.mastery - a.mastery),
    weak: concepts.filter((c) => c.tries >= 2 && c.mastery < 0.6).sort((a, b) => a.mastery - b.mastery),
    concepts,
    mistakes: [...mistakes].filter(([, m]) => m.count >= 2).sort((a, b) => b[1].count - a[1].count).slice(0, 8).map(([name, m]) => ({ name, ...m })),
    streak: streak(days, now),
    xp,
    solvedAfterMistake,
    exercisesSolved: [...last].filter(([k, a]) => a.correct && items.get(k)?.weight === 2).length,
  };
}

/** Days in a row with some learning. One missing day in seven is a free rest day. */
export function streak(days: Set<number>, now = new Date()) {
  let day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / DAY);
  if (!days.has(day)) day--; // today is not over yet
  let count = 0, rest = Infinity;
  for (;; day--) {
    if (days.has(day)) { count++; continue; }
    // A gap of one day is forgiven, if no other gap was forgiven in the seven days after it.
    if (count > 0 && days.has(day - 1) && rest - day >= 7) { rest = day; continue; }
    break;
  }
  return count;
}

export const doneLessons = (userId: string) => new Set(db().select().from(schema.lessonProgress)
  .where(and(eq(schema.lessonProgress.userId, userId))).all().filter((p) => p.completedAt).map((p) => p.lessonId.split("/")[2]));
