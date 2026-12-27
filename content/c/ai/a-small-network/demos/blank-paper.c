#include <stdio.h>
#include <math.h>

#define INPUTS 25
#define HIDDEN 2
#define OUTPUTS 3

const float hidden_weights[HIDDEN][INPUTS] = {
    {-1,  0,  0,  0, -1,
      1,  0,  0,  0,  0,
      1,  0,  0, -1,  1,
      1,  0, -1,  0,  1,
      0,  1,  0,  1,  0},
    {-1, -1,  0, -1, -1,
      0,  1,  1,  0, -1,
      0,  0,  1, -1,  0,
      0,  0,  0,  0,  0,
      0,  1,  0,  1,  0}};
const float hidden_bias[HIDDEN] = {-3, 0};
const float output_weights[OUTPUTS][HIDDEN] = {{7, -2}, {-1, 7}, {-6, -6}};
const float output_bias[OUTPUTS] = {-3, -4, 3};

float sigmoid(float z) {
    return 1.0f / (1.0f + expf(-z));
}

void forward(const float x[INPUTS], float hidden[HIDDEN], float p[OUTPUTS]) {
    for (int i = 0; i < HIDDEN; i++) {
        float z = hidden_bias[i];
        for (int j = 0; j < INPUTS; j++) z += hidden_weights[i][j] * x[j];
        hidden[i] = sigmoid(z);
    }
    for (int i = 0; i < OUTPUTS; i++) {
        float z = output_bias[i];
        for (int j = 0; j < HIDDEN; j++) z += output_weights[i][j] * hidden[j];
        p[i] = sigmoid(z);
    }
}

int main(void) {
    float x[INPUTS] = {0}, hidden[HIDDEN], p[OUTPUTS];
    forward(x, hidden, p);
    printf("white paper: p %.2f %.2f %.2f\n", p[0], p[1], p[2]);
    for (int j = 0; j < INPUTS; j++) x[j] = 1.0f;
    forward(x, hidden, p);
    printf("all ink:     p %.2f %.2f %.2f\n", p[0], p[1], p[2]);
    return 0;
}
