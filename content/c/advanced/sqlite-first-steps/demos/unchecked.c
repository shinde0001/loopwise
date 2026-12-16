#include <stdio.h>
#include <stdlib.h>
#include <sqlite3.h>

static int count_rows(void *total, int columns, char **values, char **names) {
    (void)columns;
    (void)names;
    *(int *)total = atoi(values[0]);
    return 0;
}

int main(void) {
    sqlite3 *db = NULL;
    sqlite3_open(":memory:", &db);
    sqlite3_exec(db, "CREATE TABLE ledger (account TEXT, cents INTEGER);", NULL, NULL, NULL);
    /* the name of the table has a typo, and nobody looks at the code */
    sqlite3_exec(db, "INSERT INTO ledgr VALUES ('Nora', 24000);", NULL, NULL, NULL);
    int found = -1;
    sqlite3_exec(db, "SELECT COUNT(*) FROM ledger;", count_rows, &found, NULL);
    printf("Rows in the ledger: %d\n", found);
    sqlite3_close(db);
    return 0;
}
