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

static void ask(sqlite3 *db, const char *sql) {
    char *message = NULL;
    printf("> %s\n", sql);
    if (sqlite3_exec(db, sql, show_row, NULL, &message) != SQLITE_OK) {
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
    ask(db, "CREATE TABLE ledger (id INTEGER PRIMARY KEY, account TEXT, cents INTEGER);");
    ask(db, "INSERT INTO ledger (account, cents) VALUES ('Nora', 24000), ('Omar', 9050), ('Nora', -5000), ('Pia', 700);");
    ask(db, "SELECT * FROM ledger;");
    ask(db, "SELECT account, cents FROM ledger WHERE cents < 0;");
    ask(db, "SELECT account, cents FROM ledger ORDER BY cents DESC;");
    ask(db, "SELECT COUNT(*), SUM(cents) FROM ledger;");
    ask(db, "SELECT account, SUM(cents) FROM ledger GROUP BY account;");
    sqlite3_close(db);
    return 0;
}
