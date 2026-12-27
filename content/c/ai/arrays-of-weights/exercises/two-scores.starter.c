#include <stdio.h>

#define OUTPUTS 2
#define INPUTS 3

float score(const float row[], const float x[]) {
    return row[0] * x[0];
}

int main(void) {
    float weights[OUTPUTS][INPUTS], x[INPUTS];
    for (int i = 0; i < OUTPUTS; i++) {
        for (int j = 0; j < INPUTS; j++) {
            if (scanf("%f", &weights[i][j]) != 1) return 1;
        }
    }
    for (int j = 0; j < INPUTS; j++) {
        if (scanf("%f", &x[j]) != 1) return 1;
    }
    // Print the score of both rows.
    printf("%.2f\n", score(weights[0], x));
    return 0;
}
