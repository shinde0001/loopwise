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
    const char *names[3] = {"Nora", "Omar", "Pia"};
    const int amounts[3] = {24000, 9050, 700};
    for (int i = 0; i < 3; i++) {
        sqlite3_bind_text(insert, 1, names[i], -1, SQLITE_STATIC);
        sqlite3_bind_int(insert, 2, amounts[i]);
        int rc = sqlite3_step(insert);
        printf("step %d gave %d (SQLITE_DONE is %d)\n", i, rc, SQLITE_DONE);
        sqlite3_reset(insert);
        sqlite3_clear_bindings(insert);
    }
    sqlite3_finalize(insert);

    sqlite3_stmt *sum = NULL;
    if (sqlite3_prepare_v2(db, "SELECT SUM(cents) FROM ledger;", -1, &sum, NULL) == SQLITE_OK
        && sqlite3_step(sum) == SQLITE_ROW) {
        printf("total: %d\n", sqlite3_column_int(sum, 0));
    }
    sqlite3_finalize(sum);
    sqlite3_close(db);
    return 0;
}
