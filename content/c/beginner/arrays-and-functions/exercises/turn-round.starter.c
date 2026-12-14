#include <stdio.h>

void reverse(int a[], int n) {
    // Swap the first element with the last one, and go on towards the middle.
    // This loop changes nothing yet:
    for (int i = 0; i < n / 2; i++) {
        a[i] = a[i];
    }
}

int main(void) {
    int amounts[31] = {0};
    int n = 0;
    scanf("%d", &n);
    for (int i = 0; i < n && i < 31; i++) {
        scanf("%d", &amounts[i]);
    }

    reverse(amounts, n);
    for (int i = 0; i < n; i++) {
        printf("%d ", amounts[i]);
    }
    printf("\n");
    return 0;
}
