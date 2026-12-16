#include <stdio.h>
#include <string.h>
#include <sqlite3.h>

static void cut_newline(char *text) {
    text[strcspn(text, "\n")] = '\0';
}

/* Returns 1 when the name and the PIN are in the table. */
static int login(sqlite3 *db, const char *name, const char *pin) {
    char sql[300];
    int found = 0;
    snprintf(sql, sizeof sql, "SELECT 1 FROM users WHERE name = '%s' AND pin = '%s';", name, pin);
    sqlite3_stmt *stmt = NULL;
    if (sqlite3_prepare_v2(db, sql, -1, &stmt, NULL) == SQLITE_OK) {
        found = sqlite3_step(stmt) == SQLITE_ROW;
    }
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
                     "INSERT INTO users VALUES ('Nora', '4711'), ('Conor O''Neill', '1234');",
                 NULL, NULL, NULL);
    char name[100], pin[100];
    if (fgets(name, sizeof name, stdin) == NULL || fgets(pin, sizeof pin, stdin) == NULL) {
        sqlite3_close(db);
        return 1;
    }
    cut_newline(name);
    cut_newline(pin);
    printf("%s\n", login(db, name, pin) ? "welcome" : "refused");
    sqlite3_close(db);
    return 0;
}
