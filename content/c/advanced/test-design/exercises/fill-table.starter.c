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

/* The rule: a withdrawal is allowed when the amount is above 0, and what the customer took today plus this amount is at most 500. */
int limit_ok(int taken, int amount) {
    return amount > 0 && taken + amount <= 500;
}

typedef struct {
    const char *name;
    int taken;
    int amount;
    int expected;
} LimitCase;

int main(void) {
    /* The last number of each row is the expected result: 1 for allowed, 0 for refused. They are all 0 now. */
    const LimitCase cases[] = {
        {"first of the day", 0, 100, 0},
        {"exactly the limit", 400, 100, 0},
        {"one over the limit", 400, 101, 0},
        {"whole limit at once", 0, 500, 0},
        {"one over at once", 0, 501, 0},
        {"zero amount", 0, 0, 0},
        {"negative amount", 0, -10, 0},
    };
    int n = sizeof cases / sizeof cases[0];
    for (int i = 0; i < n; i++) {
        check_case(cases[i].name, cases[i].expected, limit_ok(cases[i].taken, cases[i].amount));
    }
    printf("%d cases, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
