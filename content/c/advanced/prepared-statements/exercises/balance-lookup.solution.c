#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE accounts (name TEXT, cents INTEGER);"
                     "INSERT INTO accounts VALUES ('Nora', 24000), ('Omar', 9050), ('Pia', 700);",
                 NULL, NULL, NULL);
    char name[32];
    if (scanf("%31s", name) != 1) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_stmt *stmt = NULL;
    if (sqlite3_prepare_v2(db, "SELECT cents FROM accounts WHERE name = ?;", -1, &stmt, NULL) != SQLITE_OK) {
        printf("prepare failed: %s\n", sqlite3_errmsg(db));
        sqlite3_close(db);
        return 1;
    }
    sqlite3_bind_text(stmt, 1, name, -1, SQLITE_STATIC);
    int rc = sqlite3_step(stmt);
    if (rc == SQLITE_ROW) {
        printf("%s: %d\n", name, sqlite3_column_int(stmt, 0));
    } else if (rc == SQLITE_DONE) {
        printf("no such account\n");
    } else {
        printf("step failed: %s\n", sqlite3_errmsg(db));
    }
    sqlite3_finalize(stmt);
    sqlite3_close(db);
    return 0;
}
