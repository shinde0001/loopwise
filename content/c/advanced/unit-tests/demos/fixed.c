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

int fee_for(int amount) {
    if (amount <= 100) {
        return 2;
    }
    return amount / 20;
}

int main(void) {
    CHECK_INT(2, fee_for(50));
    CHECK_INT(2, fee_for(100));
    CHECK_INT(5, fee_for(101));
    CHECK_INT(10, fee_for(200));
    printf("%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
