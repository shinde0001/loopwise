#include <stdio.h>

int sum_to(int n) {
    return n % 10 + sum_to(n - 1);
}

int main(void) {
    printf("%d\n", sum_to(3));
    return 0;
}
