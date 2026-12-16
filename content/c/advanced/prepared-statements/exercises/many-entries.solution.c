#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE ledger (account TEXT, cents INTEGER);", NULL, NULL, NULL);
    sqlite3_stmt *insert = NULL;
    if (sqlite3_prepare_v2(db, "INSERT INTO ledger (account, cents) VALUES (?, ?);", -1, &insert, NULL) != SQLITE_OK) {
        printf("prepare failed: %s\n", sqlite3_errmsg(db));
        sqlite3_close(db);
        return 1;
    }
    int n = 0;
    if (scanf("%d", &n) != 1) {
        n = 0;
    }
    for (int i = 0; i < n; i++) {
        char name[32];
        int cents = 0;
        if (scanf("%31s %d", name, &cents) != 2) {
            break;
        }
        sqlite3_bind_text(insert, 1, name, -1, SQLITE_TRANSIENT);
        sqlite3_bind_int(insert, 2, cents);
        if (sqlite3_step(insert) != SQLITE_DONE) {
            printf("insert failed: %s\n", sqlite3_errmsg(db));
        }
        sqlite3_reset(insert);
        sqlite3_clear_bindings(insert);
    }
    sqlite3_finalize(insert);

    sqlite3_stmt *query = NULL;
    if (sqlite3_prepare_v2(db, "SELECT COUNT(*), SUM(cents) FROM ledger;", -1, &query, NULL) == SQLITE_OK
        && sqlite3_step(query) == SQLITE_ROW) {
        printf("Entries: %d\nTotal: %d\n", sqlite3_column_int(query, 0), sqlite3_column_int(query, 1));
    }
    sqlite3_finalize(query);
    sqlite3_close(db);
    return 0;
}
