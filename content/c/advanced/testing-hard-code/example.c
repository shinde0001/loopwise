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

/* A card is valid until the end of its last month. Months are counted from 0: month 0 is January 2026. */
int card_valid(int last_month, int (*now)(void)) {
    return now() <= last_month;
}

static int pretend = 0;

static int fake_now(void) {
    return pretend;
}

int main(void) {
    int last = 11;
    pretend = 5;
    check_case("long before the end", 1, card_valid(last, fake_now));
    pretend = 11;
    check_case("in the last month", 1, card_valid(last, fake_now));
    pretend = 12;
    check_case("one month after the end", 0, card_valid(last, fake_now));
    printf("%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
