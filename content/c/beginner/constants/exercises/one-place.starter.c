#include <stdio.h>

int main(void) {
    int balance = 500;

    printf("Every withdrawal costs 2\n");
    balance = balance - 100 - 2;
    balance = balance - 50 - 2;
    printf("Two withdrawals, balance: %d\n", balance);
    return 0;
}
