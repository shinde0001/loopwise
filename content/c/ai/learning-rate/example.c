#include <stdio.h>

#define DAYS 4

static const float x[DAYS] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[DAYS] = {3.0f, 5.0f, 7.0f, 9.0f};

float loss_of(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < DAYS; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    return sum / DAYS;
}

float train(float rate, int steps) {
    float weight = 0.0f;
    float bias = 0.0f;
    for (int s = 0; s < steps; s++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        for (int i = 0; i < DAYS; i++) {
            float miss = weight * x[i] + bias - y[i];
            weight_slope += 2 * miss * x[i] / DAYS;
            bias_slope += 2 * miss / DAYS;
        }
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    return loss_of(weight, bias);
}

int main(void) {
    float rates[6] = {0.001f, 0.01f, 0.05f, 0.1f, 0.12f, 0.15f};
    printf("no training: loss %.3f\n", train(0.0f, 0));
    for (int r = 0; r < 6; r++) {
        printf("rate %.3f: loss %.3f\n", rates[r], train(rates[r], 10));
    }
    return 0;
}
