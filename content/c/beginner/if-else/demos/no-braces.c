#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 300;

    if (amount <= balance)
        printf("Please take your %d\n", amount);
        balance -= amount;

    printf("Balance: %d\n", balance);
    return 0;
}
