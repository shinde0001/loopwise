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
// file: limits.h
#ifndef LIMITS_H
#define LIMITS_H
int limit_allows(int withdrawn, int amount);
#endif
// file: limits.c
#include "limits.h"

static const int daily_limit = 50000;

int limit_allows(int withdrawn, int amount) {
    return amount > 0 && withdrawn + amount <= daily_limit;
}
// file: main.c
#include <stdio.h>
#include "fees.h"
#include "limits.h"

int main(void) {
    int withdrawn = 48000;
    int asks[] = { 1500, 3000 };
    for (int i = 0; i < 2; i++) {
        if (limit_allows(withdrawn, asks[i])) {
            withdrawn = withdrawn + asks[i];
            printf("Paid %d, fee %d\n", asks[i], fee_for(asks[i]));
        } else {
            printf("Refused %d\n", asks[i]);
        }
    }
    return 0;
}
