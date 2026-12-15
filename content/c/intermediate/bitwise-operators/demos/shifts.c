#include <stdio.h>

int main(void) {
    unsigned x = 5;
    printf("%u << 1 = %u\n", x, x << 1);
    printf("%u << 2 = %u\n", x, x << 2);
    printf("%u << 3 = %u\n", x, x << 3);
    unsigned y = 45;
    printf("%u >> 1 = %u\n", y, y >> 1);
    printf("%u >> 4 = %u\n", y, y >> 4);
    printf("%u & 15 = %u\n", y, y & 15);
    return 0;
}
