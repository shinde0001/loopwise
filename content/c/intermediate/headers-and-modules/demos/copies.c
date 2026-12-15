#include <stdio.h>

/* A copy of the fee rule from the cash machine program. */
int fee_for(int amount) {
    return amount < 1000 ? 25 : amount / 50;
}

int main(void) {
    printf("Statement: fee %d cents\n", fee_for(2000));
    return 0;
}
