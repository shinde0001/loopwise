import { expect, it } from "vitest";
import { AMOUNTS, boundCount, FILTERS, glue, LIMITS, NAMES, ORDERS, questionRows, questionSql, readGlued, SHAPES, START, transfer } from "@/components/lesson/databasing";
import { runner } from "@/lib/runner";

const run = (code: string) => runner.run({ language: "c", code, stdin: "" });
const cstr = (s: string) => JSON.stringify(s);
const HEAD = `#include <stdio.h>
#include <sqlite3.h>
static int row(void *u, int n, char **v, char **c) { (void)u; (void)c; for (int i = 0; i < n; i++) printf("%s%s", i ? "|" : "", v[i] ? v[i] : "NULL"); printf("\\n"); return 0; }
`;

it("the question lab shows what real SQLite answers, for every combination", async () => {
  const cases: [string, string[]][] = [];
  for (const f of FILTERS) for (const s of SHAPES) for (const o of s === "rows" ? ORDERS : [""] as const) cases.push([questionSql(f, o, s), questionRows(f, o, s)]);
  const calls = cases.map(([q]) => `printf("#\\n"); sqlite3_exec(db, ${cstr(q)}, row, NULL, NULL);`).join("\n");
  const res = await run(`${HEAD}int main(void) { sqlite3 *db; sqlite3_open(":memory:", &db);
sqlite3_exec(db, "CREATE TABLE ledger (id INTEGER PRIMARY KEY, account TEXT, cents INTEGER); INSERT INTO ledger VALUES (1,'Nora',24000),(2,'Omar',9050),(3,'Nora',-5000),(4,'Pia',700),(5,'Omar',-1200),(6,'Nora',300);", NULL, NULL, NULL);
${calls}
sqlite3_close(db); return 0; }`);
  const parts = res.stdout.split("#\n").slice(1).map((p) => p.split("\n").filter(Boolean));
  expect(parts.length).toBe(cases.length);
  cases.forEach(([q, rows], i) => expect(parts[i], q).toEqual(rows));
}, 60000);

it("the injection lab reads a glued name like real SQLite, and the bound version counts whole names", async () => {
  const names = [...NAMES, "Omar", "Pia", "''", "a''b", "'", "Nora'--", "x' OR 1=1 --", "ab'"];
  const code = `${HEAD}
static int rows;
static int cnt(void *u, int n, char **v, char **c) { (void)u; (void)n; (void)v; (void)c; rows++; return 0; }
static void one(sqlite3 *db, const char *name) {
    sqlite3_exec(db, "DROP TABLE IF EXISTS ledger; CREATE TABLE ledger (account TEXT, cents INTEGER); INSERT INTO ledger VALUES ('Nora',24000),('Omar',9050),('Nora',-5000),('Pia',700),('Omar',-1200),('Nora',300);", NULL, NULL, NULL);
    char sql[512]; snprintf(sql, sizeof sql, "SELECT cents FROM ledger WHERE account = '%s';", name);
    rows = 0; int rc = sqlite3_exec(db, sql, cnt, NULL, NULL);
    sqlite3_stmt *s; sqlite3_prepare_v2(db, "SELECT cents FROM ledger WHERE account = ?;", -1, &s, NULL);
    sqlite3_bind_text(s, 1, name, -1, SQLITE_STATIC); int b = 0; while (sqlite3_step(s) == SQLITE_ROW) b++; sqlite3_finalize(s);
    printf("%d %d %d\\n", rc, rows, b);
}
int main(void) { sqlite3 *db; sqlite3_open(":memory:", &db);
sqlite3_exec(db, "CREATE TABLE ledger (account TEXT, cents INTEGER); INSERT INTO ledger VALUES ('Nora',24000),('Omar',9050),('Nora',-5000),('Pia',700),('Omar',-1200),('Nora',300);", NULL, NULL, NULL);
${names.map((n) => `one(db, ${cstr(n)});`).join("\n")}
return 0; }`;
  const lines = (await run(code)).stdout.trim().split("\n").map((l) => l.split(" ").map(Number));
  names.forEach((n, i) => {
    const [rc, glued, bound] = lines[i], r = readGlued(n);
    expect(bound, n).toBe(boundCount(n));
    if (r.kind === "unterminated") expect(rc, n).not.toBe(0);
    if (r.kind === "value") { expect(rc, n).toBe(0); expect(glued, n).toBe(bound); }
  });
  expect(readGlued("O'Brien").kind).toBe("breaks");
  expect(readGlued("Nora").kind).toBe("value");
  expect(readGlued("a''b").kind).toBe("value");
  expect(glue("Nora")).toBe("SELECT cents FROM ledger WHERE account = 'Nora';");
}, 60000);

it("the transfer lab gives the balances that real SQLite gives, with and without a transaction", async () => {
  const cases = AMOUNTS.flatMap((a) => [false, true].map((t) => [a, t] as const));
  const code = `#include <stdio.h>
#include <sqlite3.h>
static int tr(sqlite3 *db, int amount, int tx) {
    char sql[160];
    if (tx) sqlite3_exec(db, "BEGIN;", NULL, NULL, NULL);
    snprintf(sql, sizeof sql, "UPDATE accounts SET cents = cents - %d WHERE name = 'Nora';", amount);
    int bad = sqlite3_exec(db, sql, NULL, NULL, NULL);
    if (!bad) { snprintf(sql, sizeof sql, "UPDATE accounts SET cents = cents + %d WHERE name = 'Omar';", amount); bad = sqlite3_exec(db, sql, NULL, NULL, NULL); }
    if (tx) sqlite3_exec(db, bad ? "ROLLBACK;" : "COMMIT;", NULL, NULL, NULL);
    return bad;
}
static int bal(sqlite3 *db, const char *who) { sqlite3_stmt *s; int v = -1; sqlite3_prepare_v2(db, "SELECT cents FROM accounts WHERE name = ?;", -1, &s, NULL); sqlite3_bind_text(s, 1, who, -1, SQLITE_STATIC); if (sqlite3_step(s) == SQLITE_ROW) v = sqlite3_column_int(s, 0); sqlite3_finalize(s); return v; }
int main(void) {
${cases.map(([a, t]) => `{ sqlite3 *db; sqlite3_open(":memory:", &db);
sqlite3_exec(db, "CREATE TABLE accounts (name TEXT PRIMARY KEY, cents INTEGER, max_cents INTEGER, CHECK (cents >= 0 AND cents <= max_cents)); INSERT INTO accounts VALUES ('Nora', ${START.nora}, ${LIMITS.nora}), ('Omar', ${START.omar}, ${LIMITS.omar});", NULL, NULL, NULL);
tr(db, ${a}, ${t ? 1 : 0}); printf("%d %d\\n", bal(db, "Nora"), bal(db, "Omar")); sqlite3_close(db); }`).join("\n")}
return 0; }`;
  const lines = (await run(code)).stdout.trim().split("\n");
  expect(lines.length).toBe(cases.length);
  cases.forEach(([a, t], i) => { const o = transfer(a, t); expect(`${o.nora} ${o.omar}`, `${a} ${t}`).toBe(lines[i]); });
  expect(transfer(5000, false).nora + transfer(5000, false).omar).toBe(START.nora + START.omar - 5000);
}, 60000);
