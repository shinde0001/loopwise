#include <stdio.h>

typedef struct customer {
    char name[20];
    int balance;
} Customer;

Customer open_account(const char *name, int balance) {
    Customer c = {.balance = balance};
    snprintf(c.name, sizeof c.name, "%s", name);
    return c;
}

int withdraw(Customer *c, int amount) {
    if (amount <= 0 || amount > c->balance) {
        return 0;
    }
    c->balance = c->balance - amount;
    return 1;
}

void show(const Customer *c) {
    printf("%s: %d\n", c->name, c->balance);
}

int main(void) {
    Customer nora = open_account("Nora", 240);

    if (!withdraw(&nora, 300)) {
        printf("Refused\n");
    }
    withdraw(&nora, 40);
    show(&nora);
    return 0;
}
