#include <stdio.h>
#include <string.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED };

int apply(enum card_state *s, const char *order) {
    switch (*s) {
    case CARD_ACTIVE:
        if (strcmp(order, "block") == 0) {
            *s = CARD_BLOCKED;
            return 1;
        }
        break;
    case CARD_BLOCKED:
        if (strcmp(order, "unblock") == 0) {
            *s = CARD_ACTIVE;
            return 1;
        }
        break;
    case CARD_CLOSED:
        return 0;
    }
    if (strcmp(order, "close") == 0) {
        *s = CARD_CLOSED;
        return 1;
    }
    return 0;
}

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
        if (apply(&s, order)) {
            printf("%s: %s\n", order, state_name(s));
        } else {
            printf("%s: refused\n", order);
        }
    }
    return 0;
}
