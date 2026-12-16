#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE ledger (account TEXT, cents INTEGER);"
                     "INSERT INTO ledger VALUES ('Nora', 24000), ('Omar', 9050), ('Nora', -5000), ('Pia', 700);",
                 NULL, NULL, NULL);

    sqlite3_stmt *stmt = NULL;
    if (sqlite3_prepare_v2(db, "SELECT account, cents FROM ledger WHERE cents > ?;", -1, &stmt, NULL) != SQLITE_OK) {
        printf("prepare failed: %s\n", sqlite3_errmsg(db));
        sqlite3_close(db);
        return 1;
    }
    sqlite3_bind_int(stmt, 1, 1000);
    int rc;
    while ((rc = sqlite3_step(stmt)) == SQLITE_ROW) {
        printf("%s %d\n", (const char *)sqlite3_column_text(stmt, 0), sqlite3_column_int(stmt, 1));
    }
    if (rc != SQLITE_DONE) {
        printf("step failed: %s\n", sqlite3_errmsg(db));
    }
    sqlite3_finalize(stmt);
    sqlite3_close(db);
    return 0;
}
