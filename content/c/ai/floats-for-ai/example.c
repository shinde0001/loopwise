#include <stdio.h>
#include <math.h>

int nearly_equal(float a, float b) {
    return fabsf(a - b) < 0.001f;
}

int main(void) {
    float weight = 0.1f;
    float sum = 0.0f;
    for (int i = 0; i < 10; i++) {
        sum += weight;
    }
    printf("sum with 2 decimals: %.2f\n", sum);
    printf("sum with 8 decimals: %.8f\n", sum);
    printf("sum == 1.0f:         %d\n", sum == 1.0f);
    printf("nearly equal to 1:   %d\n", nearly_equal(sum, 1.0f));

    long weights = 1000000;
    printf("a million floats:  %zu bytes\n", weights * sizeof(float));
    printf("a million doubles: %zu bytes\n", weights * sizeof(double));
    return 0;
}
