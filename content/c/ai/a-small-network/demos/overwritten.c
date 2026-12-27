#include <stdio.h>

int main(void) {
    float x[2] = {1, 1};
    float weights[2][2] = {{1, 1}, {1, 1}};
    float bias[2] = {-0.5f, -1.5f};
    for (int i = 0; i < 2; i++) {
        float z = bias[i];
        for (int j = 0; j < 2; j++) z += weights[i][j] * x[j];
        x[i] = z > 0.0f ? 1.0f : -1.0f;
        printf("neuron %d: z = %.1f\n", i, z);
    }
    return 0;
}
