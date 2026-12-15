#include <stdio.h>

void sort_up(int *a, int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int spare = a[j];
                a[j] = a[j + 1];
                a[j + 1] = spare;
            }
        }
    }
}

void sort_down(int *a, int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] < a[j + 1]) {
                int spare = a[j];
                a[j] = a[j + 1];
                a[j + 1] = spare;
            }
        }
    }
}

int main(void) {
    int amounts[5] = {120, 45, 300, 7, 88};

    sort_up(amounts, 5);
    printf("%d %d %d %d %d\n", amounts[0], amounts[1], amounts[2], amounts[3], amounts[4]);
    sort_down(amounts, 5);
    printf("%d %d %d %d %d\n", amounts[0], amounts[1], amounts[2], amounts[3], amounts[4]);
    return 0;
}
