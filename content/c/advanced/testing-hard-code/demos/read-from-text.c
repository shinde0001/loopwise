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

/* Reads one line. Gives 1 and stores the amount for a whole number above 0, 0 for any other line, and -1 at the end of the input. */
int read_amount(FILE *in, int *out) {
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

int main(void) {
    int amount = 0;
    FILE *in = file_with("50\nabc\n-5\n120");
    check_case("a good line", 1, read_amount(in, &amount));
    check_case("the amount of it", 50, amount);
    check_case("not a number", 0, read_amount(in, &amount));
    check_case("negative", 0, read_amount(in, &amount));
    check_case("last line without a newline", 1, read_amount(in, &amount));
    check_case("end of the input", -1, read_amount(in, &amount));
    fclose(in);
    printf("%d checks, %d failed\n", checks, failures);
    return failures == 0 ? 0 : 1;
}
