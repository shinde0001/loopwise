#include <stdio.h>

int find(const int a[], int n, int wanted) {
    for (int i = 0; i < n; i++) {
        if (a[i] == wanted) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    int amounts[5] = {120, 40, 300, 0, 210};
    int at = find(amounts, 5, 75);

    printf("Day %d: %d\n", at + 1, amounts[at]);
    return 0;
}
