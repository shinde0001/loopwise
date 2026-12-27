#include <stdio.h>

int main(void) {
    int digits[3] = {0, 1, 7};
    int y[9] = {0, 0, 0, 1, 1, 1, 2, 2, 2};
    int p[9] = {0, 0, 0, 1, 2, 2, 2, 2, 1};
    int matrix[3][3] = {0};
    for (int i = 0; i < 9; i++) {
        matrix[y[i]][p[i]]++;
    }
    for (int row = 0; row < 3; row++) {
        printf("true %d:", digits[row]);
        for (int column = 0; column < 3; column++) {
            printf(" %d", matrix[row][column]);
        }
        printf("\n");
    }
    return 0;
}
