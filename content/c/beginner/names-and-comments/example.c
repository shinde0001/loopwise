#include <stdio.h>

/* Pays out cash for one customer.
   All amounts are in cents. */
int main(void) {
    const int fee_cents = 200;
    int balance_cents = 24000;
    int withdrawal_cents = 5000;

    // The bank takes the fee for every withdrawal. See contract, part 4.
    balance_cents = balance_cents - withdrawal_cents - fee_cents;

    printf("New balance: %d cents\n", balance_cents);
    return 0;
}
