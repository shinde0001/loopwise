#include <stdio.h>
#include <errno.h>
#include <string.h>

/* Copies the file from into the file to, line by line.
   Returns the number of lines, or -1 after printing the reason. */
int copy_file(const char *from, const char *to) {
    char line[100];
    int count = 0;
    FILE *in = fopen(from, "r");
    if (in == NULL) {
        printf("Cannot open %s: %s\n", from, strerror(errno));
        return -1;
    }
    FILE *out = fopen(to, "w");
    if (out == NULL) {
        printf("Cannot open %s: %s\n", to, strerror(errno));
        fclose(in);
        return -1;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        if (fputs(line, out) == EOF) {
            printf("Cannot write %s: %s\n", to, strerror(errno));
            fclose(in);
            fclose(out);
            return -1;
        }
        count++;
    }
    int code = errno;
    if (ferror(in)) {
        printf("Cannot read %s: %s\n", from, strerror(code));
        count = -1;
    }
    fclose(in);
    if (fclose(out) == EOF) {
        if (count >= 0) {
            printf("Cannot write %s: %s\n", to, strerror(errno));
        }
        count = -1;
    }
    return count;
}

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fputs("Nora 240\nBen 75\nAda 1200\n", out);
    fclose(out);

    char from[60];
    char to[60];
    if (scanf("%59s %59s", from, to) != 2) {
        return 1;
    }
    int lines = copy_file(from, to);
    if (lines >= 0) {
        printf("Copied %d lines\n", lines);
    }
    return 0;
}
