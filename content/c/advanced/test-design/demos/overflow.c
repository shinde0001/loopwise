#include <limits.h>
#include <stdio.h>

int fee_for(int amount) {
    if (amount <= 0) {
        return -1;
    }
    if (amount <= 100) {
        return 2;
    }
    int fee = amount / 20;
    return fee > 50 ? 50 : fee;
}

/* The total that leaves the customer's account: the amount plus the fee. */
int total_with_fee(int amount) {
    return amount + fee_for(amount);
}

int main(void) {
    printf("%d\n", total_with_fee(100));
    printf("%d\n", total_with_fee(INT_MAX));
    return 0;
}
