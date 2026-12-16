#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE entries (cents INTEGER CHECK (cents > 0));", NULL, NULL, NULL);
    sqlite3_stmt *insert = NULL;
    if (sqlite3_prepare_v2(db, "INSERT INTO entries (cents) VALUES (?);", -1, &insert, NULL) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    int n = 0;
    if (scanf("%d", &n) != 1) {
        n = 0;
    }
    int bad = sqlite3_exec(db, "BEGIN;", NULL, NULL, NULL);
    for (int i = 0; i < n && bad == 0; i++) {
        int cents = 0;
        if (scanf("%d", &cents) != 1) {
            break;
        }
        sqlite3_bind_int(insert, 1, cents);
        if (sqlite3_step(insert) != SQLITE_DONE) {
            bad = 1;
        }
        sqlite3_reset(insert);
    }
    sqlite3_finalize(insert);
    if (bad == 0) {
        bad = sqlite3_exec(db, "COMMIT;", NULL, NULL, NULL);
    }
    if (bad != 0) {
        sqlite3_exec(db, "ROLLBACK;", NULL, NULL, NULL);
    }
    printf("%s\n", bad == 0 ? "saved" : "rolled back");

    sqlite3_stmt *count = NULL;
    if (sqlite3_prepare_v2(db, "SELECT COUNT(*) FROM entries;", -1, &count, NULL) == SQLITE_OK
        && sqlite3_step(count) == SQLITE_ROW) {
        printf("Entries: %d\n", sqlite3_column_int(count, 0));
    }
    sqlite3_finalize(count);
    sqlite3_close(db);
    return 0;
}
