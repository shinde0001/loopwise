#include <math.h>
#include <stdio.h>

float sigmoid(float z) {
    return 1.0f / (1.0f + expf(-z));
}

int main(void) {
    float hidden_weights[2] = {0.0f, 0.0f};
    float output_weights[2] = {0.5f, 0.5f};
    for (int step = 0; step < 100; step++) {
        float hidden[2];
        for (int j = 0; j < 2; j++) {
            hidden[j] = sigmoid(hidden_weights[j] * 1.0f);
        }
        float p = sigmoid(output_weights[0] * hidden[0] + output_weights[1] * hidden[1]);
        float blame = 2 * (p - 1.0f) * p * (1 - p);
        for (int j = 0; j < 2; j++) {
            float hidden_blame = blame * output_weights[j] * hidden[j] * (1 - hidden[j]);
            output_weights[j] -= blame * hidden[j];
            hidden_weights[j] -= hidden_blame * 1.0f;
        }
    }
    printf("hidden weights: %.3f and %.3f\n", hidden_weights[0], hidden_weights[1]);
    printf("output weights: %.3f and %.3f\n", output_weights[0], output_weights[1]);
    return 0;
}
