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
    float weight = 0.0f;
    float bias = 0.0f;
    if (scanf("%f %f", &weight, &bias) != 2) {
        return 1;
    }
    float slope = (loss_of(weight + 0.01f, bias) - loss_of(weight, bias)) / 0.01f;
    printf("slope %.1f\n", slope);
    printf("%s\n", slope < 0.0f ? "turn up" : "turn down");
    return 0;
}
