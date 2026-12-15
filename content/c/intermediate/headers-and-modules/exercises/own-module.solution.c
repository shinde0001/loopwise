// file: limits.h
#ifndef LIMITS_H
#define LIMITS_H

#define DAILY_LIMIT 50000

int limit_left(int withdrawn);
int limit_allows(int withdrawn, int amount);

#endif
// file: limits.c
#include "limits.h"

int limit_left(int withdrawn) {
    return DAILY_LIMIT - withdrawn;
}

int limit_allows(int withdrawn, int amount) {
    return amount > 0 && amount <= limit_left(withdrawn);
}
// file: main.c
#include <stdio.h>
#include "limits.h"

int main(void) {
    int withdrawn;
    int amount;
    scanf("%d %d", &withdrawn, &amount);
    printf("Left today: %d\n", limit_left(withdrawn));
    if (limit_allows(withdrawn, amount)) {
        printf("Paid %d\n", amount);
    } else {
        printf("Refused %d\n", amount);
    }
    return 0;
}
