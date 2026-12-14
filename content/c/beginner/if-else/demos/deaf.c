#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 300;
    int enough = amount <= balance;

    printf("Enough money: %d\n", enough);
    printf("Please take your %d\n", amount);
    return 0;
}
