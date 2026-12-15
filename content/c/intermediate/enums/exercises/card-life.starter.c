#include <stdio.h>
#include <string.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED };

// Write: int apply(enum card_state *s, const char *order)
// It changes *s and returns 1, or changes nothing and returns 0.

const char *state_name(enum card_state s) {
    switch (s) {
    case CARD_ACTIVE:
        return "active";
    case CARD_BLOCKED:
        return "blocked";
    case CARD_CLOSED:
        return "closed";
    }
    return "unknown";
}

int main(void) {
    enum card_state s = CARD_ACTIVE;
    char order[20];

    while (scanf("%19s", order) == 1) {
        printf("%s: %s\n", order, state_name(s));
    }
    return 0;
}
