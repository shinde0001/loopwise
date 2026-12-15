#include <stdio.h>

#define PAY(amount) \
    do { \
        balance = balance - (amount); \
        count++; \
    } while (0)

int main(void) {
    int balance = 0;
    int count = 0;
    int amount = 0;
    scanf("%d", &balance);
    while (scanf("%d", &amount) == 1) {
        if (amount > 0 && amount <= balance)
            PAY(amount);
        else
            printf("Refused %d\n", amount);
    }
    printf("Withdrawals: %d\n", count);
    printf("Balance: %d\n", balance);
    return 0;
}
