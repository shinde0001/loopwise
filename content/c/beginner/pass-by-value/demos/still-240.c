#include <stdio.h>

void pay(int balance) {
    balance = balance - 50;
    printf("In pay:  %d\n", balance);
}

int main(void) {
    int balance = 240;

    pay(balance);
    printf("In main: %d\n", balance);
    return 0;
}
