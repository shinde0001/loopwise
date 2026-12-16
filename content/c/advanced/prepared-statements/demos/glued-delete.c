#include <stdio.h>
#include <sqlite3.h>

static int show_row(void *unused, int columns, char **values, char **names) {
    (void)unused;
    (void)columns;
    (void)names;
    printf("%s\n", values[0]);
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE ledger (account TEXT, cents INTEGER);"
                     "INSERT INTO ledger VALUES ('Nora', 24000), ('Omar', 9050);", NULL, NULL, NULL);
    /* In a real program this text comes from a form, a file or a socket. */
    const char *typed = "Omar'; DELETE FROM ledger; --";
    char sql[256];
    snprintf(sql, sizeof sql, "SELECT cents FROM ledger WHERE account = '%s';", typed);
    printf("SQL: %s\n", sql);
    sqlite3_exec(db, sql, show_row, NULL, NULL);
    printf("rows left in the ledger: ");
    sqlite3_exec(db, "SELECT COUNT(*) FROM ledger;", show_row, NULL, NULL);
    sqlite3_close(db);
    return 0;
}
