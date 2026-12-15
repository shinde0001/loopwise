#include <stdio.h>

enum { CARD_INSIDE = 1, CHIP_READABLE = 2, STRIPE_DAMAGED = 4, CARD_LOCKED = 8 };

int main(void) {
    unsigned status = CARD_INSIDE | STRIPE_DAMAGED | CARD_LOCKED;
    unsigned wrong = status;
    wrong &= CARD_LOCKED;
    unsigned right = status;
    right &= ~CARD_LOCKED;
    printf("wrong 0x%X, right 0x%X\n", wrong, right);
    return 0;
}
