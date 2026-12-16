#include <stdio.h>
#include <sqlite3.h>

static int show_value(void *label, int columns, char **values, char **names) {
    (void)columns;
    (void)names;
    printf("%s: %s\n", (const char *)label, values[0] ? values[0] : "none");
    return 0;
}

static void ask(sqlite3 *db, const char *sql, const char *label) {
    char *message = NULL;
    if (sqlite3_exec(db, sql, show_value, (void *)label, &message) != SQLITE_OK) {
        printf("error: %s\n", message);
        sqlite3_free(message);
    }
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
    ask(db, "SELECT COUNT(*) FROM ledger WHERE cents < 0;", "Withdrawals");
    ask(db, "SELECT MAX(cents) FROM ledger WHERE cents > 0;", "Largest deposit");
    sqlite3_close(db);
    return 0;
}
