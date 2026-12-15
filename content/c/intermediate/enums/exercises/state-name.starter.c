#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED, CARD_STATE_COUNT };

const char *state_name(enum card_state s) {
    // Return "active", "blocked" or "closed", with a switch over s.
    return "unknown";
}

int main(void) {
    int input = 0;

    scanf("%d", &input);
    // Check input. Only then turn it into an enum card_state.
    printf("%s\n", state_name(CARD_ACTIVE));
    return 0;
}
