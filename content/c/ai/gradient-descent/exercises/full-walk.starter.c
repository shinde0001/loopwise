#include <stdio.h>

int main(void) {
    float y[4];
    int steps = 0;
    for (int i = 0; i < 4; i++) {
        if (scanf("%f", &y[i]) != 1) {
            return 1;
        }
    }
    if (scanf("%d", &steps) != 1) {
        return 1;
    }
    float weight = 0.0f;
    float bias = 0.0f;
    /* Take all the steps here. The input of day i is i + 1. */
    float loss = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * (float)(i + 1) + bias - y[i];
        loss += miss * miss / 4;
    }
    printf("weight %.2f bias %.2f loss %.3f\n", weight, bias, loss);
    return 0;
}
