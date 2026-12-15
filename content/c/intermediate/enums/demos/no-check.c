#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED };

int main(void) {
    enum card_state s = 7;
    int n = CARD_CLOSED;

    printf("%d %d\n", s, n);
    printf("%zu %zu\n", sizeof s, sizeof CARD_CLOSED);
    return 0;
}
