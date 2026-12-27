#include <stdio.h>
#include <stdbool.h>

#define OUTPUTS 3
#define INPUTS 2

bool load(float weights[OUTPUTS][INPUTS], FILE *in) {
    int outputs, inputs;
    if (fscanf(in, "%d %d", &outputs, &inputs) != 2 || outputs != OUTPUTS || inputs != INPUTS) {
        return false;
    }
    for (int k = 0; k < OUTPUTS; k++) {
        for (int i = 0; i < INPUTS; i++) {
            if (fscanf(in, "%f", &weights[k][i]) != 1) {
                return false;
            }
        }
    }
    return true;
}

int main(void) {
    float weights[OUTPUTS][INPUTS] = {0};
    const float x[INPUTS] = {1, 2};
    if (!load(weights, stdin)) {
        printf("refused\n");
        return 0;
    }
    for (int k = 0; k < OUTPUTS; k++) {
        float z = 0;
        for (int i = 0; i < INPUTS; i++) {
            z += weights[k][i] * x[i];
        }
        printf("output %d: %.1f\n", k, z);
    }
    return 0;
}
