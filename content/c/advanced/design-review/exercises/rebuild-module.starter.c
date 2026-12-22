// file: cashbox.h
#ifndef CASHBOX_H
#define CASHBOX_H
#include <stddef.h>

typedef struct Cashbox Cashbox;

typedef enum {
    CB_OK,
    CB_NOT_ENOUGH,
    CB_BAD_AMOUNT
} CashboxStatus;

/* Gives a new cashbox, or NULL when the opening amount is below 0 or there is no memory.
   The caller owns it and calls cashbox_destroy once. */
Cashbox *cashbox_create(int opening);
void cashbox_destroy(Cashbox *b);
int cashbox_balance(const Cashbox *b);

/* All three change the balance only when they give back CB_OK. */
CashboxStatus cashbox_withdraw(Cashbox *b, int amount);
CashboxStatus cashbox_withdraw_with_fee(Cashbox *b, int amount);
CashboxStatus cashbox_deposit(Cashbox *b, int amount);

const char *cashbox_status_text(CashboxStatus s);

/* Writes "balance: N" into buf. Gives back 0, or -1 when buf is too small. */
int cashbox_format(char *buf, size_t size, const Cashbox *b);
#endif
// file: cashbox.c
#include <stdio.h>
#include "cashbox.h"

/* The old module. It has global state and magic numbers, and it does not have the functions of cashbox.h. */
int balance = 0;
int err = 0;

int process(int a, int b, int c) {
    if (a == 1) {
        if (c) b = b + 2;
        if (b > balance) {
            err = 3;
            printf("not enough\n");
            return 0;
        }
        balance = balance - b;
        return 1;
    }
    if (a == 2) {
        balance = balance + b;
        return 1;
    }
    err = 1;
    return 0;
}
// file: main.c
#include <stdio.h>
#include "cashbox.h"

int main(void) {
    int opening;
    if (scanf("%d", &opening) != 1) return 1;
    Cashbox *box = cashbox_create(opening);
    if (box == NULL) {
        printf("cannot open\n");
        return 0;
    }
    char cmd;
    int amount;
    while (scanf(" %c %d", &cmd, &amount) == 2) {
        CashboxStatus st;
        if (cmd == 'w') {
            st = cashbox_withdraw(box, amount);
        } else if (cmd == 'f') {
            st = cashbox_withdraw_with_fee(box, amount);
        } else {
            st = cashbox_deposit(box, amount);
        }
        printf("%c %d: %s\n", cmd, amount, cashbox_status_text(st));
    }
    char line[32];
    if (cashbox_format(line, sizeof line, box) == 0) {
        printf("%s\n", line);
    }
    cashbox_destroy(box);
    return 0;
}
