#include <stdint.h>
#include <stdio.h>

enum { BITS = 8, ONE = 1 << BITS };

int main(void) {
    int32_t z = 96;
    int32_t bias = 1;
    printf("wrong: %.3f\n", (double)(z + bias) / ONE);
    printf("right: %.3f\n", (double)(z + bias * ONE) / ONE);
    return 0;
}
