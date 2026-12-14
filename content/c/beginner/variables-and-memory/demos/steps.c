#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 50;
    balance = balance - amount;
    amount = 20;
    balance = balance - amount;
    printf("%d\n", balance);
    return 0;
}
