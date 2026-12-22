#include <stdio.h>

/* Gives the sum of the two largest amounts (or the one amount, when there is only one). */
int top_two(int *a, int n) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (a[j] > a[i]) {
                int t = a[i];
                a[i] = a[j];
                a[j] = t;
            }
        }
    }
    return n >= 2 ? a[0] + a[1] : a[0];
}

int main(void) {
    int amounts[16];
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 16) return 1;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &amounts[i]) != 1) return 1;
    }
    int sum = top_two(amounts, n);
    for (int i = 0; i < n; i++) {
        printf("%d%s", amounts[i], i + 1 < n ? " " : "\n");
    }
    printf("top two: %d\n", sum);
    return 0;
}
