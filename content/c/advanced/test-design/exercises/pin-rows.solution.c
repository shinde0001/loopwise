#include <stdio.h>
#include <string.h>

static int checks = 0;
static int failures = 0;

static void check_case(const char *name, int expected, int actual) {
    checks++;
    if (expected != actual) {
        failures++;
        fprintf(stderr, "FAIL %s: expected %d, got %d\n", name, expected, actual);
    }
}

/* The rule: a PIN has exactly four characters, and each of them is a digit from 0 to 9. */
static int is_digit(char c) {
    return c >= '0' && c <= '9';
}

int pin_good(const char *s) {
    if (strlen(s) != 4) {
        return 0;
    }
    for (int i = 0; i < 4; i++) {
        if (!is_digit(s[i])) {
            return 0;
        }
    }
    return 1;
}

/* Three copies, each with one mistake. */
int pin_bug1(const char *s) {
    if (strlen(s) > 4) {
        return 0;
    }
    for (int i = 0; s[i] != '\0'; i++) {
        if (!is_digit(s[i])) {
            return 0;
        }
    }
    return 1;
}

int pin_bug2(const char *s) {
    if (strlen(s) < 4) {
        return 0;
    }
    for (int i = 0; i < 4; i++) {
        if (!is_digit(s[i])) {
            return 0;
        }
    }
    return 1;
}

int pin_bug3(const char *s) {
    if (strlen(s) != 4) {
        return 0;
    }
    for (int i = 0; i < 3; i++) {
        if (!is_digit(s[i])) {
            return 0;
        }
    }
    return 1;
}

typedef struct {
    const char *text;
    int expected;
} PinCase;

static int run_tests(int (*valid)(const char *)) {
    checks = 0;
    failures = 0;
    const PinCase cases[] = {
        {"4711", 1},
        {"0000", 1},
        {"123", 0},
        {"12345", 0},
        {"123a", 0},
        {"", 0},
    };
    int n = sizeof cases / sizeof cases[0];
    for (int i = 0; i < n; i++) {
        check_case(cases[i].text, cases[i].expected, valid(cases[i].text));
    }
    return failures;
}

int main(void) {
    int (*bugs[])(const char *) = {pin_bug1, pin_bug2, pin_bug3};
    printf("good version: %s\n", run_tests(pin_good) == 0 ? "all checks passed" : "your checks are wrong");
    for (int i = 0; i < 3; i++) {
        printf("bug %d: %s\n", i + 1, run_tests(bugs[i]) > 0 ? "caught" : "NOT caught");
    }
    return 0;
}
