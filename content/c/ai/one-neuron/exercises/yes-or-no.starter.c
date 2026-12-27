#include <stdio.h>

int neuron(float w0, float w1, float bias, float x0, float x1) {
    float z = w0 * x0 - w1 * x1 - bias;
    return z > 0.0f;
}

int main(void) {
    float w0, w1, bias, x0, x1;
    if (scanf("%f %f %f %f %f", &w0, &w1, &bias, &x0, &x1) != 5) return 1;
    printf("%s\n", neuron(w0, w1, bias, x0, x1) ? "yes" : "no");
    return 0;
}
