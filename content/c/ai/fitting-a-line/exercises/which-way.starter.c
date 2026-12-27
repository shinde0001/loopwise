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
    /* Use change and quiet to choose one of the five answers. */
    if (change < -0.001f) {
        printf("weight up\n");
    } else {
        printf("done\n");
    }
    return 0;
}
