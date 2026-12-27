#include <stdio.h>

int main(void) {
    float weights[2] = {1.0f, 2.0f};
    float bias = -3.5f;
    float x[2] = {2.0f, 1.0f};
    float z = bias;
    for (int j = 0; j < 2; j++) {
        z += weights[j] * x[j];
    }
    int answer = z > 0.0f ? 1 : 0;
    printf("z = %.1f, answer %d\n", z, answer);
    return 0;
}
