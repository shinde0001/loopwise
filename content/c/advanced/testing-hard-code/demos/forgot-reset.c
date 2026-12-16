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

static int calls = 0;

static void spy_dispense(int notes) {
    (void)notes;
    calls++;
}

/* Gives 1 if it paid. */
int withdraw(int amount, void (*dispense)(int notes)) {
    if (amount <= 0 || amount % 50 != 0) {
        return 0;
    }
    dispense(amount / 50);
    return 1;
}

int main(void) {
    withdraw(100, spy_dispense);
    check_case("one call for the first withdrawal", 1, calls);
    withdraw(50, spy_dispense);
    check_case("one call for the second withdrawal", 1, calls);
    printf("%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
