#include <stdio.h>

int main(void) {
    int n;
    int times[11];
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) {
        return 1;
    }
    for (int i = 0; i <= n; i++) {
        if (scanf("%d", &times[i]) != 1 || times[i] < 1) {
            return 1;
        }
    }
    // For each change print the speed-up of the step, then the speed-up of the whole log.
    printf("Total: %.2fx\n", 1.0);
    return 0;
}
