#include <stdio.h>

enum kind { WITHDRAWAL, DEPOSIT, TRANSFER };

/* Withdrawal: 2 up to and including 100, above that a twentieth of the amount. Deposit: 0. Transfer: 5. */
static long fee_for(enum kind k, long amount) {
    switch (k) {
    case WITHDRAWAL:
        if (amount <= 100) {
            return 2;
        }
        return amount / 20;
    case DEPOSIT:
        return 0;
    case TRANSFER:
        return 5;
    }
    return -1;
}

int main(void) {
    char letter = 'w';
    long amount = 0;
    if (scanf(" %c %ld", &letter, &amount) != 2) {
        return 1;
    }
    enum kind k = letter == 'd' ? DEPOSIT : letter == 't' ? TRANSFER : WITHDRAWAL;
    long fee = fee_for(k, amount);
    printf("fee %ld\n", fee);
    return 0;
}
