#include <stdio.h>
#include <sqlite3.h>

static int show_total(void *unused, int columns, char **values, char **names) {
    (void)unused;
    (void)columns;
    (void)names;
    printf("Total: %s\n", values[0] ? values[0] : "0");
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    char *message = NULL;
    if (sqlite3_exec(db, "CREATE TABLE ledger (cents INTEGER);", NULL, NULL, &message) != SQLITE_OK) {
        printf("error: %s\n", message);
        sqlite3_free(message);
        sqlite3_close(db);
        return 1;
    }
    int n = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int cents = 0;
        scanf("%d", &cents);
        char sql[100];
        snprintf(sql, sizeof sql, "INSERT INTO ledger (cents) VALUES (%d);", cents);
        if (sqlite3_exec(db, sql, NULL, NULL, &message) != SQLITE_OK) {
            printf("error: %s\n", message);
            sqlite3_free(message);
        }
    }
    if (sqlite3_exec(db, "SELECT SUM(cents) FROM ledger;", show_total, NULL, &message) != SQLITE_OK) {
        printf("error: %s\n", message);
        sqlite3_free(message);
    }
    sqlite3_close(db);
    return 0;
}
