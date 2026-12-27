#include <stdio.h>

int main(void) {
    int digits[3] = {0, 1, 7};
    int matrix[3][3] = {{3, 0, 1}, {0, 3, 1}, {0, 0, 4}};
    int right = 0;
    int all = 0;
    for (int k = 0; k < 3; k++) {
        int row = 0;
        int column = 0;
        for (int j = 0; j < 3; j++) {
            row += matrix[k][j];
            column += matrix[j][k];
        }
        printf("%d: found %d of %d, answer right %d of %d\n", digits[k], matrix[k][k], row, matrix[k][k], column);
        right += matrix[k][k];
        all += row;
    }
    printf("accuracy %d of %d = %.2f\n", right, all, (float)right / all);
    return 0;
}
