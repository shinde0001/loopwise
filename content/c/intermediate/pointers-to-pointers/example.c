#include <stdio.h>

int skip_small(const int **at, const int *end, int limit) {
    int skipped = 0;

    while (*at < end && **at < limit) {
        (*at)++;
        skipped++;
    }
    return skipped;
}

int main(void) {
    int amounts[5] = {5, 20, 300, 7, 450};
    const int *cursor = amounts;
    int skipped = skip_small(&cursor, amounts + 5, 100);

    printf("Skipped %d, now at %d\n", skipped, *cursor);
    return 0;
}
