#include <stdio.h>
#include <math.h>

#define MAX 10

float sigmoid(float z) {
    return 1.0f / (1.0f + expf(-z));
}

int main(void) {
    int n;
    float weights[MAX], bias, x[MAX];
    if (scanf("%d", &n) != 1 || n < 1 || n > MAX) return 1;
    for (int j = 0; j < n; j++) {
        if (scanf("%f", &weights[j]) != 1) return 1;
    }
    if (scanf("%f", &bias) != 1) return 1;
    for (int j = 0; j < n; j++) {
        if (scanf("%f", &x[j]) != 1) return 1;
    }
    float z = bias;
    for (int j = 0; j < n; j++) {
        z += weights[j] * x[j];
    }
    printf("p = %.3f\n", sigmoid(z));
    return 0;
}
