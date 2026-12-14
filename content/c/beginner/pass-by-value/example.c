#include <stdio.h>

int balance_after(int balance, int amount) {
    if (amount > balance) {
        return balance;
    }
    balance = balance - amount;
    return balance;
}

int main(void) {
    int balance = 240;

    balance_after(balance, 50);
    printf("Only called: %d\n", balance);

    balance = balance_after(balance, 50);
    printf("Stored:      %d\n", balance);
    return 0;
}
