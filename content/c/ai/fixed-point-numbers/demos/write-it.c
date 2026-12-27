#include <math.h>
#include <stdint.h>
#include <stdio.h>

enum { BITS = 8, ONE = 1 << BITS, HALF = ONE / 2 };

int32_t to_fixed(float value) {
    return (int32_t)lroundf(value * ONE);
}

int32_t fixed_multiply(int32_t a, int32_t b) {
    return (int32_t)(((int64_t)a * b + HALF) >> BITS);
}

int main(void) {
    float a = 30.4f;
    float b = 0.3f;
    int32_t product = fixed_multiply(to_fixed(a), to_fixed(b));
    printf("stored: %d and %d\n", to_fixed(a), to_fixed(b));
    printf("float: %.4f\n", a * b);
    printf("fixed: %.4f\n", (double)product / ONE);
    return 0;
}
