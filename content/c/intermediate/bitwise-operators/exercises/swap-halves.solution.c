#include <stdio.h>

int main(void) {
    unsigned status = 0;
    if (scanf("%u", &status) != 1 || status > 255) {
        return 1;
    }
    unsigned high = status >> 4;
    unsigned low = status & 0x0F;
    unsigned swapped = (low << 4) | high;
    printf("%02X\n", swapped);
    return 0;
}
