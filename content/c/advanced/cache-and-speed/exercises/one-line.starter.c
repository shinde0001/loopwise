#include <stdio.h>

int main(void) {
    int rows;
    int cols;
    char order;
    if (scanf("%d %d %c", &rows, &cols, &order) != 3) {
        return 1;
    }
    /* A table of ints, rows * cols, row after row, from the beginning of a line (64 bytes).
       The cache holds one line. Count the reads that need a line other than the one held. */
    int misses = 0;
    printf("%d\n", misses);
    return 0;
}
