#include <stdio.h>
#include <sqlite3.h>

static int show_row(void *unused, int columns, char **values, char **names) {
    (void)unused;
    for (int i = 0; i < columns; i++) {
        printf("%s%s=%s", i > 0 ? " " : "", names[i], values[i] ? values[i] : "NULL");
    }
    printf("\n");
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        printf("cannot open: %s\n", sqlite3_errmsg(db));
        sqlite3_close(db);
        return 1;
    }
    const char *sql =
        "CREATE TABLE ledger (id INTEGER PRIMARY KEY, account TEXT, cents INTEGER);"
        "INSERT INTO ledger (account, cents) VALUES ('Nora', 24000);"
        "INSERT INTO ledger (account, cents) VALUES ('Omar', 9050);"
        "SELECT id, account, cents FROM ledger WHERE cents > 10000;";
    char *message = NULL;
    int rc = sqlite3_exec(db, sql, show_row, NULL, &message);
    if (rc != SQLITE_OK) {
        printf("error %d: %s\n", rc, message);
        sqlite3_free(message);
    }
    sqlite3_close(db);
    return 0;
}
