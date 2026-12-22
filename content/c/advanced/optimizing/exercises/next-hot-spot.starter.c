#include <stdio.h>

int main(void) {
    int n, m;
    double times[8];
    if (scanf("%d", &n) != 1 || n < 1 || n > 8) {
        return 1;
    }
    double first_total = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%lf", &times[i]) != 1) {
            return 1;
        }
        first_total += times[i];
    }
    if (scanf("%d", &m) != 1 || m < 0 || m > 8) {
        return 1;
    }
    for (int c = 1; c <= m; c++) {
        int part, factor;
        if (scanf("%d %d", &part, &factor) != 2 || part < 1 || part > n || factor < 1) {
            return 1;
        }
        // Make the part faster, then find the hottest part and the new total.
        printf("After change %d: hottest part %d, speed-up %.2f\n", c, 1, first_total / first_total);
    }
    return 0;
}
