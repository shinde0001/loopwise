#include <stdio.h>

int main(void) {
    float balance = 100000.10f;
    float deposit = 0.01f;

    balance = balance + deposit;
    printf("Balance in cents: %.0f\n", balance * 100);
    return 0;
}
