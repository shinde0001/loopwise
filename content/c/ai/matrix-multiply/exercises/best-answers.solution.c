#include <stdio.h>

#define OUTPUTS 3
#define INPUTS 2
#define PICTURES 4

int main(void) {
    float weights[OUTPUTS][INPUTS], x[INPUTS][PICTURES], scores[OUTPUTS][PICTURES];
    for (int i = 0; i < OUTPUTS; i++) {
        for (int j = 0; j < INPUTS; j++) {
            if (scanf("%f", &weights[i][j]) != 1) return 1;
        }
    }
    for (int j = 0; j < INPUTS; j++) {
        for (int k = 0; k < PICTURES; k++) {
            if (scanf("%f", &x[j][k]) != 1) return 1;
        }
    }
    for (int i = 0; i < OUTPUTS; i++) {
        for (int k = 0; k < PICTURES; k++) {
            scores[i][k] = 0.0f;
            for (int j = 0; j < INPUTS; j++) {
                scores[i][k] += weights[i][j] * x[j][k];
            }
        }
    }
    for (int k = 0; k < PICTURES; k++) {
        int best = 0;
        for (int i = 1; i < OUTPUTS; i++) {
            if (scores[i][k] > scores[best][k]) best = i;
        }
        printf("picture %d: output %d with %.1f\n", k, best, scores[best][k]);
    }
    return 0;
}
