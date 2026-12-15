#include <stdio.h>

struct customer {
    char name[8];
    int balance;
};

void withdraw(struct customer *c, int amount) {
    c->balance = c->balance - amount;
}

int main(void) {
    struct customer nora = {"Nora", 240};
    struct customer ben = {"Ben", 900};

    withdraw(&nora, 50);
    withdraw(&ben, 100);
    printf("%s %d, %s %d\n", nora.name, nora.balance, ben.name, ben.balance);
    return 0;
}
