#include <stdio.h>

int main(void) {
    unsigned status = 0x2D;
    int bit = 2;
    unsigned moved = status >> bit;
    unsigned lowest = moved & 1;
    printf("Bit %d of %u is %u\n", bit, status, lowest);
    return 0;
}
