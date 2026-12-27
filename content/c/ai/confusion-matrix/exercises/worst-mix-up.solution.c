#include <stdio.h>

int main(void) {
    int digits[3] = {0, 1, 7};
    int matrix[3][3];
    for (int row = 0; row < 3; row++) {
        for (int column = 0; column < 3; column++) {
            scanf("%d", &matrix[row][column]);
        }
    }
    int true_place = 0;
    int answer_place = 1;
    for (int row = 0; row < 3; row++) {
        for (int column = 0; column < 3; column++) {
            if (row != column && matrix[row][column] > matrix[true_place][answer_place]) {
                true_place = row;
                answer_place = column;
            }
        }
    }
    if (matrix[true_place][answer_place] == 0) {
        printf("No mistakes\n");
    } else {
        printf("%d read as %d: %d times\n", digits[true_place], digits[answer_place], matrix[true_place][answer_place]);
    }
    return 0;
}
