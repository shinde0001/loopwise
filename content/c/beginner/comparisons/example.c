#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 300;
    int enough = amount <= balance;
    int everything = amount == balance;

    printf("Enough money: %d\n", enough);
    printf("Takes everything: %d\n", everything);
    printf("Full twenties: %d\n", amount % 20 == 0);
    return 0;
}
