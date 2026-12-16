#include <stdio.h>
#include <sqlite3.h>

static int count_rows(void *total, int columns, char **values, char **names) {
    (void)columns;
    (void)names;
    printf("rows in the file: %s\n", values[0]);
    (void)total;
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open("/work/bank.db", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE ledger (account TEXT, cents INTEGER);"
                     "INSERT INTO ledger VALUES ('Nora', 24000);", NULL, NULL, NULL);
    sqlite3_exec(db, "BEGIN;", NULL, NULL, NULL);
    sqlite3_exec(db, "INSERT INTO ledger VALUES ('Omar', 9050);", NULL, NULL, NULL);
    sqlite3_exec(db, "SELECT COUNT(*) FROM ledger;", count_rows, NULL, NULL);
    sqlite3_close(db);          /* no COMMIT was ever sent */

    if (sqlite3_open("/work/bank.db", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "SELECT COUNT(*) FROM ledger;", count_rows, NULL, NULL);
    sqlite3_close(db);
    return 0;
}
