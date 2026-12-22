#include <stdio.h>
#include <stddef.h>

enum kind { WITHDRAWAL, DEPOSIT, TRANSFER };

static int fee_for(enum kind k, int amount) {
    switch (k) {
    case WITHDRAWAL:
        return amount <= 100 ? 2 : amount / 20;
    case DEPOSIT:
        return 0;
    case TRANSFER:
        return 5;
    }
    return -1;
}

int main(void) {
    int amounts[] = {50, 300, 2000};
    size_t count = sizeof amounts / sizeof amounts[0];
    long total = 0;
    for (size_t i = 0; i < count; i++) {
        total += fee_for(WITHDRAWAL, amounts[i]);
    }
    printf("fees: %ld\n", total);
    return 0;
}
