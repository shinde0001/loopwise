#include <stdio.h>

int sum_to(int n) {
    if (n <= 0) {
        return 0;
    }
    sum_to(n - 1);
    return n;
}

int main(void) {
    printf("%d\n", sum_to(4));
    return 0;
}
