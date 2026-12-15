// file: fees.h
#ifndef FEES_H
#define FEES_H

int fee_for(int amount);
double fee_percent(int amount);

#endif
// file: fees.c
#include "fees.h"

int fee_for(int amount) {
    return amount < 1000 ? 25 : amount / 40;
}

double fee_percent(int amount) {
    return 100.0 * fee_for(amount) / amount;
}
// file: main.c
#include <stdio.h>
#include "fees.h"

int main(void) {
    int amount;
    scanf("%d", &amount);
    printf("Fee: %d cents\n", fee_for(amount));
    printf("That is %.2f percent\n", fee_percent(amount));
    return 0;
}
