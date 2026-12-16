#include <stdio.h>

#define SIDE 4

int misses_of(int by_columns) {
    int slots[2] = { -1, -1 };
    int misses = 0;
    for (int a = 0; a < SIDE; a++) {
        for (int b = 0; b < SIDE; b++) {
            int i = by_columns ? b : a;
            int j = by_columns ? a : b;
            int line = (i * SIDE + j) * 4 / 16;
            if (slots[line % 2] != line) {
                misses++;
                slots[line % 2] = line;
            }
        }
    }
    return misses;
}

int main(void) {
    printf("rows: %d misses in %d reads\n", misses_of(0), SIDE * SIDE);
    printf("columns: %d misses in %d reads\n", misses_of(1), SIDE * SIDE);
    return 0;
}
