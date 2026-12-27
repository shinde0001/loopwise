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

void take_step(float *weight, float *bias, float rate) {
    float weight_slope = 0.0f;
    float bias_slope = 0.0f;
    for (int i = 0; i < DAYS; i++) {
        float miss = *weight * x[i] + *bias - y[i];
        weight_slope += 2 * miss * x[i] / DAYS;
        bias_slope += 2 * miss / DAYS;
    }
    *weight -= rate * weight_slope;
    *bias -= rate * bias_slope;
}

int main(void) {
    float weight = 0.0f;
    float bias = 0.0f;
    int next = 1;
    printf("step    0: weight %.3f bias %.3f loss %.3f\n", weight, bias, loss_of(weight, bias));
    for (int step = 1; step <= 1000; step++) {
        take_step(&weight, &bias, 0.05f);
        if (step == next) {
            printf("step %4d: weight %.3f bias %.3f loss %.3f\n", step, weight, bias, loss_of(weight, bias));
            next *= 10;
        }
    }
    return 0;
}
