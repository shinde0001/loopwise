#include <stdio.h>

static const float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};

/* One step with the days first, first + 1, ... This part is ready. */
void take_step(float *weight, float *bias, int first, int batch) {
    float weight_slope = 0.0f;
    float bias_slope = 0.0f;
    for (int i = first; i < first + batch; i++) {
        float miss = *weight * x[i] + *bias - y[i];
        weight_slope += 2 * miss * x[i] / batch;
        bias_slope += 2 * miss / batch;
    }
    *weight -= 0.02f * weight_slope;
    *bias -= 0.02f * bias_slope;
}

int main(void) {
    int batch = 0;
    int epochs = 0;
    if (scanf("%d %d", &batch, &epochs) != 2 || (batch != 1 && batch != 2 && batch != 4)) {
        return 1;
    }
    float weight = 0.0f;
    float bias = 0.0f;
    int steps = 0;
    for (int epoch = 0; epoch < epochs; epoch++) {
        /* Only the first batch is used. The other days never train anything. */
        take_step(&weight, &bias, 0, batch);
        steps++;
    }
    printf("steps %d weight %.3f bias %.3f\n", steps, weight, bias);
    return 0;
}
