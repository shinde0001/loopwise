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
    for (int k = 1; k <= n; k++) {
        double step = (double)times[k - 1] / times[k];
        printf("Step %d: %.2fx%s\n", k, step, step < 1.05 ? " (not worth it)" : "");
    }
    printf("Total: %.2fx\n", (double)times[0] / times[n]);
    return 0;
}
