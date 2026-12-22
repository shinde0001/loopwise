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
    int min_a = a[0], max_a = a[0], min_b = b[0], max_b = b[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < min_a) {
            min_a = a[i];
        }
        if (a[i] > max_a) {
            max_a = a[i];
        }
        if (b[i] < min_b) {
            min_b = b[i];
        }
        if (b[i] > max_b) {
            max_b = b[i];
        }
    }
    if (max_b < min_a) {
        printf("B is faster\n");
    } else if (max_a < min_b) {
        printf("A is faster\n");
    } else {
        printf("No clear winner\n");
    }
    return 0;
}
