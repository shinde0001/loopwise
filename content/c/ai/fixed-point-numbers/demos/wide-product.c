#include <stdint.h>
#include <stdio.h>

enum { BITS = 8 };

int main(void) {
    int32_t a = 200 << BITS;
    int32_t b = 200 << BITS;
    int32_t product = (int32_t)(((int64_t)a * b) >> BITS);
    printf("200 * 200 = %d\n", product >> BITS);
    return 0;
}
