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
    float x[INPUTS], hidden[HIDDEN], p[OUTPUTS];
    for (int row = 0; row < 5; row++) {
        char line[6];
        if (scanf("%5s", line) != 1) return 1;
        for (int column = 0; column < 5; column++) x[row * 5 + column] = line[column] == '#' ? 1.0f : 0.0f;
    }
    forward(x, hidden, p);
    const int labels[OUTPUTS] = {0, 1, 7};
    int best = 0;
    for (int i = 1; i < OUTPUTS; i++) {
        if (p[i] > p[best]) best = i;
    }
    if (p[best] < 0.8f) printf("not certain\n");
    else printf("%d\n", labels[best]);
    return 0;
}
