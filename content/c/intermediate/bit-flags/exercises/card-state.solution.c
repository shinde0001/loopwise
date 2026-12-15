#include <stdio.h>

enum { CARD_INSIDE = 1 << 0, CHIP_READABLE = 1 << 1, STRIPE_DAMAGED = 1 << 2 };

void say(const char *name, int yes) {
    printf("%s: %s\n", name, yes ? "yes" : "no");
}

int main(void) {
    unsigned status = 0;
    if (scanf("%u", &status) != 1 || status > 255) {
        return 1;
    }
    say("Card inside", (status & CARD_INSIDE) != 0);
    say("Chip readable", (status & CHIP_READABLE) != 0);
    say("Stripe damaged", (status & STRIPE_DAMAGED) != 0);
    return 0;
}
