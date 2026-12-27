#include <stdio.h>

#define OUTPUTS 2
#define INPUTS 3
#define PICTURES 2

void multiply(float weights[OUTPUTS][INPUTS], float x[INPUTS][PICTURES], float scores[OUTPUTS][PICTURES]) {
    for (int i = 0; i < OUTPUTS; i++) {
        for (int k = 0; k < PICTURES; k++) {
            float sum = 0.0f;
            for (int j = 0; j < INPUTS; j++) {
                sum += weights[i][j] * x[j][k];
            }
            scores[i][k] = sum;
        }
    }
}

int main(void) {
    float weights[OUTPUTS][INPUTS] = {{1, 2, 0},
                                      {0, 1, 3}};
    float x[INPUTS][PICTURES] = {{1, 2},
                                 {0, 1},
                                 {2, 1}};
    float scores[OUTPUTS][PICTURES];
    multiply(weights, x, scores);
    for (int i = 0; i < OUTPUTS; i++) {
        printf("output %d: %.0f %.0f\n", i, scores[i][0], scores[i][1]);
    }
    return 0;
}
