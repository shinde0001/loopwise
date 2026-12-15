#include <stdio.h>

#define FREE_AMOUNT 100
#define FEE(amount) ((amount) * 2 / 100)
#define SHOW(label, value) do { printf("%s: %d\n", (label), (value)); } while (0)

int larger(int a, int b) {
    return a > b ? a : b;
}

int main(void) {
    int amount = 1100;
    int fee = FEE(larger(amount - FREE_AMOUNT, 0));
    SHOW("Fee", fee);
    SHOW("Total", amount + fee);
    return 0;
}
