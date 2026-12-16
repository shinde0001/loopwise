#include <stdio.h>
#include <sqlite3.h>

/* Runs one statement. Returns 0 when it worked. */
static int run(sqlite3 *db, const char *sql) {
    char *message = NULL;
    int rc = sqlite3_exec(db, sql, NULL, NULL, &message);
    if (rc != SQLITE_OK) {
        printf("  failed (%d): %s\n", rc, message);
        sqlite3_free(message);
        return -1;
    }
    return 0;
}

/* Moves money from Nora to Omar: both steps happen, or none. */
static int transfer(sqlite3 *db, int cents) {
    char sql[128];
    if (run(db, "BEGIN;") != 0) {
        return -1;
    }
    snprintf(sql, sizeof sql, "UPDATE accounts SET cents = cents - %d WHERE name = 'Nora';", cents);
    int bad = run(db, sql);
    if (bad == 0) {
        snprintf(sql, sizeof sql, "UPDATE accounts SET cents = cents + %d WHERE name = 'Omar';", cents);
        bad = run(db, sql);
    }
    if (bad != 0) {
        run(db, "ROLLBACK;");
        return -1;
    }
    return run(db, "COMMIT;");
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
    printf("transfer 500: %d\n", transfer(db, 500));
    printf("transfer 5000: %d\n", transfer(db, 5000));
    sqlite3_close(db);
    return 0;
}
