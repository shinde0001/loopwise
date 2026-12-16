#include <stdio.h>
#include <sqlite3.h>

/* TODO: print one row as name=value pairs with one space between them. A NULL value is shown as NULL. */
static int show_row(void *unused, int columns, char **values, char **names) {
    (void)unused;
    (void)columns;
    (void)values;
    (void)names;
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
    char line[256];
    if (fgets(line, sizeof line, stdin) != NULL) {
        /* TODO: run the line. If it fails, print: error CODE: MESSAGE, and free the message. */
        (void)line;
        (void)show_row;
    }
    sqlite3_close(db);
    return 0;
}
