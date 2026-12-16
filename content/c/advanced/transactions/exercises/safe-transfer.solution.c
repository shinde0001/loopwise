#include <stdio.h>
#include <sqlite3.h>

static int show_balance(void *seen, int columns, char **values, char **names) {
    (void)columns;
    (void)names;
    printf("%s%s %s", (*(int *)seen)++ > 0 ? ", " : "", values[0], values[1]);
    return 0;
}

/* Runs one statement. Returns 0 when it worked. */
static int run(sqlite3 *db, const char *sql) {
    char *message = NULL;
    int rc = sqlite3_exec(db, sql, NULL, NULL, &message);
    if (rc != SQLITE_OK) {
        sqlite3_free(message);
        return -1;
    }
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    run(db, "CREATE TABLE accounts (name TEXT PRIMARY KEY, cents INTEGER, max_cents INTEGER,"
            " CHECK (cents >= 0 AND cents <= max_cents));"
            "INSERT INTO accounts VALUES ('Nora', 24000, 100000), ('Omar', 9050, 10000);");
    int amount = 0;
    if (scanf("%d", &amount) != 1) {
        sqlite3_close(db);
        return 1;
    }
    char sql[128];
    int bad = run(db, "BEGIN;");
    if (bad == 0) {
        snprintf(sql, sizeof sql, "UPDATE accounts SET cents = cents - %d WHERE name = 'Nora';", amount);
        bad = run(db, sql);
    }
    if (bad == 0) {
        snprintf(sql, sizeof sql, "UPDATE accounts SET cents = cents + %d WHERE name = 'Omar';", amount);
        bad = run(db, sql);
    }
    if (bad == 0) {
        bad = run(db, "COMMIT;");
    }
    if (bad != 0) {
        run(db, "ROLLBACK;");
        printf("rolled back\n");
    } else {
        printf("done\n");
    }
    int seen = 0;
    sqlite3_exec(db, "SELECT name, cents FROM accounts ORDER BY name;", show_balance, &seen, NULL);
    printf("\n");
    sqlite3_close(db);
    return 0;
}
