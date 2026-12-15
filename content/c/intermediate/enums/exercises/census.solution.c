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
    int counts[CARD_STATE_COUNT] = {0};
    int invalid = 0;

    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%19s %d", name, &state);
        if (state < 0 || state >= CARD_STATE_COUNT) {
            invalid = invalid + 1;
        } else {
            counts[state] = counts[state] + 1;
        }
    }
    for (int s = 0; s < CARD_STATE_COUNT; s++) {
        printf("%s: %d\n", state_names[s], counts[s]);
    }
    if (invalid > 0) {
        printf("invalid: %d\n", invalid);
    }
    return 0;
}
