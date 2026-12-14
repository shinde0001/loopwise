#include <stdio.h>

void pay_fee(int *balance) {
    balance = NULL;
}

void pay_fee_right(int *balance) {
    *balance = *balance - 2;
}

int main(void) {
    int balance = 240;

    pay_fee(&balance);
    printf("%d\n", balance);
    pay_fee_right(&balance);
    printf("%d\n", balance);
    return 0;
}
