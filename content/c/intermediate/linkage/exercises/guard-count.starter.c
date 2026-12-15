// file: fees.h
#ifndef FEES_H
#define FEES_H
extern int fees_today;
void fee_charge(int amount);
#endif
// file: fees.c
#include "fees.h"

int fees_today = 0;

void fee_charge(int amount) {
    fees_today = fees_today + amount / 40;
}
// file: report.c
#include <stdio.h>
#include "fees.h"

void report_print(void) {
    printf("Fees so far: %d\n", fees_today);
    fees_today = 0;
}
// file: main.c
#include <stdio.h>
#include "fees.h"

void report_print(void);

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int amount;
        scanf("%d", &amount);
        fee_charge(amount);
        report_print();
    }
    return 0;
}
