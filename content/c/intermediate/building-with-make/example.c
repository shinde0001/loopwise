// file: fees.h
#ifndef FEES_H
#define FEES_H
int fee_for(int amount);
#endif
// file: fees.c
#include "fees.h"

int fee_for(int amount) {
    return amount < 1000 ? 25 : amount / 40;
}
// file: report.h
#ifndef REPORT_H
#define REPORT_H
void report_fee(int amount, int fee);
#endif
// file: report.c
#include <stdio.h>
#include "report.h"

void report_fee(int amount, int fee) {
    printf("Amount %d, fee %d cents\n", amount, fee);
}
// file: main.c
#include "fees.h"
#include "report.h"

int main(void) {
    report_fee(2000, fee_for(2000));
    return 0;
}
