#include <stdint.h>
#include <stdio.h>

enum { BITS = 8, ONE = 1 << BITS };

int main(void) {
    int32_t a = 384;
    int32_t b = 128;
    int32_t raw = a * b;
    int32_t result = raw >> BITS;
    printf("a = 1.5 is %d, b = 0.5 is %d\n", a, b);
    printf("raw product: %d\n", raw);
    printf("shifted back: %d, which means %.2f\n", result, (double)result / ONE);
    return 0;
}
