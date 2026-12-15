#include <stdio.h>
#include <stdlib.h>

// Counts how many withdrawals there were of 10, 20, 30, ... up to top.
int main(void) {
    int top = 0;
    if (scanf("%d", &top) != 1 || top < 10) {
        return 1;
    }
    int kinds = top / 10;
    int *counts = calloc(kinds, sizeof *counts);
    if (counts == NULL) {
        return 1;
    }

    int amount = 0;
    while (scanf("%d", &amount) == 1) {
        if (amount % 10 == 0 && amount >= 10 && amount <= top) {
            counts[amount / 10 - 1] = counts[amount / 10 - 1] + 1;
        }
    }

    for (int k = 0; k < kinds; k++) {
        printf("%d: %d\n", 10 * (k + 1), counts[k]);
    }
    free(counts);
    return 0;
}
