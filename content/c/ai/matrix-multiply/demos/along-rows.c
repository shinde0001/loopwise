#include <stdio.h>

int main(void) {
    float weights[2][3] = {{1, 2, 0}, {0, 1, 3}};
    float x[3][2] = {{1, 2}, {0, 1}, {2, 1}};
    float scores[2][2] = {{0}};
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            for (int k = 0; k < 2; k++) {
                scores[i][k] += weights[i][j] * x[j][k];
            }
        }
        printf("%.0f %.0f\n", scores[i][0], scores[i][1]);
    }
    return 0;
}
