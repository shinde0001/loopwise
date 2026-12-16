#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE ledger (account TEXT, cents INTEGER);", NULL, NULL, NULL);
    sqlite3_stmt *stmt = NULL;
    int rc = sqlite3_prepare_v2(db, "SELECT cents FROM ledger WHERE account = ?;", -1, &stmt, NULL);
    printf("prepare: %d\n", rc);
    rc = sqlite3_bind_int(stmt, 2, 7);
    printf("bind to place 2: %d (SQLITE_RANGE is %d)\n", rc, SQLITE_RANGE);
    rc = sqlite3_step(stmt);
    printf("step on an empty table: %d (SQLITE_DONE is %d)\n", rc, SQLITE_DONE);
    sqlite3_finalize(stmt);

    rc = sqlite3_prepare_v2(db, "SELECT cents FROM nowhere;", -1, &stmt, NULL);
    printf("prepare of a bad text: %d, message: %s\n", rc, sqlite3_errmsg(db));
    printf("and the statement is %s\n", stmt == NULL ? "NULL" : "not NULL");
    sqlite3_close(db);
    return 0;
}
