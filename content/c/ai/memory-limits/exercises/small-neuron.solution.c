#include <math.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    float weights[3];
    int x[3];
    for (int i = 0; i < 3; i++) {
        scanf("%f", &weights[i]);
    }
    for (int i = 0; i < 3; i++) {
        scanf("%d", &x[i]);
    }

    float biggest = 0.0f;
    for (int i = 0; i < 3; i++) {
        if (fabsf(weights[i]) > biggest) {
            biggest = fabsf(weights[i]);
        }
    }
    if (biggest == 0.0f) {
        printf("0 0 0\nz = 0.00\n");
        return 0;
    }

    float scale = biggest / 127.0f;
    int8_t small[3];
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        small[i] = (int8_t)roundf(weights[i] / scale);
        sum += small[i] * x[i];
    }
    printf("%d %d %d\n", small[0], small[1], small[2]);
    printf("z = %.2f\n", sum * scale);
    return 0;
}
