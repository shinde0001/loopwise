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
    *weight -= rate * weight_slope;
    *bias -= rate * bias_slope;
}

int main(void) {
    float rate = 0.0f;
    int tries = 0;
    if (scanf("%f %d", &rate, &tries) != 2) {
        return 1;
    }
    float weight = 0.0f;
    float bias = 0.0f;
    for (int t = 0; t < tries; t++) {
        float new_weight = weight;
        float new_bias = bias;
        take_step(&new_weight, &new_bias, rate);
        if (loss_of(new_weight, new_bias) < loss_of(weight, bias)) {
            weight = new_weight;
            bias = new_bias;
        } else {
            rate /= 2;
        }
    }
    printf("rate %.4f weight %.2f bias %.2f loss %.3f\n", rate, weight, bias, loss_of(weight, bias));
    return 0;
}
