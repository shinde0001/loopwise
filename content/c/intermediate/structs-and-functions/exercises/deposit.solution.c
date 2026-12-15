#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

void deposit(struct customer *c, int amount) {
    c->balance = c->balance + amount;
}

int main(void) {
    struct customer c = {0};
    int amount = 0;

    scanf("%19s %d %d", c.name, &c.balance, &amount);
    deposit(&c, amount);
    printf("%s: %d\n", c.name, c.balance);
    return 0;
}
