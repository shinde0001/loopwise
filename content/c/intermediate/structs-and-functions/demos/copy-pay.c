#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

void withdraw(struct customer c, int amount) {
    c.balance = c.balance - amount;
    printf("In withdraw: %d\n", c.balance);
}

int main(void) {
    struct customer nora = {"Nora", 240, 4711};

    withdraw(nora, 50);
    printf("In main: %d\n", nora.balance);
    return 0;
}
