// file: account.h
#ifndef ACCOUNT_H
#define ACCOUNT_H
typedef struct Account Account;
/* Gives back a new account, or NULL when the opening amount is below 0.
   The caller owns it and must call account_destroy exactly once. */
Account *account_create(int opening);
/* Frees the account. NULL is allowed and does nothing. */
void account_destroy(Account *a);
int account_balance(const Account *a);
/* Adds the amount. Gives back 0, or -1 when the amount is 0 or below. */
int account_deposit(Account *a, int amount);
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

int account_deposit(Account *a, int amount) {
    if (amount <= 0) return -1;
    a->balance += amount;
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
    if (acc == NULL) {
        printf("cannot open\n");
        return 0;
    }
    if (account_deposit(acc, amount) != 0) {
        printf("deposit refused\n");
    }
    printf("balance: %d\n", account_balance(acc));
    account_destroy(acc);
    return 0;
}
