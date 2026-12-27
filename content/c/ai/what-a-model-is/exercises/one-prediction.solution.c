#include <stdio.h>

float predict(float weight, float bias, float x) {
    return weight * x + bias;
}

int main(void) {
    float weight = 0.0f;
    float bias = 0.0f;
    float x = 0.0f;
    if (scanf("%f %f %f", &weight, &bias, &x) != 3) {
        return 1;
    }
    printf("boxes %.2f\n", predict(weight, bias, x));
    return 0;
}
