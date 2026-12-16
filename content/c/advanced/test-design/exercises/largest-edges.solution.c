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

/* The rule: largest(a, n) gives the largest of the first n values. For n of 0 or less, it gives 0. */
int largest_good(const int *a, int n) {
    if (n <= 0) {
        return 0;
    }
    int max = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > max) {
            max = a[i];
        }
    }
    return max;
}

/* Three copies, each with one mistake. */
int largest_bug1(const int *a, int n) {
    if (n <= 0) {
        return 0;
    }
    int max = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > max) {
            max = a[i];
        }
    }
    return max;
}

int largest_bug2(const int *a, int n) {
    if (n <= 0) {
        return 0;
    }
    int max = a[0];
    for (int i = 1; i < n - 1; i++) {
        if (a[i] > max) {
            max = a[i];
        }
    }
    return max;
}

int largest_bug3(const int *a, int n) {
    int max = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > max) {
            max = a[i];
        }
    }
    return max;
}

typedef struct {
    const char *name;
    int values[5];
    int n;
    int expected;
} LargestCase;

static int run_tests(int (*largest)(const int *, int)) {
    checks = 0;
    failures = 0;
    const LargestCase cases[] = {
        {"typical", {3, 9, 4}, 3, 9},
        {"all negative", {-5, -2, -9}, 3, -2},
        {"largest is last", {1, 2, 8}, 3, 8},
        {"one value", {4}, 1, 4},
        {"empty", {7}, 0, 0},
    };
    int count = sizeof cases / sizeof cases[0];
    for (int i = 0; i < count; i++) {
        check_case(cases[i].name, cases[i].expected, largest(cases[i].values, cases[i].n));
    }
    return failures;
}

int main(void) {
    int (*bugs[])(const int *, int) = {largest_bug1, largest_bug2, largest_bug3};
    printf("good version: %s\n", run_tests(largest_good) == 0 ? "all checks passed" : "your checks are wrong");
    for (int i = 0; i < 3; i++) {
        printf("bug %d: %s\n", i + 1, run_tests(bugs[i]) > 0 ? "caught" : "NOT caught");
    }
    return 0;
}
