#include <stdio.h>

static const float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};

float loss_of(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += miss * miss;
    }
    return sum / 4;
}

void take_step(float *weight, float *bias, float rate) {
    float weight_slope = 0.0f;
    float bias_slope = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = *weight * x[i] + *bias - y[i];
        weight_slope += 2 * miss * x[i] / 4;
        bias_slope += 2 * miss / 4;
    }
    (void)rate; /* Remove this line when the rate is used. */
    *weight -= 0.01f * weight_slope;
    *bias -= 0.01f * bias_slope;
}

int main(void) {
    float rate = 0.0f;
    if (scanf("%f", &rate) != 1) {
        return 1;
    }
    float weight = 0.0f;
    float bias = 0.0f;
    for (int step = 0; step < 3; step++) {
        take_step(&weight, &bias, rate);
        printf("%.3f\n", loss_of(weight, bias));
    }
    return 0;
}
