// file: fees.h
#ifndef FEES_H
#define FEES_H
int fee_for(int amount);
#endif
// file: fees.c
#include "fees.h"

int fee_for(int amount, int is_customer) {
    if (is_customer) {
        return 0;
    }
    return amount < 1000 ? 25 : amount / 40;
}
// file: main.c
#include <stdio.h>
#include "fees.h"

int main(void) {
    printf("Fee: %d cents\n", fee_for(2000));
    return 0;
}
