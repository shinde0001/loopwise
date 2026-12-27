#include <stdio.h>

int main(void) {
    float weights[2][3] = {{1, 2, 0}, {0, 1, 3}};
    float x[3] = {1, 0, 2};
    float scores[2];
    for (int i = 0; i < 2; i++) {
        scores[i] = 0.0f;
        for (int j = 0; j < 3; j++) {
            scores[i] += weights[i][j] * x[j];
        }
        printf("output %d: %.0f\n", i, scores[i]);
    }
    return 0;
}
