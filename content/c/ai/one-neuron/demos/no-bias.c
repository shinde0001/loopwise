#include <stdio.h>
#include <math.h>

int main(void) {
    float x[2] = {0.0f, 0.0f};
    float weights[3] = {-5.0f, 1.0f, 100.0f};
    for (int i = 0; i < 3; i++) {
        float z = weights[i] * x[0] + weights[i] * x[1];
        printf("weights %6.1f: p = %.2f\n", weights[i], 1.0f / (1.0f + expf(-z)));
    }
    return 0;
}
