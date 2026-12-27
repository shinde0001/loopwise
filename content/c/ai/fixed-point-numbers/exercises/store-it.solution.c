#include <math.h>
#include <stdint.h>
#include <stdio.h>

enum { BITS = 4, ONE = 1 << BITS };

int main(void) {
    float value;
    scanf("%f", &value);
    int32_t stored = (int32_t)lroundf(value * ONE);
    printf("stored: %d\n", stored);
    printf("means: %.4f\n", (double)stored / ONE);
    return 0;
}
