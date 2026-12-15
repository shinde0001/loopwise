#include <stdio.h>
#include <stdlib.h>
#include <errno.h>
#include <limits.h>

/* Stores the number in *out and returns 1, or returns 0 if text is not a clean int. */
int parse_int(const char *text, int *out) {
    char *end;
    errno = 0;
    long value = strtol(text, &end, 10);
    if (end == text) {
        return 0;
    }
    if (*end != '\0') {
        return 0;
    }
    if (errno == ERANGE || value < INT_MIN || value > INT_MAX) {
        return 0;
    }
    *out = (int)value;
    return 1;
}

int main(void) {
    const char *texts[] = {"240", "-5", "  7", "12OO", "", "abc", "99999999999999999999"};
    for (int i = 0; i < 7; i++) {
        int n = 0;
        if (parse_int(texts[i], &n)) {
            printf("[%s] -> %d\n", texts[i], n);
        } else {
            printf("[%s] -> not a clean int\n", texts[i]);
        }
    }
    return 0;
}
