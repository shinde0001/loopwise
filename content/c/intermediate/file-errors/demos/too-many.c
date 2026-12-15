#include <stdio.h>
#include <errno.h>
#include <string.h>

/* Returns 1 if the file has at least one line, 0 if not, -1 if it cannot be opened. */
int has_customers(const char *path) {
    char line[50];
    FILE *in = fopen(path, "r");
    if (in == NULL) {
        return -1;
    }
    if (fgets(line, sizeof line, in) != NULL) {
        return 1;
    }
    fclose(in);
    return 0;
}

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fputs("Nora 240\n", out);
    fclose(out);

    for (int i = 1; i <= 100; i++) {
        if (has_customers("customers.txt") != 1) {
            int code = errno;
            printf("Call %d failed: %s\n", i, strerror(code));
            return 1;
        }
    }
    printf("100 calls worked\n");
    return 0;
}
