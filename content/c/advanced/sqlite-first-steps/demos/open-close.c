#include <stdio.h>
#include <sqlite3.h>

int main(void) {
    sqlite3 *db = NULL;
    int rc = sqlite3_open(":memory:", &db);
    printf("open gave %d (SQLITE_OK is %d)\n", rc, SQLITE_OK);
    if (rc != SQLITE_OK) {
        printf("cannot open: %s\n", sqlite3_errmsg(db));
        sqlite3_close(db);
        return 1;
    }
    rc = sqlite3_close(db);
    printf("close gave %d\n", rc);
    return 0;
}
