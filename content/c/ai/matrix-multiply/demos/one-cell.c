#include <stdio.h>

int main(void) {
    float weights[2][3] = {{1, 2, 0}, {0, 1, 3}};
    float x[3][2] = {{1, 2}, {0, 1}, {2, 1}};
    int i = 1, k = 0;
    float sum = 0.0f;
    for (int j = 0; j < 3; j++) {
        sum += weights[i][j] * x[j][k];
    }
    printf("scores[%d][%d] = %.0f\n", i, k, sum);
    return 0;
}
