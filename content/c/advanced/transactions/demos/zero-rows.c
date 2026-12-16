#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    sqlite3_exec(db, "CREATE TABLE accounts (name TEXT PRIMARY KEY, cents INTEGER);"
                     "INSERT INTO accounts VALUES ('Nora', 24000);", NULL, NULL, NULL);
    int rc = sqlite3_exec(db, "UPDATE accounts SET cents = cents + 500 WHERE name = 'Nroa';", NULL, NULL, NULL);
    printf("the update gave %d, and changed %d rows\n", rc, sqlite3_changes(db));
    sqlite3_close(db);
    return 0;
}
