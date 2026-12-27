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
    const char *picture = "#####"
                          "....#"
                          "...#."
                          "..#.."
                          ".#...";
    const int labels[OUTPUTS] = {0, 1, 7};
    float x[INPUTS], hidden[HIDDEN], p[OUTPUTS];
    for (int j = 0; j < INPUTS; j++) x[j] = picture[j] == '#' ? 1.0f : 0.0f;
    forward(x, hidden, p);
    for (int i = 0; i < OUTPUTS; i++) {
        printf("%d: %.2f ", labels[i], p[i]);
        for (int n = 0; n < (int)(p[i] * 30.0f); n++) printf("#");
        printf("\n");
    }
    return 0;
}
