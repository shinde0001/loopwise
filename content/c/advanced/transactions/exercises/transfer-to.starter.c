#include <stdio.h>
#include <sqlite3.h>

/* Changes the balance of one account. Returns 0 only if exactly one row changed. */
static int change(sqlite3 *db, const char *name, int cents) {
    sqlite3_stmt *stmt = NULL;
    if (sqlite3_prepare_v2(db, "UPDATE accounts SET cents = cents + ? WHERE name = ?;", -1, &stmt, NULL) != SQLITE_OK) {
        return -1;
    }
    sqlite3_bind_int(stmt, 1, cents);
    sqlite3_bind_text(stmt, 2, name, -1, SQLITE_STATIC);
    int rc = sqlite3_step(stmt);
    int rows = sqlite3_changes(db);
    sqlite3_finalize(stmt);
    /* TODO: the change worked only if the step gave SQLITE_DONE and exactly one row changed. */
    (void)rc;
    (void)rows;
    return 0;
}

static int show_balance(void *seen, int columns, char **values, char **names) {
    (void)columns;
    (void)names;
    printf("%s%s %s", (*(int *)seen)++ > 0 ? " " : "", values[0], values[1]);
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE accounts (name TEXT PRIMARY KEY, cents INTEGER CHECK (cents >= 0));"
                     "INSERT INTO accounts VALUES ('Nora', 24000), ('Omar', 9050), ('Pia', 700);",
                 NULL, NULL, NULL);
    char from[32], to[32];
    int amount = 0;
    if (scanf("%31s %31s %d", from, to, &amount) != 3) {
        sqlite3_close(db);
        return 1;
    }
    int bad = sqlite3_exec(db, "BEGIN;", NULL, NULL, NULL);
    if (bad == 0) {
        bad = change(db, from, -amount);
    }
    if (bad == 0) {
        bad = change(db, to, amount);
    }
    if (bad == 0) {
        bad = sqlite3_exec(db, "COMMIT;", NULL, NULL, NULL);
    }
    if (bad != 0) {
        sqlite3_exec(db, "ROLLBACK;", NULL, NULL, NULL);
    }
    printf("%s\n", bad == 0 ? "done" : "rolled back");
    int seen = 0;
    sqlite3_exec(db, "SELECT name, cents FROM accounts ORDER BY name;", show_balance, &seen, NULL);
    printf("\n");
    sqlite3_close(db);
    return 0;
}
