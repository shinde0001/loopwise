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

/* Gives 1 if the notes came out, and 0 if the dispenser is jammed. */
typedef int (*DispenseFn)(int notes);

/* The rule: the amount must be above 0, a multiple of 50, and not more than the balance. Otherwise nothing happens, and the dispenser is not asked.
   Then the dispenser is asked for amount / 50 notes. If it is jammed, nothing changes and the result is 0.
   If the notes came out, the amount leaves the balance, and the result is 1. */
int withdraw_good(int *balance, int amount, DispenseFn dispense) {
    if (amount <= 0 || amount % 50 != 0 || amount > *balance) {
        return 0;
    }
    if (!dispense(amount / 50)) {
        return 0;
    }
    *balance -= amount;
    return 1;
}

/* Three copies, each with one mistake. */
int withdraw_bug1(int *balance, int amount, DispenseFn dispense) {
    if (amount <= 0 || amount % 50 != 0 || amount > *balance) {
        return 0;
    }
    *balance -= amount;
    if (!dispense(amount / 50)) {
        return 0;
    }
    return 1;
}

int withdraw_bug2(int *balance, int amount, DispenseFn dispense) {
    if (amount <= 0 || amount % 50 != 0) {
        return 0;
    }
    if (!dispense(amount / 50)) {
        return 0;
    }
    *balance -= amount;
    return 1;
}

int withdraw_bug3(int *balance, int amount, DispenseFn dispense) {
    if (amount <= 0 || amount % 50 != 0) {
        return 0;
    }
    int came_out = dispense(amount / 50);
    if (amount > *balance || !came_out) {
        return 0;
    }
    *balance -= amount;
    return 1;
}

static int calls = 0;

static int dispense_ok(int notes) {
    (void)notes;
    calls++;
    return 1;
}

static int dispense_jam(int notes) {
    (void)notes;
    calls++;
    return 0;
}

/* Runs your checks on one version, and gives back how many failed. */
static int run_tests(int (*withdraw)(int *, int, DispenseFn)) {
    checks = 0;
    failures = 0;
    int balance = 300;
    calls = 0;
    check_case("paid", 1, withdraw(&balance, 100, dispense_ok));
    check_case("balance after paying", 200, balance);
    balance = 300;
    calls = 0;
    check_case("jam: refused", 0, withdraw(&balance, 100, dispense_jam));
    check_case("jam: balance stays", 300, balance);
    balance = 100;
    calls = 0;
    check_case("too much: refused", 0, withdraw(&balance, 150, dispense_ok));
    check_case("too much: balance stays", 100, balance);
    check_case("too much: dispenser not asked", 0, calls);
    return failures;
}

int main(void) {
    int (*bugs[])(int *, int, DispenseFn) = {withdraw_bug1, withdraw_bug2, withdraw_bug3};
    printf("good version: %s\n", run_tests(withdraw_good) == 0 ? "all checks passed" : "your checks are wrong");
    for (int i = 0; i < 3; i++) {
        printf("bug %d: %s\n", i + 1, run_tests(bugs[i]) > 0 ? "caught" : "NOT caught");
    }
    return 0;
}
