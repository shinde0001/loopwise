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
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (times[j] > times[j + 1]) {
                int keep = times[j];
                times[j] = times[j + 1];
                times[j + 1] = keep;
            }
        }
    }
    printf("Best: %d, median: %d\n", times[0], times[(n - 1) / 2]);
    return 0;
}
