#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 0.0f;
    float rate = 0.05f;
    for (int step = 0; step < 4; step++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        float loss = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            weight_slope += 2 * miss * x[i] / 4;
            bias_slope += 2 * miss / 4;
            loss += miss * miss / 4;
        }
        printf("step %d: weight %.2f, loss %.2f\n", step, weight, loss);
        weight += rate * weight_slope;
        bias += rate * bias_slope;
    }
    return 0;
}
