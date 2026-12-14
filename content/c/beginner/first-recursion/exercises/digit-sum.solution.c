#include <stdio.h>

int digit_sum(int n) {
    if (n < 10) {
        return n;
    }
    return digit_sum(n / 10) + n % 10;
}

int main(void) {
    int n = 0;
    scanf("%d", &n);
    printf("Digit sum: %d\n", digit_sum(n));
    return 0;
}
