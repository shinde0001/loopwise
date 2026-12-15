// file: fees.h
#ifndef FEES_H
#define FEES_H
int fees_today = 0;
void fee_charge(int amount);
#endif
// file: fees.c
#include "fees.h"

void fee_charge(int amount) {
    fees_today = fees_today + amount / 40;
}
// file: main.c
#include <stdio.h>
#include "fees.h"

int main(void) {
    fee_charge(2000);
    printf("Fees today: %d cents\n", fees_today);
    return 0;
}
