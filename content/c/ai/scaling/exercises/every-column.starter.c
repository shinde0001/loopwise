#include <stdio.h>

#define COLUMNS 2

int main(void) {
    int n;
    float table[50][COLUMNS];
    if (scanf("%d", &n) != 1 || n < 1 || n > 50) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        for (int c = 0; c < COLUMNS; c++) {
            if (scanf("%f", &table[i][c]) != 1) {
                return 1;
            }
        }
    }
    /* Scale each column with its own smallest and biggest value. */

    for (int i = 0; i < n; i++) {
        printf("%.2f %.2f\n", table[i][0], table[i][1]);
    }
    return 0;
}
