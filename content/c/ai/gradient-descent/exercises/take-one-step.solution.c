#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f, bias = 0.0f, rate = 0.0f;
    if (scanf("%f %f %f", &weight, &bias, &rate) != 3) {
        return 1;
    }
    float weight_slope = 0.0f;
    float bias_slope = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        weight_slope += 2 * miss * x[i];
        bias_slope += 2 * miss;
    }
    weight_slope /= 4;
    bias_slope /= 4;
    weight -= rate * weight_slope;
    bias -= rate * bias_slope;
    printf("slopes %.3f %.3f\n", weight_slope, bias_slope);
    printf("now %.3f %.3f\n", weight, bias);
    return 0;
}
