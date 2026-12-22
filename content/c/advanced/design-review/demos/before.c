// file: cashbox.h
#ifndef CASHBOX_H
#define CASHBOX_H
extern int balance;
extern int err;
int process(int a, int b, int c);
char *text(int x);
#endif
// file: cashbox.c
#include <stdio.h>
#include "cashbox.h"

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

char *text(int x) {
    static char buf[32];
    snprintf(buf, sizeof buf, "balance: %d", x);
    return buf;
}
// file: main.c
#include <stdio.h>
#include "cashbox.h"

int main(void) {
    balance = 500;
    process(1, 100, 1);
    printf("%s\n", text(balance));
    if (!process(1, 450, 0)) {
        printf("error %d\n", err);
    }
    return 0;
}
