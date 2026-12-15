#include <stdio.h>

// Moves the caller's pointer past all zeros at the beginning.
// Returns how many zeros it skipped. It never moves past end.
int skip_zeros(const int **at, const int *end) {
    int skipped = 0;

    while (*at < end && **at == 0) {
        (*at)++;
        skipped++;
    }
    return skipped;
}

int main(void) {
    int amounts[50] = {0};
    int n = 0;

    scanf("%d", &n);
    if (n < 0 || n > 50) {
        n = 0;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &amounts[i]);
    }
    const int *cursor = amounts;
    int skipped = skip_zeros(&cursor, amounts + n);
    if (cursor == amounts + n) {
        printf("Skipped %d, none left\n", skipped);
    } else {
        printf("Skipped %d, first is %d\n", skipped, *cursor);
    }
    return 0;
}
