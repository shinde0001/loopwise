#include <stdio.h>
#include <stdbool.h>
#include <string.h>

#define SIDE 5

/* A good row has five characters, and each one is # or a dot. */
bool good_row(const char *row) {
    if (strlen(row) != SIDE) {
        return false;
    }
    for (int i = 0; i < SIDE; i++) {
        if (row[i] != '#' && row[i] != '.') {
            return false;
        }
    }
    return true;
}

int main(void) {
    char row[40];
    int rows = 0, ink = 0;
    while (scanf("%39s", row) == 1) {
        if (!good_row(row)) {
            printf("refused\n");
            return 0;
        }
        rows++;
        for (int i = 0; i < SIDE; i++) {
            ink += row[i] == '#';
        }
    }
    if (rows == SIDE) {
        printf("good, %d pixels of ink\n", ink);
    } else {
        printf("refused\n");
    }
    return 0;
}
