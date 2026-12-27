#include <stdio.h>

int main(void) {
    int labels[] = {0, 1, 1, 7, 1, 0, 1, 1};
    int n = sizeof labels / sizeof labels[0];
    int digits[3] = {0, 1, 7};
    int smallest = n;

    for (int d = 0; d < 3; d++) {
        int count = 0;
        printf("%d ", digits[d]);
        for (int i = 0; i < n; i++) {
            if (labels[i] == digits[d]) {
                count++;
                printf("#");
            }
        }
        printf(" %d\n", count);
        if (count < smallest) {
            smallest = count;
        }
    }
    printf("%d slips, but only %d in the smallest group\n", n, smallest);
    return 0;
}
