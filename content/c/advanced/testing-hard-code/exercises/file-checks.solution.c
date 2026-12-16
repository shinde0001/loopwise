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

/* The rule: reads one line. Gives 1 and stores the amount for a whole number above 0, gives 0 for any other line, and gives -1 at the end of the input. */
int read_good(FILE *in, int *out) {
    char line[40];
    if (fgets(line, sizeof line, in) == NULL) {
        return -1;
    }
    int value;
    if (sscanf(line, "%d", &value) != 1 || value <= 0) {
        return 0;
    }
    *out = value;
    return 1;
}

/* Two copies, each with one mistake. */
int read_bug1(FILE *in, int *out) {
    char line[40];
    if (fgets(line, sizeof line, in) == NULL) {
        return -1;
    }
    int value;
    if (sscanf(line, "%d", &value) != 1) {
        return 0;
    }
    *out = value;
    return 1;
}

int read_bug2(FILE *in, int *out) {
    char line[40];
    if (fgets(line, sizeof line, in) == NULL) {
        return 0;
    }
    int value;
    if (sscanf(line, "%d", &value) != 1 || value <= 0) {
        return 0;
    }
    *out = value;
    return 1;
}

/* A file that holds exactly this text, ready to be read from the start. */
static FILE *file_with(const char *text) {
    FILE *f = tmpfile();
    if (f == NULL) {
        return NULL;
    }
    fputs(text, f);
    rewind(f);
    return f;
}

/* Runs your checks on one version, and gives back how many failed. */
static int run_tests(int (*read_amount)(FILE *, int *)) {
    checks = 0;
    failures = 0;
    int amount = 0;
    FILE *good = file_with("50\n");
    check_case("a good line", 1, read_amount(good, &amount));
    check_case("the amount", 50, amount);
    fclose(good);
    FILE *negative = file_with("-5\n");
    check_case("a negative amount", 0, read_amount(negative, &amount));
    fclose(negative);
    FILE *empty = file_with("");
    check_case("nothing to read", -1, read_amount(empty, &amount));
    fclose(empty);
    return failures;
}

int main(void) {
    int (*bugs[])(FILE *, int *) = {read_bug1, read_bug2};
    printf("good version: %s\n", run_tests(read_good) == 0 ? "all checks passed" : "your checks are wrong");
    for (int i = 0; i < 2; i++) {
        printf("bug %d: %s\n", i + 1, run_tests(bugs[i]) > 0 ? "caught" : "NOT caught");
    }
    return 0;
}
