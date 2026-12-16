#include <stdio.h>
#include <sqlite3.h>

/* SQLite calls this once for every row of an answer. */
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
        /* TODO: put cents into the table, with an INSERT. Build the text with snprintf. */
    }
    /* TODO: ask for the total, and let show_total print it. */
    (void)show_total;
    sqlite3_close(db);
    return 0;
}
