#include <stdio.h>

#define PAY(n) { paid = paid + (n); count++; }

int main(void) {
    int paid = 0;
    int count = 0;
    int balance = 80;

    if (balance >= 50)
        PAY(50);
    else
        printf("Refused\n");
    printf("Paid %d in %d withdrawals\n", paid, count);
    return 0;
}
