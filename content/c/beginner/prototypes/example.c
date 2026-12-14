#include <stdio.h>

int fee_for(int amount);
double in_percent(int part, int whole);

int main(void) {
    int amount = 250;
    int fee = fee_for(amount);

    printf("Fee: %d\n", fee);
    printf("That is %.1f percent\n", in_percent(fee, amount));
    return 0;
}

int fee_for(int amount) {
    return 1 + amount / 100;
}

double in_percent(int part, int whole) {
    return 100.0 * part / whole;
}
