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
    float weight = (y2 - y1) / (x2 - x1);
    float bias = y1 - weight * x1;
    printf("weight %.2f bias %.2f\n", weight, bias);
    return 0;
}
