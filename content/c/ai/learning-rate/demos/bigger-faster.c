#include <stdio.h>

static const float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};

int steps_needed(float rate) {
    float weight = 0.0f;
    float bias = 0.0f;
    for (int step = 0; step <= 1000; step++) {
        float weight_slope = 0.0f;
        float bias_slope = 0.0f;
        float loss = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            weight_slope += 2 * miss * x[i] / 4;
            bias_slope += 2 * miss / 4;
            loss += miss * miss / 4;
        }
        if (loss < 0.1f) {
            return step;
        }
        weight -= rate * weight_slope;
        bias -= rate * bias_slope;
    }
    return -1;
}

int main(void) {
    float rates[5] = {0.001f, 0.01f, 0.05f, 0.1f, 0.12f};
    for (int r = 0; r < 5; r++) {
        int steps = steps_needed(rates[r]);
        if (steps < 0) {
            printf("rate %.3f: not in 1000 steps\n", rates[r]);
        } else {
            printf("rate %.3f: %d steps\n", rates[r], steps);
        }
    }
    return 0;
}
