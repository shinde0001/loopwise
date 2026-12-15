#include <stdio.h>

enum {
    CARD_INSIDE    = 1 << 0,
    CHIP_READABLE  = 1 << 1,
    STRIPE_DAMAGED = 1 << 2,
    CARD_LOCKED    = 1 << 3,
    COVER_OPEN     = 1 << 4,
    BUSY           = 1 << 5,
    TIMEOUT        = 1 << 6,
    FAULT          = 1 << 7
};

void show(unsigned char status) {
    const char *names[8] = {"card-inside", "chip-readable", "stripe-damaged", "card-locked",
                            "cover-open", "busy", "timeout", "fault"};
    printf("0x%02X:", status);
    for (int i = 0; i < 8; i++) {
        if (status & (1u << i)) {
            printf(" %s", names[i]);
        }
    }
    printf("\n");
}

int main(void) {
    unsigned char status = 0;
    status |= CARD_INSIDE;
    status |= STRIPE_DAMAGED | CARD_LOCKED;
    status ^= BUSY;
    show(status);
    if ((status & STRIPE_DAMAGED) != 0 && (status & CHIP_READABLE) == 0) {
        printf("Nothing on the card can be read\n");
    }
    status &= ~CARD_LOCKED;
    status ^= BUSY;
    show(status);
    return 0;
}
