#include <stdio.h>

void deposit(int balance, int amount) {
    balance = balance + amount;
}

int main(void) {
    int balance = 0;
    int amount = 0;

    scanf("%d %d", &balance, &amount);
    deposit(balance, amount);
    printf("New balance: %d\n", balance);
    return 0;
}
