#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    if (sqlite3_open(":memory:", &db) != SQLITE_OK) {
        sqlite3_close(db);
        return 1;
    }
    char *message = NULL;
    int rc = sqlite3_exec(db, "SELEKT 1;", NULL, NULL, &message);
    printf("code %d\n", rc);
    if (rc != SQLITE_OK) {
        printf("message: %s\n", message);
        sqlite3_free(message);
    }
    rc = sqlite3_exec(db, "INSERT INTO nowhere VALUES (1);", NULL, NULL, &message);
    printf("code %d\n", rc);
    if (rc != SQLITE_OK) {
        printf("message: %s\n", message);
        sqlite3_free(message);
    }
    sqlite3_close(db);
    return 0;
}
