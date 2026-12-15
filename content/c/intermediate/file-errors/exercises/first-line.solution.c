#include <stdio.h>
#include <errno.h>
#include <string.h>

/* Shows the first line of the file, or says why it cannot. */
void first_line(const char *path) {
    char line[100];
    FILE *in = fopen(path, "r");
    if (in == NULL) {
        printf("Cannot open %s: %s\n", path, strerror(errno));
        return;
    }
    if (fgets(line, sizeof line, in) != NULL) {
        printf("%s", line);
    } else {
        int code = errno;
        if (ferror(in)) {
            printf("Cannot read %s: %s\n", path, strerror(code));
        } else {
            printf("%s is empty\n", path);
        }
    }
    fclose(in);
}

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fputs("Nora 240\nBen 75\n", out);
    fclose(out);
    out = fopen("empty.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fclose(out);

    char path[60];
    if (scanf("%59s", path) != 1) {
        return 1;
    }
    first_line(path);
    return 0;
}
