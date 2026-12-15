#include <stdio.h>

enum { CARD_INSIDE = 1, CHIP_READABLE = 2, STRIPE_DAMAGED = 4, CARD_LOCKED = 8 };

int main(void) {
    unsigned status = CARD_INSIDE | STRIPE_DAMAGED;
    printf("start   0x%X\n", status);
    status |= CARD_LOCKED;
    printf("set     0x%X\n", status);
    status &= ~STRIPE_DAMAGED;
    printf("clear   0x%X\n", status);
    status ^= CHIP_READABLE;
    printf("toggle  0x%X\n", status);
    printf("locked? %d\n", (status & CARD_LOCKED) != 0);
    return 0;
}
