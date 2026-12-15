// file: fees.h
#ifndef FEES_H
#define FEES_H

#define FEE_FLAT 25

struct fee_rule {
    int percent;
    int minimum;
};

int fee_flat(void);
int fee_with(const struct fee_rule *rule, int amount);

#endif
// file: fees.c
#include "fees.h"

int fee_flat(void) {
    return FEE_FLAT;
}

int fee_with(const struct fee_rule *rule, int amount) {
    int fee = amount * rule->percent / 100;
    return fee < rule->minimum ? rule->minimum : fee;
}
// file: main.c
#include <stdio.h>
#include "fees.h"

int main(void) {
    struct fee_rule abroad = { 2, 50 };
    printf("At home: %d cents\n", fee_flat());
    printf("Abroad, 1000: %d cents\n", fee_with(&abroad, 1000));
    printf("Abroad, 9000: %d cents\n", fee_with(&abroad, 9000));
    return 0;
}
