#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED };

int main(void) {
    enum card_state s = CARD_ACTIVE;

    scanf("%d", &s);
    printf("%d\n", s);
    return 0;
}
