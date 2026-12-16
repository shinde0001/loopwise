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

/* The rules: an amount of 0 or less is invalid, and the fee is -1.
   Up to and including 100, the fee is 2.
   Above 100 it is a twentieth of the amount (amount / 20), but never more than 50. */
int fee_good(int amount) {
    if (amount <= 0) {
        return -1;
    }
    if (amount <= 100) {
        return 2;
    }
    int fee = amount / 20;
    return fee > 50 ? 50 : fee;
}

/* Three copies, each with one mistake. */
int fee_bug1(int amount) {
    if (amount <= 0) {
        return -1;
    }
    if (amount < 100) {
        return 2;
    }
    int fee = amount / 20;
    return fee > 50 ? 50 : fee;
}

int fee_bug2(int amount) {
    if (amount <= 0) {
        return -1;
    }
    if (amount <= 100) {
        return 2;
    }
    return amount / 20;
}

int fee_bug3(int amount) {
    if (amount < 0) {
        return -1;
    }
    if (amount <= 100) {
        return 2;
    }
    int fee = amount / 20;
    return fee > 50 ? 50 : fee;
}

static int run_tests(int (*fee_for)(int)) {
    checks = 0;
    failures = 0;
    CHECK_INT(-1, fee_for(-5));
    CHECK_INT(-1, fee_for(0));
    CHECK_INT(2, fee_for(1));
    CHECK_INT(2, fee_for(100));
    CHECK_INT(5, fee_for(101));
    CHECK_INT(50, fee_for(1020));
    CHECK_INT(50, fee_for(2000));
    return failures;
}

int main(void) {
    int (*bugs[])(int) = {fee_bug1, fee_bug2, fee_bug3};
    printf("good version: %s\n", run_tests(fee_good) == 0 ? "all checks passed" : "your checks are wrong");
    for (int i = 0; i < 3; i++) {
        printf("bug %d: %s\n", i + 1, run_tests(bugs[i]) > 0 ? "caught" : "NOT caught");
    }
    return 0;
}
