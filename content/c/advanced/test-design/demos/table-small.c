#include <stdio.h>

int fee_for(int amount) {
    if (amount <= 0) {
        return -1;
    }
    return amount <= 100 ? 2 : amount / 20;
}

typedef struct {
    int amount;
    int expected;
} FeeCase;

int main(void) {
    FeeCase cases[] = {{0, -1}, {100, 2}, {101, 5}};
    for (int i = 0; i < 3; i++) {
        int got = fee_for(cases[i].amount);
        if (got == cases[i].expected) {
            printf("case %d ok\n", i);
        } else {
            printf("case %d FAIL\n", i);
        }
    }
    return 0;
}
