#include <stdio.h>

int count_above(const int a[], int n, int limit) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > limit) {
            count++;
        }
    }
    return count;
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
