#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 300;

    balance -= amount;
    printf("Please take your %d\n", amount);
    printf("New balance: %d\n", balance);
    return 0;
}
