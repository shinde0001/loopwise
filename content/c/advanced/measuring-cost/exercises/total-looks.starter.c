#include <stdio.h>

int main(void) {
    int n;
    int numbers[1000];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        numbers[i] = i;
    }
    long total = 0;
    int worst = 0;
    // For every wanted number from 0 to n - 1: run a binary search and count its looks.
    printf("Total: %ld, worst: %d\n", total, worst);
    return 0;
}
