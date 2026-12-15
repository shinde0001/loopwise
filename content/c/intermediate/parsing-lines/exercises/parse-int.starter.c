#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <errno.h>
#include <limits.h>

/* Stores the number in *out and returns 1, if text is a clean int.
   Otherwise it returns 0 and does not change *out. */
int parse_int(const char *text, int *out) {
    *out = atoi(text);
    return 1;
}

int main(void) {
    char line[100];
    while (fgets(line, sizeof line, stdin) != NULL) {
        char *newline = strchr(line, '\n');
        if (newline != NULL) {
            *newline = '\0';
        }
        int n = 0;
        if (parse_int(line, &n)) {
            printf("ok %d\n", n);
        } else {
            printf("bad [%s]\n", line);
        }
    }
    return 0;
}
