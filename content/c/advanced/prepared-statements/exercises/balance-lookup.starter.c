#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE accounts (name TEXT, cents INTEGER);"
                     "INSERT INTO accounts VALUES ('Nora', 24000), ('Omar', 9050), ('Pia', 700);",
                 NULL, NULL, NULL);
    char name[32];
    if (scanf("%31s", name) != 1) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_stmt *stmt = NULL;
    /* TODO: prepare "SELECT cents FROM accounts WHERE name = ?;" and check the code. */
    /* TODO: bind name to place 1 (text). */
    /* TODO: step. A row (SQLITE_ROW) means: print "name: cents". SQLITE_DONE means: no row. */
    printf("no such account\n");
    sqlite3_finalize(stmt);
    sqlite3_close(db);
    return 0;
}
