#include <stdio.h>

int main(void) {
    float x[2] = {1, 1};
    float hidden_weights[2][2] = {{1, 1}, {1, 1}};
    float hidden_bias[2] = {-0.5f, -1.5f};
    float output_weights[2] = {1, -2};
    float output_bias = -0.5f;
    float hidden[2] = {0, 0};
    for (int i = 0; i < 2; i++) {
        float z = hidden_bias[i];
        for (int j = 0; j < 2; j++) {
            z += hidden_weights[i][j] * x[j];
        }
        hidden[i] = z > 0.0f ? 1.0f : 0.0f;
    }
    float z = output_bias;
    for (int j = 0; j < 2; j++) {
        z += output_weights[j] * hidden[j];
    }
    printf("hidden %.0f %.0f, z = %.1f\n", hidden[0], hidden[1], z);
    return 0;
}
