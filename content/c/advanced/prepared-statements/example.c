#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE ledger (account TEXT, cents INTEGER);"
                     "INSERT INTO ledger VALUES ('Nora', 24000), ('Omar', 9050), ('Nora', -5000);",
                 NULL, NULL, NULL);

    sqlite3_stmt *stmt = NULL;
    int rc = sqlite3_prepare_v2(db, "SELECT cents FROM ledger WHERE account = ?;", -1, &stmt, NULL);
    if (rc != SQLITE_OK) {
        printf("prepare failed: %s\n", sqlite3_errmsg(db));
        sqlite3_close(db);
        return 1;
    }
    sqlite3_bind_text(stmt, 1, "Nora", -1, SQLITE_STATIC);
    while ((rc = sqlite3_step(stmt)) == SQLITE_ROW) {
        printf("entry: %d\n", sqlite3_column_int(stmt, 0));
    }
    if (rc != SQLITE_DONE) {
        printf("step failed: %s\n", sqlite3_errmsg(db));
    }
    sqlite3_finalize(stmt);
    sqlite3_close(db);
    return 0;
}
