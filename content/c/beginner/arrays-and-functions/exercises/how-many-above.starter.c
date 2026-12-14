#include <stdio.h>

int count_above(const int a[], int n, int limit) {
    // Count the elements that are larger than limit.
    // This version looks only at the first one.
    if (n > 0 && a[0] > limit) {
        return 1;
    }
    return 0;
}

int main(void) {
    int amounts[31] = {0};
    int days = 0;
    int limit = 0;
    scanf("%d %d", &days, &limit);

    for (int i = 0; i < days && i < 31; i++) {
        scanf("%d", &amounts[i]);
    }
    printf("Days above %d: %d\n", limit, count_above(amounts, days, limit));
    return 0;
}
