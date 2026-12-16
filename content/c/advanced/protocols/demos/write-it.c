#include <stdio.h>
#include <string.h>

static int balance = 240;

static void handle(const char *line) {
    int amount;
    if (strcmp(line, "BAL") == 0) {
        printf("OK %d\n", balance);
    } else if (sscanf(line, "DEBIT %d", &amount) == 1 && amount > 0 && amount <= balance) {
        balance -= amount;
        printf("OK %d\n", balance);
    } else {
        printf("ERR bad request\n");
    }
}

int main(void) {
    const char *pieces[] = {"BAL\nDEBIT 4", "0\nDEBIT 500\n"};
    char line[32];
    int used = 0;
    for (int i = 0; i < 2; i++) {
        for (const char *p = pieces[i]; *p != '\0'; p++) {
            if (*p == '\n') {
                line[used] = '\0';
                handle(line);
                used = 0;
            } else if (used < (int)sizeof line - 1) {
                line[used++] = *p;
            }
        }
    }
    return 0;
}
