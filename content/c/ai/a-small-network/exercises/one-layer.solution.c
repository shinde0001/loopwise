#include <stdio.h>
#include <math.h>

#define SIZE 2

float sigmoid(float z) {
    return 1.0f / (1.0f + expf(-z));
}

void layer(float weights[SIZE][SIZE], const float bias[SIZE], const float in[SIZE], float out[SIZE]) {
    for (int i = 0; i < SIZE; i++) {
        float z = bias[i];
        for (int j = 0; j < SIZE; j++) z += weights[i][j] * in[j];
        out[i] = sigmoid(z);
    }
}

int main(void) {
    float hidden_weights[SIZE][SIZE] = {{4, 4}, {-6, -6}}, hidden_bias[SIZE] = {-2, 9};
    float output_weights[SIZE][SIZE] = {{8, 8}, {-8, -8}}, output_bias[SIZE] = {-12, 12};
    float x[SIZE], hidden[SIZE], p[SIZE];
    if (scanf("%f %f", &x[0], &x[1]) != 2) return 1;
    layer(hidden_weights, hidden_bias, x, hidden);
    layer(output_weights, output_bias, hidden, p);
    printf("hidden %.2f %.2f\n", hidden[0], hidden[1]);
    printf("p %.2f %.2f\n", p[0], p[1]);
    return 0;
}
