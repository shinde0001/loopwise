#include <stdio.h>

int main(void) {
    int balance_in_cents = 1999;

    balance_in_cents = balance_in_cents - 500;
    printf("%d cents\n", balance_in_cents);
    return 0;
}
