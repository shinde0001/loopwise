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
    say("Card inside", 0);
    say("Chip readable", 0);
    say("Stripe damaged", 0);
    return 0;
}
