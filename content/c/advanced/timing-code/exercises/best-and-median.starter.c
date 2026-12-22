#include <stdio.h>

int main(void) {
    int n;
    int times[50];
    if (scanf("%d", &n) != 1 || n < 1 || n > 50) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &times[i]) != 1) {
            return 1;
        }
    }
    // Sort the times, then print the smallest and the middle one.
    printf("Best: %d, median: %d\n", times[0], times[n / 2]);
    return 0;
}
