#include <stdio.h>

int main(void) {
    int balance = 10000010;
    int deposit = 1;

    balance = balance + deposit;
    printf("Balance in cents: %d\n", balance);
    return 0;
}
