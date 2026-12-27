#include <stdio.h>

int main(void) {
    float weight = 0.0f;
    float bias = 0.0f;
    if (scanf("%f %f", &weight, &bias) != 2) {
        return 1;
    }
    float quiet = weight * 1.0f + bias - 3.0f;
    float busy = weight * 4.0f + bias - 9.0f;
    float change = busy - quiet;
    if (change < -0.001f) {
        printf("weight up\n");
    } else if (change > 0.001f) {
        printf("weight down\n");
    } else if (quiet < -0.001f) {
        printf("bias up\n");
    } else if (quiet > 0.001f) {
        printf("bias down\n");
    } else {
        printf("done\n");
    }
    return 0;
}
