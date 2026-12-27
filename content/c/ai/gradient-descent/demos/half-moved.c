#include <stdio.h>

static const float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};

float weight_slope(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        sum += 2 * (weight * x[i] + bias - y[i]) * x[i];
    }
    return sum / 4;
}

float bias_slope(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        sum += 2 * (weight * x[i] + bias - y[i]);
    }
    return sum / 4;
}

int main(void) {
    float weight = 0.0f;
    float bias = 0.0f;
    weight -= 0.05f * weight_slope(weight, bias);
    bias -= 0.05f * bias_slope(weight, bias);
    printf("weight %.2f, bias %.2f\n", weight, bias);
    return 0;
}
