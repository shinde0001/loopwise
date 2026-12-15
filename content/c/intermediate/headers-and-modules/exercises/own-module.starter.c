// file: limits.h
#ifndef LIMITS_H
#define LIMITS_H

#endif
// file: limits.c
#include "limits.h"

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
