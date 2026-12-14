#include <stdio.h>

int main(void) {
    const int cents_per_coin = 100;
    int price_coins = 19;
    int fee_cents = 50;

    int total_cents = price_coins * cents_per_coin + fee_cents;
    printf("Total: %d cents\n", total_cents);
    return 0;
}
