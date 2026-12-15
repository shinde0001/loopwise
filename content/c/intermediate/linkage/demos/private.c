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
// file: main.c
#include <stdio.h>
#include "fees.h"

int main(void) {
    fee_charge(2000);
    fee_charge(4000);
    printf("Fees so far: %d cents\n", fee_total());
    return 0;
}
