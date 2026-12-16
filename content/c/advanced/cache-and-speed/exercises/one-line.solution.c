#include <stdio.h>

int main(void) {
    int rows;
    int cols;
    char order;
    if (scanf("%d %d %c", &rows, &cols, &order) != 3) {
        return 1;
    }
    int misses = 0;
    int held = -1;
    for (int a = 0; a < (order == 'r' ? rows : cols); a++) {
        for (int b = 0; b < (order == 'r' ? cols : rows); b++) {
            int i = order == 'r' ? a : b;
            int j = order == 'r' ? b : a;
            int line = (i * cols + j) * 4 / 64;
            if (line != held) {
                misses++;
                held = line;
            }
        }
    }
    printf("%d\n", misses);
    return 0;
}
