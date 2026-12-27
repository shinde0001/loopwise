#include <math.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    float weights[4] = {0.50f, -1.27f, 0.02f, 0.304f};
    int8_t small[4];

    float biggest = 0.0f;
    for (int i = 0; i < 4; i++) {
        if (fabsf(weights[i]) > biggest) {
            biggest = fabsf(weights[i]);
        }
    }
    float scale = biggest / 127.0f;
    printf("scale: %.3f\n", scale);

    for (int i = 0; i < 4; i++) {
        small[i] = (int8_t)roundf(weights[i] / scale);
        printf("%6.3f is kept as %4d, and read back as %6.3f\n", weights[i], small[i], small[i] * scale);
    }
    printf("%zu bytes became %zu bytes\n", sizeof weights, sizeof small);
    return 0;
}
