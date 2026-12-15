// file: counts.h
#ifndef COUNTS_H
#define COUNTS_H
extern int withdrawals;
extern int paid_total;
void atm_withdraw(int amount);
void report_print(void);
#endif
// file: atm.c
#include "counts.h"

int withdrawals = 0;
int paid_total = 0;

void atm_withdraw(int amount) {
    withdrawals = withdrawals + 1;
    paid_total = paid_total + amount;
}
// file: report.c
#include <stdio.h>
#include "counts.h"

void report_print(void) {
    printf("Withdrawals: %d\n", withdrawals);
    printf("Paid: %d\n", paid_total);
}
// file: main.c
#include <stdio.h>
#include "counts.h"

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int amount;
        scanf("%d", &amount);
        atm_withdraw(amount);
    }
    report_print();
    return 0;
}
