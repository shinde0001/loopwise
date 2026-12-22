#include <stdio.h>

/* Gives the sum of the two largest amounts (or the one amount, when there is only one). Does not change the array. */
int top_two(const int *a, int n) {
    int first = a[0];
    int second = 0;
    int have_second = 0;
    for (int i = 1; i < n; i++) {
        if (a[i] > first) {
            second = first;
            have_second = 1;
            first = a[i];
        } else if (!have_second || a[i] > second) {
            second = a[i];
            have_second = 1;
        }
    }
    return have_second ? first + second : first;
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
