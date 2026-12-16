#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_stmt *stmt = NULL;
    if (sqlite3_prepare_v2(db, "SELECT 1;", -1, &stmt, NULL) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_step(stmt);
    int rc = sqlite3_close(db);
    printf("close with the statement still open: %d (SQLITE_BUSY is %d)\n", rc, SQLITE_BUSY);
    sqlite3_finalize(stmt);
    rc = sqlite3_close(db);
    printf("close after finalize: %d\n", rc);
    return 0;
}
