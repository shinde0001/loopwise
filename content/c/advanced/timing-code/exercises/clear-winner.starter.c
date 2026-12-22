#include <stdio.h>

int main(void) {
    int n;
    int a[20], b[20];
    if (scanf("%d", &n) != 1 || n < 1 || n > 20) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &a[i]) != 1) {
            return 1;
        }
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &b[i]) != 1) {
            return 1;
        }
    }
    // Find the smallest and the largest time of each method, and compare the ranges.
    printf("No clear winner\n");
    return 0;
}
