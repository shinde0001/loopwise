#include <stdio.h>

static int checks = 0;
static int failures = 0;

static void check_case(const char *name, int expected, int actual) {
    checks++;
    if (expected != actual) {
        failures++;
        fprintf(stderr, "FAIL %s: expected %d, got %d\n", name, expected, actual);
    }
}

/* Mira's rule: 0 or less is invalid (-1). Up to and including 100 the fee is 2.
   Above 100 it is amount / 20, but never more than 50. This copy has a mistake. */
int fee_for(int amount) {
    if (amount < 0) {
        return -1;
    }
    if (amount <= 100) {
        return 2;
    }
    int fee = amount / 20;
    return fee > 50 ? 50 : fee;
}

int main(void) {
    for (int amount = 31; amount <= 40; amount++) {
        check_case("an amount between 31 and 40", 2, fee_for(amount));
    }
    printf("%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
