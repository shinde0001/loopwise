#include <stdio.h>

int find_sorted(const int a[], int n, int wanted) {
    int low = 0;
    int high = n - 1;
    while (low <= high) {
        int middle = low + (high - low) / 2;
        if (a[middle] == wanted) {
            return middle;
        }
        if (a[middle] < wanted) {
            low = middle + 1;
        } else {
            high = middle - 1;
        }
    }
    return -1;
}

void report(const int a[], int n, int wanted) {
    int at = find_sorted(a, n, wanted);
    if (at == -1) {
        printf("%d is not there\n", wanted);
    } else {
        printf("%d stands at index %d\n", wanted, at);
    }
}

int main(void) {
    int a[5] = {10, 20, 30, 40, 50};
    for (int i = 0; i < 5; i++) {
        printf("%d ", a[i]);
    }
    printf("\n");

    report(a, 5, 30);
    report(a, 5, 35);
    return 0;
}
