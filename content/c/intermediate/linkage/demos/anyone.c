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
    printf("Fees so far: %d cents\n", fees_today);
    fees_today = 0;
}
// file: main.c
#include "fees.h"

void report_print(void);

int main(void) {
    fee_charge(2000);
    report_print();
    fee_charge(4000);
    report_print();
    return 0;
}
