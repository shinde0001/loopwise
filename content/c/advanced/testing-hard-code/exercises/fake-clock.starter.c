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

typedef int (*ClockFn)(void);

/* The rule: a card is valid until the end of its last month. Months are counted from 0. */
int card_good(int last_month, ClockFn now) {
    return now() <= last_month;
}

/* A copy with one mistake. */
int card_bug(int last_month, ClockFn now) {
    return now() < last_month;
}

static int pretend = 0;

static int fake_now(void) {
    return pretend;
}

/* Runs your checks on one version, and gives back how many failed. */
static int run_tests(int (*valid)(int, ClockFn)) {
    checks = 0;
    failures = 0;
    int last = 11;
    pretend = 5;
    check_case("long before the end", 1, valid(last, fake_now));
    /* Add more checks here. Set pretend first, to the month that the clock should say. */
    return failures;
}

int main(void) {
    printf("good version: %s\n", run_tests(card_good) == 0 ? "all checks passed" : "your checks are wrong");
    printf("buggy version: %s\n", run_tests(card_bug) > 0 ? "bug caught" : "bug NOT caught");
    return 0;
}
