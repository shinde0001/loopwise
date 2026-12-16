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

typedef struct {
    const char *name;
    int amount;
    int expected;
} FeeCase;

int main(void) {
    const FeeCase cases[] = {
        {"negative amount", -5, -1},
        {"zero amount", 0, -1},
        {"smallest valid amount", 1, 2},
        {"last cheap amount", 100, 2},
        {"first dear amount", 101, 5},
        {"typical dear amount", 400, 20},
        {"limit just reached", 1020, 50},
        {"far above the limit", 9000, 50},
    };
    int n = sizeof cases / sizeof cases[0];
    for (int i = 0; i < n; i++) {
        check_case(cases[i].name, cases[i].expected, fee_for(cases[i].amount));
    }
    printf("%d cases, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
