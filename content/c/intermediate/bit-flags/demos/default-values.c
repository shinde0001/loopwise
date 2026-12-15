#include <stdio.h>

enum { CARD_INSIDE, CHIP_READABLE, STRIPE_DAMAGED, CARD_LOCKED };

int main(void) {
    unsigned status = CHIP_READABLE | STRIPE_DAMAGED;
    if (status & CARD_LOCKED) {
        printf("The card is locked\n");
    }
    printf("CARD_INSIDE is %d\n", CARD_INSIDE);
    return 0;
}
