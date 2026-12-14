#include <stdio.h>

void pay(void) {
    balance = balance - 50;
}

int main(void) {
    int balance = 240;

    pay();
    printf("Balance: %d\n", balance);
    return 0;
}
