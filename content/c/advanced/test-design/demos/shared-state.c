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

/* Gives every receipt a number. The counter lives as long as the program. */
int next_receipt(void) {
    static int last = 0;
    last++;
    return last;
}

static void test_first_receipt(void) {
    check_case("first receipt is 1", 1, next_receipt());
}

static void test_second_receipt(void) {
    next_receipt();
    check_case("receipt after one more is 2", 2, next_receipt());
}

int main(void) {
    test_second_receipt();
    test_first_receipt();
    printf("%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
