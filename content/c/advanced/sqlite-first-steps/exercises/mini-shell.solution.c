#include <stdio.h>
#include <sqlite3.h>

static int show_row(void *unused, int columns, char **values, char **names) {
    (void)unused;
    for (int i = 0; i < columns; i++) {
        printf("%s%s=%s", i > 0 ? " " : "", names[i], values[i] ? values[i] : "NULL");
    }
    printf("\n");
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
        char *message = NULL;
        int rc = sqlite3_exec(db, line, show_row, NULL, &message);
        if (rc != SQLITE_OK) {
            printf("error %d: %s\n", rc, message);
            sqlite3_free(message);
        }
    }
    sqlite3_close(db);
    return 0;
}
