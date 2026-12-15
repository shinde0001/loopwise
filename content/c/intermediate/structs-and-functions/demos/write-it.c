#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

void deposit(struct customer *c, int amount) {
    c->balance = c->balance + amount;
}

int main(void) {
    struct customer nora = {"Nora", 240};

    deposit(&nora, 60);
    printf("%s: %d\n", nora.name, nora.balance);
    return 0;
}
