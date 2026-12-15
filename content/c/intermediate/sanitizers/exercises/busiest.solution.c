#include <stdio.h>

int main(void) {
    int n;
    int counts[11] = {0};
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int hour;
        scanf("%d", &hour);
        counts[hour - 8]++;
    }
    int best = 0;
    for (int h = 1; h < 11; h++) {
        if (counts[h] > counts[best]) {
            best = h;
        }
    }
    printf("Busiest hour: %d:00 (%d)\n", best + 8, counts[best]);
    return 0;
}
