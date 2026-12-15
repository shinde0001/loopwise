#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED, CARD_STATE_COUNT };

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
    int input = 0;

    scanf("%d", &input);
    if (input < 0 || input >= CARD_STATE_COUNT) {
        printf("invalid\n");
        return 0;
    }
    enum card_state s = input;
    printf("%s\n", state_name(s));
    return 0;
}
