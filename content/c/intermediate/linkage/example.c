// file: fees.h
#ifndef FEES_H
#define FEES_H
extern int fees_today;
void fee_charge(int amount);
#endif
// file: fees.c
#include "fees.h"

int fees_today = 0;

static int rule(int amount) {
    return amount < 1000 ? 25 : amount / 40;
}

void fee_charge(int amount) {
    fees_today = fees_today + rule(amount);
}
// file: main.c
#include <stdio.h>
#include "fees.h"

int main(void) {
    fee_charge(2000);
    fee_charge(400);
    printf("Fees today: %d cents\n", fees_today);
    return 0;
}
