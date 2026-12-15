import { sql } from "drizzle-orm";
import { index, integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";

const now = sql`(unixepoch() * 1000)`;
const date = (name: string) => integer(name, { mode: "timestamp_ms" });

// Tables used by Better Auth -------------------------------------------------
export const user = sqliteTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: integer("email_verified", { mode: "boolean" }).notNull().default(false),
  image: text("image"),
  createdAt: date("created_at").notNull().default(now),
  updatedAt: date("updated_at").notNull().default(now),
});
export const session = sqliteTable("session", {
  id: text("id").primaryKey(),
  token: text("token").notNull().unique(),
  expiresAt: date("expires_at").notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  createdAt: date("created_at").notNull().default(now),
  updatedAt: date("updated_at").notNull().default(now),
}, (t) => [index("session_user").on(t.userId)]);
export const account = sqliteTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: date("access_token_expires_at"),
  refreshTokenExpiresAt: date("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: date("created_at").notNull().default(now),
  updatedAt: date("updated_at").notNull().default(now),
}, (t) => [index("account_user").on(t.userId)]);
export const verification = sqliteTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: date("expires_at").notNull(),
  createdAt: date("created_at").notNull().default(now),
  updatedAt: date("updated_at").notNull().default(now),
});

// Learning -------------------------------------------------------------------
export const attempt = sqliteTable("attempt", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  lessonId: text("lesson_id").notNull(),
  itemId: text("item_id").notNull(),
  kind: text("kind", { enum: ["ask", "check", "exercise", "own-words", "review"] }).notNull(),
  correct: integer("correct", { mode: "boolean" }),
  /** The answer or code the student gave. */
  answer: text("answer").notNull(),
  /** Which misunderstanding the answer points to, if known. */
  mistake: text("mistake"),
  createdAt: date("created_at").notNull().default(now),
}, (t) => [index("attempt_user_item").on(t.userId, t.lessonId, t.itemId)]);

export const lessonProgress = sqliteTable("lesson_progress", {
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  lessonId: text("lesson_id").notNull(),
  /** Index of the furthest step reached. */
  furthestStep: integer("furthest_step").notNull().default(0),
  /** Best check score, 0-100. */
  checkScore: integer("check_score"),
  completedAt: date("completed_at"),
  updatedAt: date("updated_at").notNull().default(now),
}, (t) => [primaryKey({ columns: [t.userId, t.lessonId] })]);

/** When a completed lesson comes back for a short review. */
export const review = sqliteTable("review", {
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  lessonId: text("lesson_id").notNull(),
  /** How many reviews in a row were passed. */
  step: integer("step").notNull().default(0),
  /** Empty when the lesson needs no more reviews. */
  dueAt: date("due_at"),
  lastAt: date("last_at"),
}, (t) => [primaryKey({ columns: [t.userId, t.lessonId] })]);
