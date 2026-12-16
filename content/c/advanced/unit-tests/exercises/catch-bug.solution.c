#include <stdio.h>

static int checks = 0;
static int failures = 0;

static void check_int(int expected, int actual, const char *what, int line) {
    checks++;
    if (expected != actual) {
        failures++;
        fprintf(stderr, "FAIL line %d: %s: expected %d, got %d\n", line, what, expected, actual);
    }
}
#define CHECK_INT(expected, actual) check_int((expected), (actual), #actual, __LINE__)

/* The rule: up to and including 100, the fee is 2. Above 100 it is a twentieth of the amount (amount / 20), but never more than 50. */
int fee_good(int amount) {
    if (amount <= 100) {
        return 2;
    }
    int fee = amount / 20;
    return fee > 50 ? 50 : fee;
}

/* Somebody changed this copy. It has one mistake. */
int fee_buggy(int amount) {
    if (amount <= 100) {
        return 2;
    }
    return amount / 20;
}

/* Runs the checks on one version and returns how many failed. */
static int run_tests(int (*fee_for)(int)) {
    checks = 0;
    failures = 0;
    CHECK_INT(2, fee_for(50));
    CHECK_INT(2, fee_for(100));
    CHECK_INT(5, fee_for(101));
    CHECK_INT(50, fee_for(2000));
    return failures;
}

int main(void) {
    printf("good version: %s\n", run_tests(fee_good) == 0 ? "all checks passed" : "your checks are wrong");
    printf("buggy version: %s\n", run_tests(fee_buggy) > 0 ? "bug caught" : "bug NOT caught");
    return 0;
}
