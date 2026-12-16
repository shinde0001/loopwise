#include <stdio.h>
#include <sqlite3.h>

/* The safe way: the SQL is fixed, and the texts are handed over as values. */
static int login(sqlite3 *db, const char *name, const char *pin) {
    sqlite3_stmt *stmt = NULL;
    if (sqlite3_prepare_v2(db, "SELECT name FROM users WHERE name = ? AND pin = ?;", -1, &stmt, NULL) != SQLITE_OK) {
        return 0;
    }
    sqlite3_bind_text(stmt, 1, name, -1, SQLITE_STATIC);
    sqlite3_bind_text(stmt, 2, pin, -1, SQLITE_STATIC);
    int found = sqlite3_step(stmt) == SQLITE_ROW;
    sqlite3_finalize(stmt);
    return found;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE users (name TEXT, pin TEXT);"
                     "INSERT INTO users VALUES ('Nora', '4711'), ('Conor O''Neill', '1234');", NULL, NULL, NULL);
    printf("right pin:    %s\n", login(db, "Nora", "4711") ? "welcome" : "refused");
    printf("wrong pin:    %s\n", login(db, "Nora", "0000") ? "welcome" : "refused");
    printf("clever input: %s\n", login(db, "Nora", "x' OR '1'='1") ? "welcome" : "refused");
    printf("a real quote: %s\n", login(db, "Conor O'Neill", "1234") ? "welcome" : "refused");
    sqlite3_close(db);
    return 0;
}
