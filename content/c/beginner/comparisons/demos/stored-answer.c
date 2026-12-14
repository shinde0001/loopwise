#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 300;
    int enough = amount <= balance;
    amount = 100;
    printf("%d\n", enough);
    enough = amount <= balance;
    printf("%d\n", enough);
    return 0;
}
