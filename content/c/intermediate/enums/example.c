#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED, CARD_STATE_COUNT };

struct customer {
    char name[20];
    enum card_state state;
};

const char *state_name(enum card_state s) {
    switch (s) {
    case CARD_ACTIVE:
        return "active";
    case CARD_BLOCKED:
        return "blocked";
    case CARD_CLOSED:
        return "closed";
    case CARD_STATE_COUNT:
        break;
    }
    return "unknown";
}

int main(void) {
    struct customer list[] = {{"Nora", CARD_ACTIVE}, {"Ben", CARD_BLOCKED}, {"Ada", CARD_CLOSED}};

    for (int i = 0; i < 3; i++) {
        printf("%-5s %d %s\n", list[i].name, list[i].state, state_name(list[i].state));
    }
    return 0;
}
