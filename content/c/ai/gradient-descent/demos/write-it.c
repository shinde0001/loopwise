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

float direct_slope(float weight, float bias) {
    float sum = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        sum += 2 * miss * x[i];
    }
    return sum / 4;
}

int main(void) {
    float nudge = 0.01f;
    float bias = 1.0f;
    for (int k = 0; k <= 4; k++) {
        float weight = (float)k;
        float felt = (loss_of(weight + nudge, bias) - loss_of(weight, bias)) / nudge;
        printf("weight %.0f: nudge %6.1f, direct %6.1f\n", weight, felt, direct_slope(weight, bias));
    }
    return 0;
}
