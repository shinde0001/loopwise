#include <stdio.h>
#include <sqlite3.h>

static int show_row(void *unused, int columns, char **values, char **names) {
    (void)unused;
    (void)columns;
    (void)names;
    printf("%s has %s\n", values[0], values[1]);
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE accounts (name TEXT PRIMARY KEY, cents INTEGER, max_cents INTEGER,"
                     " CHECK (cents >= 0 AND cents <= max_cents));"
                     "INSERT INTO accounts VALUES ('Nora', 24000, 100000), ('Omar', 9050, 10000);",
                 NULL, NULL, NULL);
    /* Move 5000 from Nora to Omar, as two separate statements. */
    int rc = sqlite3_exec(db, "UPDATE accounts SET cents = cents - 5000 WHERE name = 'Nora';", NULL, NULL, NULL);
    printf("debit gave %d\n", rc);
    rc = sqlite3_exec(db, "UPDATE accounts SET cents = cents + 5000 WHERE name = 'Omar';", NULL, NULL, NULL);
    printf("credit gave %d (SQLITE_CONSTRAINT is %d)\n", rc, SQLITE_CONSTRAINT);
    sqlite3_exec(db, "SELECT name, cents FROM accounts ORDER BY name;", show_row, NULL, NULL);
    sqlite3_exec(db, "SELECT 'together', SUM(cents) FROM accounts;", show_row, NULL, NULL);
    sqlite3_close(db);
    return 0;
}
