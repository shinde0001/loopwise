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

/* Notes of 50. An amount must be above 0 and a multiple of 50. Gives 1 if it paid. */
int withdraw(int amount, void (*dispense)(int notes)) {
    if (amount <= 0 || amount % 50 != 0) {
        return 0;
    }
    dispense(amount / 50);
    return 1;
}

static int calls = 0;
static int notes_given = 0;

static void spy_dispense(int notes) {
    calls++;
    notes_given += notes;
}

int main(void) {
    calls = 0;
    notes_given = 0;
    check_case("paid", 1, withdraw(200, spy_dispense));
    check_case("notes", 4, notes_given);
    calls = 0;
    notes_given = 0;
    check_case("refused", 0, withdraw(120, spy_dispense));
    check_case("nothing dispensed", 0, calls);
    printf("%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
