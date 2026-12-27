#include <stdio.h>

int neuron(float w0, float w1, float bias, int a, int b) {
    float z = w0 * a + w1 * b + bias;
    return z > 0.0f;
}

int main(void) {
    printf("a b  AND OR\n");
    for (int a = 0; a <= 1; a++) {
        for (int b = 0; b <= 1; b++) {
            int both = neuron(1.0f, 1.0f, -1.5f, a, b);
            int any = neuron(1.0f, 1.0f, -0.5f, a, b);
            printf("%d %d   %d   %d\n", a, b, both, any);
        }
    }
    return 0;
}
