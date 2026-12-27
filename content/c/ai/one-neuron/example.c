#include <stdio.h>
#include <math.h>

#define INPUTS 2

float sigmoid(float z) {
    return 1.0f / (1.0f + expf(-z));
}

float weighted_sum(const float weights[], float bias, const float x[]) {
    float z = bias;
    for (int j = 0; j < INPUTS; j++) {
        z += weights[j] * x[j];
    }
    return z;
}

int main(void) {
    float weights[INPUTS] = {1.0f, 2.0f};
    float bias = -3.5f;
    float days[4][INPUTS] = {{2, 0}, {2, 1}, {4, 0}, {3, 1}};
    for (int i = 0; i < 4; i++) {
        float z = weighted_sum(weights, bias, days[i]);
        float p = sigmoid(z);
        printf("%.0f hundred, holiday %.0f: z = %4.1f, p = %.2f, %s\n",
               days[i][0], days[i][1], z, p, p > 0.5f ? "order" : "wait");
    }
    return 0;
}
