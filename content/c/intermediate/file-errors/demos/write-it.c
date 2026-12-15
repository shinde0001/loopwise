#include <stdio.h>
#include <errno.h>
#include <string.h>

/* Adds one line to the log. Returns 1 if it is safely written, 0 if not. */
int log_line(const char *path, const char *text) {
    FILE *out = fopen(path, "a");
    if (out == NULL) {
        printf("Cannot open %s: %s\n", path, strerror(errno));
        return 0;
    }
    int ok = 1;
    if (fputs(text, out) == EOF) {
        printf("Cannot write %s: %s\n", path, strerror(errno));
        ok = 0;
    }
    if (fclose(out) == EOF) {
        printf("Cannot close %s: %s\n", path, strerror(errno));
        ok = 0;
    }
    return ok;
}

int main(void) {
    if (log_line("log.txt", "Nora took 50\n")) {
        printf("Logged\n");
    }
    return 0;
}
