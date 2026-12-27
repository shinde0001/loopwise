#include <stdio.h>

int main(void) {
    int digits[3] = {0, 1, 7};
    int matrix[3][3];
    for (int row = 0; row < 3; row++) {
        for (int column = 0; column < 3; column++) {
            scanf("%d", &matrix[row][column]);
        }
    }
    for (int k = 0; k < 3; k++) {
        int row = 0;
        int column = 0;
        for (int j = 0; j < 3; j++) {
            row += matrix[k][j];
            column += matrix[j][k];
        }
        printf("%d: found %d of %d, right %d of %d\n", digits[k], matrix[k][k], row, matrix[k][k], column);
    }
    return 0;
}
