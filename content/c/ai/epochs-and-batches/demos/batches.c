#include <stdio.h>

static const float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
static const float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};

int main(void) {
    for (int batch = 4; batch >= 1; batch /= 2) {
        float weight = 0.0f;
        float bias = 0.0f;
        int steps = 0;
        for (int first = 0; first < 4; first += batch) {
            float weight_slope = 0.0f;
            float bias_slope = 0.0f;
            for (int i = first; i < first + batch; i++) {
                float miss = weight * x[i] + bias - y[i];
                weight_slope += 2 * miss * x[i] / batch;
                bias_slope += 2 * miss / batch;
            }
            weight -= 0.02f * weight_slope;
            bias -= 0.02f * bias_slope;
            steps++;
        }
        float loss = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            loss += miss * miss / 4;
        }
        printf("batch %d: %d steps in one epoch, loss %.2f\n", batch, steps, loss);
    }
    return 0;
}
