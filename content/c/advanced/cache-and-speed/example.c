#include <stdio.h>

#define SIDE 16
#define LINE_BYTES 64

/* A model of a cache: it keeps `slots` lines. A line can only live in the slot (line number % slots). */
int count_misses(int by_columns, int slots) {
    int held[16];
    for (int s = 0; s < slots; s++) {
        held[s] = -1;
    }
    int misses = 0;
    for (int k = 0; k < SIDE * SIDE; k++) {
        int i = by_columns ? k % SIDE : k / SIDE;
        int j = by_columns ? k / SIDE : k % SIDE;
        int byte = (i * SIDE + j) * (int)sizeof(int);
        int line = byte / LINE_BYTES;
        if (held[line % slots] != line) {
            misses++;
            held[line % slots] = line;
        }
    }
    return misses;
}

int main(void) {
    int sizes[] = { 4, 8, 16 };
    for (int s = 0; s < 3; s++) {
        printf("%2d lines: rows %3d misses, columns %3d misses\n", sizes[s], count_misses(0, sizes[s]), count_misses(1, sizes[s]));
    }
    return 0;
}
