#include <math.h>
#include <stdio.h>

float sigmoid(float z) {
    return 1.0f / (1.0f + expf(-z));
}

int main(void) {
    float x = 1.0f;
    float y[2] = {1.0f, 0.0f};
    float hidden_weight = 0.0f;
    float output_weights[2] = {2.0f, -1.0f};
    float output_bias[2] = {-1.0f, 0.5f};
    float hidden = sigmoid(hidden_weight * x);
    float sum = 0.0f;
    for (int i = 0; i < 2; i++) {
        float p = sigmoid(output_weights[i] * hidden + output_bias[i]);
        float blame = 2 * (p - y[i]) / 2 * p * (1 - p);
        sum += blame * output_weights[i];
        printf("output %d: p %.2f, blame %+.3f, sent back %+.3f\n", i, p, blame, blame * output_weights[i]);
    }
    float hidden_blame = sum * hidden * (1 - hidden);
    float slope = hidden_blame * x;
    printf("hidden: %.2f, blame %+.5f\n", hidden, hidden_blame);
    hidden_weight -= 1.0f * slope;
    printf("hidden weight: 0 -> %.5f\n", hidden_weight);
    return 0;
}
