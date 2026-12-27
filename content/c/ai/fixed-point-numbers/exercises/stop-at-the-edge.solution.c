#include <stdint.h>
#include <stdio.h>

enum { BITS = 8, HALF = 1 << (BITS - 1) };

int16_t multiply_saturated(int16_t a, int16_t b) {
    int32_t product = ((int32_t)a * b + HALF) >> BITS;
    if (product > INT16_MAX) {
        return INT16_MAX;
    }
    if (product < INT16_MIN) {
        return INT16_MIN;
    }
    return (int16_t)product;
}

int main(void) {
    int a;
    int b;
    while (scanf("%d %d", &a, &b) == 2) {
        printf("%d\n", multiply_saturated((int16_t)a, (int16_t)b));
    }
    return 0;
}
