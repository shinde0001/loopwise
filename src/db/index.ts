import { mkdirSync } from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle, type BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import * as schema from "./schema";

export const dataDir = process.env.LOOPWISE_DATA ?? path.join(process.cwd(), "data");

const store = globalThis as { loopwiseDb?: BetterSQLite3Database<typeof schema> };
/** A running dev server keeps its connection, so new migrations are applied once after each reload of this file. */
let migrated = false;

export function db() {
  if (!store.loopwiseDb) {
    mkdirSync(dataDir, { recursive: true, mode: 0o700 });
    const sqlite = new Database(path.join(dataDir, "loopwise.db"));
    sqlite.pragma("journal_mode = WAL");
    sqlite.pragma("foreign_keys = ON");
    const d = drizzle(sqlite, { schema });
    store.loopwiseDb = d;
  }
  if (!migrated) {
    migrate(store.loopwiseDb, { migrationsFolder: path.join(process.cwd(), "src", "db", "migrations") });
    migrated = true;
  }
  return store.loopwiseDb;
}
export { schema };
