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
#include <stdlib.h>
#include "cashbox.h"

#define FEE 2

struct Cashbox {
    int balance;
};

Cashbox *cashbox_create(int opening) {
    if (opening < 0) return NULL;
    Cashbox *b = malloc(sizeof *b);
    if (b == NULL) return NULL;
    b->balance = opening;
    return b;
}

void cashbox_destroy(Cashbox *b) {
    free(b);
}

int cashbox_balance(const Cashbox *b) {
    return b->balance;
}

static CashboxStatus take(Cashbox *b, int amount, int fee) {
    if (amount <= 0) return CB_BAD_AMOUNT;
    if (amount + fee > b->balance) return CB_NOT_ENOUGH;
    b->balance -= amount + fee;
    return CB_OK;
}

CashboxStatus cashbox_withdraw(Cashbox *b, int amount) {
    return take(b, amount, 0);
}

CashboxStatus cashbox_withdraw_with_fee(Cashbox *b, int amount) {
    return take(b, amount, FEE);
}

CashboxStatus cashbox_deposit(Cashbox *b, int amount) {
    if (amount <= 0) return CB_BAD_AMOUNT;
    b->balance += amount;
    return CB_OK;
}

const char *cashbox_status_text(CashboxStatus s) {
    switch (s) {
        case CB_OK: return "ok";
        case CB_NOT_ENOUGH: return "not enough";
        case CB_BAD_AMOUNT: return "bad amount";
    }
    return "unknown";
}

int cashbox_format(char *buf, size_t size, const Cashbox *b) {
    int n = snprintf(buf, size, "balance: %d", b->balance);
    return (n < 0 || (size_t)n >= size) ? -1 : 0;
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
