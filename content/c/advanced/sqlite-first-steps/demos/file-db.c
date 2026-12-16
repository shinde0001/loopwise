#include <stdio.h>
#include <sqlite3.h>

static int show_row(void *unused, int columns, char **values, char **names) {
    (void)unused;
    (void)names;
    for (int i = 0; i < columns; i++) {
        printf("%s%s", i > 0 ? " " : "", values[i] ? values[i] : "NULL");
    }
    printf("\n");
    return 0;
}

/* Runs one text of SQL. Returns 0 when it worked. */
static int run(sqlite3 *db, const char *sql) {
    char *message = NULL;
    int rc = sqlite3_exec(db, sql, show_row, NULL, &message);
    if (rc != SQLITE_OK) {
        printf("error %d: %s\n", rc, message);
        sqlite3_free(message);
        return 1;
    }
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open("/work/ledger.db", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    run(db, "CREATE TABLE IF NOT EXISTS ledger (account TEXT, cents INTEGER);");
    run(db, "INSERT INTO ledger VALUES ('Nora', 24000);");
    sqlite3_close(db);
    printf("closed. Now the program starts again with the same file.\n");

    db = NULL;
    if (sqlite3_open("/work/ledger.db", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    run(db, "SELECT account, cents FROM ledger;");
    sqlite3_close(db);
    return 0;
}
