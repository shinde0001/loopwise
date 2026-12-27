#include <stdio.h>
#include <math.h>

int main(void) {
    float x = 2.0f, bias = -3.5f;
    for (int i = 0; i < 4; i++) {
        float weight = 1.0f + 0.1f * i;
        float z = weight * x + bias;
        float p = 1.0f / (1.0f + expf(-z));
        printf("weight %.1f: step %d, sigmoid %.3f\n", weight, z > 0.0f, p);
    }
    return 0;
}
