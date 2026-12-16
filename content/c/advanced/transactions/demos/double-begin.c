#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    char *message = NULL;
    for (int i = 1; i <= 2; i++) {
        int rc = sqlite3_exec(db, "BEGIN;", NULL, NULL, &message);
        printf("BEGIN number %d gave %d\n", i, rc);
        if (rc != SQLITE_OK) {
            printf("message: %s\n", message);
            sqlite3_free(message);
        }
    }
    printf("autocommit is %s\n", sqlite3_get_autocommit(db) ? "on" : "off, a transaction is open");
    sqlite3_exec(db, "ROLLBACK;", NULL, NULL, NULL);
    printf("autocommit is %s\n", sqlite3_get_autocommit(db) ? "on" : "off, a transaction is open");
    sqlite3_close(db);
    return 0;
}
