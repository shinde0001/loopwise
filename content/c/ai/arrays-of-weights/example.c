#include <stdio.h>

#define OUTPUTS 2
#define INPUTS 3

float score(const float row[], const float x[]) {
    float sum = 0.0f;
    for (int j = 0; j < INPUTS; j++) {
        sum += row[j] * x[j];
    }
    return sum;
}

int main(void) {
    float weights[OUTPUTS][INPUTS] = {{ 0.5f, -1.0f, 2.0f},
                                      {-0.5f,  1.5f, 1.0f}};
    float x[INPUTS] = {1.0f, 0.0f, 1.0f};

    printf("weights: %zu, bytes: %zu\n", sizeof weights / sizeof weights[0][0], sizeof weights);
    printf("output 1 listens to input 2 with %.1f\n", weights[1][2]);
    for (int i = 0; i < OUTPUTS; i++) {
        printf("score of output %d: %.1f\n", i, score(weights[i], x));
    }
    return 0;
}
