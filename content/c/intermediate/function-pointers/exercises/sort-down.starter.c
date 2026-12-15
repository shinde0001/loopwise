#include <stdio.h>
#include <stdlib.h>

// Smallest first, and dangerous for very large numbers.
int compare(const void *a, const void *b) {
    const int *x = a;
    const int *y = b;
    return *x - *y;
}

int main(void) {
    int amounts[50] = {0};
    int n = 0;

    scanf("%d", &n);
    if (n < 1 || n > 50) {
        n = 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%d", &amounts[i]);
    }
    qsort(amounts, n, sizeof amounts[0], compare);
    for (int i = 0; i < n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", amounts[i]);
    }
    printf("\n");
    return 0;
}
