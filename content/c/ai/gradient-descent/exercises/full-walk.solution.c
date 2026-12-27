#include <stdio.h>

int main(void) {
    float y[4];
    int steps = 0;
    for (int i = 0; i < 4; i++) {
        if (scanf("%f", &y[i]) != 1) {
            return 1;
        }
    }
    if (scanf("%d", &steps) != 1) {
        return 1;
    }
    float weight = 0.0f;
    float bias = 0.0f;
    for (int s = 0; s < steps; s++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        for (int i = 0; i < 4; i++) {
            float input = (float)(i + 1);
            float miss = weight * input + bias - y[i];
            weight_slope += 2 * miss * input / 4;
            bias_slope += 2 * miss / 4;
        }
        weight -= 0.05f * weight_slope;
        bias -= 0.05f * bias_slope;
    }
    float loss = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * (float)(i + 1) + bias - y[i];
        loss += miss * miss / 4;
    }
    printf("weight %.2f bias %.2f loss %.3f\n", weight, bias, loss);
    return 0;
}
