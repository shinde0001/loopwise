// file: account.h
#ifndef ACCOUNT_H
#define ACCOUNT_H
typedef struct Account Account;
Account *account_create(int opening);
void account_destroy(Account *a);
int account_balance(const Account *a);
int account_withdraw(Account *a, int amount);
#endif
// file: account.c
#include <stdlib.h>
#include "account.h"

struct Account {
    int balance;
};

Account *account_create(int opening) {
    if (opening < 0) return NULL;
    Account *a = malloc(sizeof *a);
    if (a == NULL) return NULL;
    a->balance = opening;
    return a;
}

void account_destroy(Account *a) {
    free(a);
}

int account_balance(const Account *a) {
    return a->balance;
}

int account_withdraw(Account *a, int amount) {
    if (amount <= 0 || amount > a->balance) return -1;
    a->balance -= amount;
    return 0;
}
// file: main.c
#include <stdio.h>
#include "account.h"

int main(void) {
    int opening;
    int amount;
    if (scanf("%d %d", &opening, &amount) != 2) return 1;
    Account *acc = account_create(opening);
    if (acc == NULL) return 1;
    if (account_withdraw(acc, amount) == 0) {
        printf("paid\n");
    } else {
        printf("refused\n");
    }
    printf("balance: %d\n", account_balance(acc));
    account_destroy(acc);
    return 0;
}
