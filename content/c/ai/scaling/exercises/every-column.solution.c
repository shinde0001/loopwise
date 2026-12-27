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
    for (int c = 0; c < COLUMNS; c++) {
        float smallest = table[0][c], biggest = table[0][c];
        for (int i = 1; i < n; i++) {
            smallest = table[i][c] < smallest ? table[i][c] : smallest;
            biggest = table[i][c] > biggest ? table[i][c] : biggest;
        }
        for (int i = 0; i < n; i++) {
            if (biggest > smallest) {
                table[i][c] = (table[i][c] - smallest) / (biggest - smallest);
            } else {
                table[i][c] = 0.0f;
            }
        }
    }
    for (int i = 0; i < n; i++) {
        printf("%.2f %.2f\n", table[i][0], table[i][1]);
    }
    return 0;
}
