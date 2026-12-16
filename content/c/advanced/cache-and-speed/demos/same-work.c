#include <stdio.h>

#define SIDE 16

int main(void) {
    int table[SIDE][SIDE];
    for (int i = 0; i < SIDE; i++) {
        for (int j = 0; j < SIDE; j++) {
            table[i][j] = i + j;
        }
    }

    long long by_rows = 0;
    int additions_rows = 0;
    for (int i = 0; i < SIDE; i++) {
        for (int j = 0; j < SIDE; j++) {
            by_rows += table[i][j];
            additions_rows++;
        }
    }

    long long by_columns = 0;
    int additions_columns = 0;
    for (int j = 0; j < SIDE; j++) {
        for (int i = 0; i < SIDE; i++) {
            by_columns += table[i][j];
            additions_columns++;
        }
    }

    printf("rows:    %d additions, sum %lld\n", additions_rows, by_rows);
    printf("columns: %d additions, sum %lld\n", additions_columns, by_columns);
    return 0;
}
