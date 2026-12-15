#include <stdio.h>

int main(void) {
    unsigned status = 0;
    if (scanf("%u", &status) != 1 || status > 255) {
        return 1;
    }
    char order = 0;
    int bit = 0;
    while (scanf(" %c %d", &order, &bit) == 2) {
        unsigned mask = 1u << bit;
        if (order == 'S') {
            status |= mask;
        } else if (order == 'C') {
            status &= ~mask;
        } else if (order == 'T') {
            status ^= mask;
        }
    }
    printf("0x%02X\n", status);
    return 0;
}
