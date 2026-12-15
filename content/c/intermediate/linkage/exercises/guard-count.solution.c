// file: fees.h
#ifndef FEES_H
#define FEES_H
void fee_charge(int amount);
int fee_total(void);
#endif
// file: fees.c
#include "fees.h"

static int fees_today = 0;

void fee_charge(int amount) {
    fees_today = fees_today + amount / 40;
}

int fee_total(void) {
    return fees_today;
}
// file: report.c
#include <stdio.h>
#include "fees.h"

void report_print(void) {
    printf("Fees so far: %d\n", fee_total());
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
