#include <stdio.h>

int main(void) {
    float weights[2][3] = {{1, 2, 0}, {0, 1, 3}};
    float x[3][2] = {{1, 2}, {0, 1}, {2, 1}};
    float sum = 0.0f;
    for (int i = 0; i < 2; i++) {
        for (int k = 0; k < 2; k++) {
            for (int j = 0; j < 3; j++) {
                sum += weights[i][j] * x[j][k];
            }
            printf("%.0f ", sum);
        }
    }
    printf("\n");
    return 0;
}
