#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 300;

    if (amount <= 0) {
        printf("Please choose an amount.\n");
    } else if (amount > balance) {
        printf("Not enough money.\n");
    } else {
        balance -= amount;
        printf("Please take your %d\n", amount);
    }
    printf("Balance: %d\n", balance);
    return 0;
}
