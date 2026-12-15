#include <stdio.h>

enum card_state { CARD_ACTIVE, CARD_BLOCKED, CARD_CLOSED, CARD_STATE_COUNT };

const char *const state_names[CARD_STATE_COUNT] = {
    [CARD_ACTIVE] = "active",
    [CARD_BLOCKED] = "blocked",
    [CARD_CLOSED] = "closed",
};

int main(void) {
    int input = 0;

    if (scanf("%d", &input) != 1 || input < 0 || input >= CARD_STATE_COUNT) {
        printf("No such state\n");
        return 1;
    }
    enum card_state s = input;
    printf("%d states, this one is %s\n", CARD_STATE_COUNT, state_names[s]);
    return 0;
}
