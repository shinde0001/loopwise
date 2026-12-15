#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED, CARD_FROZEN };

int can_withdraw(enum card_state s) {
    switch (s) {
    case CARD_ACTIVE:
        return 1;
    case CARD_BLOCKED:
    case CARD_CLOSED:
        return 0;
    }
    return 1;
}

int main(void) {
    printf("%d\n", can_withdraw(CARD_FROZEN));
    return 0;
}
