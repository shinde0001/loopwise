#include <stdio.h>

#define OUTPUTS 2
#define INPUTS 3

float score(const float row[], const float x[]) {
    float sum = 0.0f;
    for (int j = 0; j < INPUTS; j++) {
        sum += row[j] * x[j];
    }
    return sum;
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
    for (int i = 0; i < OUTPUTS; i++) {
        printf("%.2f\n", score(weights[i], x));
    }
    return 0;
}
