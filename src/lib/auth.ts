import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { dataDir, db, schema } from "@/db";

const port = process.env.PORT || "3000";
export const origins = process.env.PUBLIC_URL
  ? [new URL(process.env.PUBLIC_URL).origin]
  : [`http://127.0.0.1:${port}`, `http://localhost:${port}`];

/** Locally, a secret is created on first start so there is nothing to set up. */
function secret() {
  if (process.env.BETTER_AUTH_SECRET) return process.env.BETTER_AUTH_SECRET;
  const file = path.join(dataDir, "auth-secret");
  if (!existsSync(file)) {
    try {
      writeFileSync(file, randomBytes(32).toString("hex"), { mode: 0o600, flag: "wx" });
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "EEXIST") throw e;
    }
  }
  return readFileSync(file, "utf8");
}

const create = () => {
  const database = db();
  return betterAuth({
    database: drizzleAdapter(database, { provider: "sqlite", schema }),
    secret: secret(),
    baseURL: { allowedHosts: origins.map((o) => new URL(o).host), protocol: origins[0].startsWith("https") ? "https" : "http" },
    trustedOrigins: origins,
    emailAndPassword: { enabled: true, minPasswordLength: 8 },
    telemetry: { enabled: false },
  });
};
let instance: ReturnType<typeof create> | undefined;
export const auth = () => (instance ??= create());

/**
 * Accounts are only needed when several people use the platform. On your own
 * computer it opens directly. Going public (PUBLIC_URL) always switches them on.
 */
export const accountsOn = () => !!process.env.PUBLIC_URL || process.env.LOOPWISE_ACCOUNTS === "1";

/** The one learner of a local install. An account made earlier keeps its progress. */
function localUser() {
  const first = () => db().select().from(schema.user).orderBy(schema.user.createdAt).limit(1).get();
  const found = first();
  if (found) return found;
  db().insert(schema.user).values({ id: "local", name: "Learner", email: "learner@localhost" }).onConflictDoNothing().run();
  return first()!;
}

export async function userFrom(h: Headers) {
  if (!accountsOn()) return localUser();
  return (await auth().api.getSession({ headers: h }))?.user ?? null;
}
export async function currentUser() {
  // Reading the headers first also tells Next.js that the page differs per visit.
  return userFrom(await headers());
}
export async function requireUser() {
  return (await currentUser()) ?? redirect("/login");
}
