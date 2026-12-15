#include <stdio.h>

// Counts the amounts from `from` up to `end` (end itself not included)
// that are larger than limit.
int count_over(const int *from, const int *end, int limit) {
    int count = 0;

    while (from < end) {
        if (*from > limit) {
            count++;
        }
        from++;
    }
    return count;
}

int main(void) {
    int amounts[50] = {0};
    int limit = 0;
    int n = 0;

    scanf("%d %d", &limit, &n);
    if (n < 0 || n > 50) {
        n = 0;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &amounts[i]);
    }
    printf("%d over %d\n", count_over(amounts, amounts + n, limit), limit);
    return 0;
}
