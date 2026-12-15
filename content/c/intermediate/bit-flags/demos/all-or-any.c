#include <stdio.h>

enum { CARD_INSIDE = 1, CHIP_READABLE = 2, STRIPE_DAMAGED = 4 };

int main(void) {
    unsigned status = CARD_INSIDE | CHIP_READABLE;
    unsigned both = CHIP_READABLE | STRIPE_DAMAGED;
    printf("any of them: %d\n", (status & both) != 0);
    printf("all of them: %d\n", (status & both) == both);
    return 0;
}
