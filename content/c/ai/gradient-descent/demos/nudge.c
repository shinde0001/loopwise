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

int main(void) {
    float nudge = 0.01f;
    float here = loss_of(0.0f, 0.0f);
    float weight_up = loss_of(nudge, 0.0f);
    float bias_up = loss_of(0.0f, nudge);
    printf("loss here:            %.2f\n", here);
    printf("weight up a little:   %.2f\n", weight_up);
    printf("bias up a little:     %.2f\n", bias_up);
    printf("slope for the weight: %.1f\n", (weight_up - here) / nudge);
    printf("slope for the bias:   %.1f\n", (bias_up - here) / nudge);
    return 0;
}
