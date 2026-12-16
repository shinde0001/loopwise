#include <limits.h>
#include <stdio.h>

int deposit_ok(int balance, int deposit) {
    int after = balance + deposit;
    if (after < balance) {
        return 0;
    }
    return 1;
}

int main(void) {
    printf("%d\n", deposit_ok(INT_MAX, 1));
    return 0;
}
