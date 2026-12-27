#include <stdio.h>

int place_of(int digit) {
    return digit == 7 ? 2 : digit;
}

int main(void) {
    int matrix[3][3] = {0};
    int y[5] = {1, 1, 7, 0, 1};
    int p[5] = {1, 7, 7, 0, 7};
    for (int i = 0; i < 5; i++) {
        matrix[place_of(y[i])][place_of(p[i])]++;
    }
    for (int row = 0; row < 3; row++) {
        printf("%d %d %d\n", matrix[row][0], matrix[row][1], matrix[row][2]);
    }
    return 0;
}
