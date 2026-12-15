#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED };

int main(void) {
    enum card_state s = CARD_BLOCKED;

    printf("%d %d %d\n", CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED);
    if (s == CARD_BLOCKED) {
        printf("This card is blocked.\n");
    }
    return 0;
}
