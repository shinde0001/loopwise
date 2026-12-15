#include <stdio.h>
#include <errno.h>
#include <string.h>

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        perror("customers.txt");
        return 1;
    }
    fputs("Nora 240\nBen 75\n", out);
    fclose(out);

    char line[80];
    int count = 0;
    const char *path = ".";
    FILE *in = fopen(path, "r");
    if (in == NULL) {
        perror(path);
        return 1;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        count++;
    }
    int code = errno;
    if (ferror(in)) {
        printf("Error after %d lines: %s\n", count, strerror(code));
    } else {
        printf("%d lines, then the end of the file\n", count);
    }
    fclose(in);
    return 0;
}
