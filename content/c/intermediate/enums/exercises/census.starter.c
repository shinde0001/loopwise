#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED, CARD_STATE_COUNT };

const char *const state_names[CARD_STATE_COUNT] = {
    [CARD_ACTIVE] = "active",
    [CARD_BLOCKED] = "blocked",
    [CARD_CLOSED] = "closed",
};

int main(void) {
    int n = 0;
    char name[20];
    int state = 0;

    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%19s %d", name, &state);
        // Count each state here.
    }
    // Print one line per state, then the invalid ones if there were any.
    return 0;
}
