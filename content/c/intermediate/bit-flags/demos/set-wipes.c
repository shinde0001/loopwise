#include <stdio.h>

enum { CARD_INSIDE = 1, CHIP_READABLE = 2, STRIPE_DAMAGED = 4, CARD_LOCKED = 8 };

int main(void) {
    unsigned status = CARD_INSIDE | STRIPE_DAMAGED;
    status = CARD_LOCKED;
    printf("0x%X\n", status);
    return 0;
}
