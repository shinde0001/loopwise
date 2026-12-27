#include <math.h>
#include <stdio.h>

int main(void) {
    float x1 = 0.0f, y1 = 0.0f, x2 = 0.0f, y2 = 0.0f;
    if (scanf("%f %f %f %f", &x1, &y1, &x2, &y2) != 4) {
        return 1;
    }
    if (fabsf(x2 - x1) < 0.001f) {
        printf("not enough\n");
        return 0;
    }
    float weight = 0.0f; /* The growth of y for each 1 of x. */
    float bias = 0.0f;   /* What is missing on the first day. */
    printf("weight %.2f bias %.2f\n", weight, bias);
    return 0;
}
