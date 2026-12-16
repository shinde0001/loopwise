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

int fee_for(int amount) {
    if (amount <= 0) {
        return -1;
    }
    if (amount <= 100) {
        return 2;
    }
    int fee = amount / 20;
    return fee > 50 ? 50 : fee;
}

typedef struct {
    const char *name;
    int amount;
    int expected;
} FeeCase;

int main(void) {
    const FeeCase cases[] = {
        {"invalid", 0, -1},
        {"smallest valid", 1, 2},
        {"last cheap", 100, 2},
        {"first dear", 101, 5},
        {"large", 400, 20},
    };
    int n = sizeof cases / sizeof cases[0];
    for (int i = 0; i < n; i++) {
        check_case(cases[i].name, cases[i].expected, fee_for(cases[i].amount));
    }
    printf("%d cases, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
