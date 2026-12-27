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

int main(void) {
    float weights[4] = {0.0f, 0.0f, 2.0f, 2.0f};
    float biases[4] = {0.0f, 6.0f, 0.0f, 1.0f};
    for (int m = 0; m < 4; m++) {
        printf("weight %.1f bias %.1f: loss %6.3f\n", weights[m], biases[m], loss_of(weights[m], biases[m]));
    }
    return 0;
}
