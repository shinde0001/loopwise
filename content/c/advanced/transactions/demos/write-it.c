#include <stdio.h>
#include <sqlite3.h>

static int show_row(void *unused, int columns, char **values, char **names) {
    (void)unused;
    (void)columns;
    (void)names;
    printf("%s has %s\n", values[0], values[1]);
    return 0;
}

/* Runs one statement. Returns 0 when it worked. */
static int run(sqlite3 *db, const char *sql) {
    char *message = NULL;
    int rc = sqlite3_exec(db, sql, NULL, NULL, &message);
    if (rc != SQLITE_OK) {
        printf("failed (%d): %s\n", rc, message);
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

    run(db, "BEGIN;");
    int bad = run(db, "UPDATE accounts SET cents = cents - 950 WHERE name = 'Nora';");
    if (bad == 0) {
        bad = run(db, "UPDATE accounts SET cents = cents + 950 WHERE name = 'Omar';");
    }
    if (bad == 0) {
        run(db, "COMMIT;");
    } else {
        run(db, "ROLLBACK;");
    }
    sqlite3_exec(db, "SELECT name, cents FROM accounts ORDER BY name;", show_row, NULL, NULL);
    sqlite3_close(db);
    return 0;
}
