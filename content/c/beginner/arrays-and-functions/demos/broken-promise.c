#include <stdio.h>

void show_with_fee(const int a[], int n) {
    printf("With fee:");
    for (int i = 0; i < n; i++) {
        a[i] = a[i] + 2;
        printf(" %d", a[i]);
    }
    printf("\n");
}

int main(void) {
    int amounts[3] = {120, 40, 300};

    show_with_fee(amounts, 3);
    printf("Stored:   %d %d %d\n", amounts[0], amounts[1], amounts[2]);
    return 0;
}
