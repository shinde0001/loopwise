#include <stdio.h>

// Returns the address of the largest amount from `from` up to `end`.
// If the largest amount appears more than once, it returns the first one.
const int *largest(const int *from, const int *end) {
    const int *best = from;

    for (const int *p = from + 1; p < end; p++) {
        if (*p > *best) {
            best = p;
        }
    }
    return best;
}

int main(void) {
    int amounts[50] = {0};
    int n = 0;

    scanf("%d", &n);
    if (n < 1 || n > 50) {
        n = 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &amounts[i]);
    }
    const int *top = largest(amounts, amounts + n);
    printf("Customer %td: %d\n", top - amounts, *top);
    return 0;
}
