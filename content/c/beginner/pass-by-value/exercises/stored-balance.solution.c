#include <stdio.h>

int deposit(int balance, int amount) {
    return balance + amount;
}

int main(void) {
    int balance = 0;
    int amount = 0;

    scanf("%d %d", &balance, &amount);
    balance = deposit(balance, amount);
    printf("New balance: %d\n", balance);
    return 0;
}
