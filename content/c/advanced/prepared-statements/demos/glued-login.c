#include <stdio.h>
#include <sqlite3.h>

static int found = 0;

static int row_found(void *unused, int columns, char **values, char **names) {
    (void)unused;
    (void)columns;
    (void)values;
    (void)names;
    found = 1;
    return 0;
}

/* The unsafe way: the text of the customer becomes part of the SQL. */
static int login(sqlite3 *db, const char *name, const char *pin) {
    char sql[256];
    snprintf(sql, sizeof sql, "SELECT name FROM users WHERE name = '%s' AND pin = '%s';", name, pin);
    printf("SQL: %s\n", sql);
    found = 0;
    if (sqlite3_exec(db, sql, row_found, NULL, NULL) != SQLITE_OK) {
        printf("SQL error\n");
    }
    return found;
}

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE users (name TEXT, pin TEXT);"
                     "INSERT INTO users VALUES ('Nora', '4711');", NULL, NULL, NULL);
    printf("right pin:    %s\n", login(db, "Nora", "4711") ? "welcome" : "refused");
    printf("wrong pin:    %s\n", login(db, "Nora", "0000") ? "welcome" : "refused");
    printf("clever input: %s\n", login(db, "Nora", "x' OR '1'='1") ? "welcome" : "refused");
    sqlite3_close(db);
    return 0;
}
