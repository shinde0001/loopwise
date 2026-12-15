#include <stdio.h>
#include <errno.h>
#include <string.h>

/* Copies the file from into the file to, line by line.
   Returns the number of lines, or -1 after printing the reason. */
int copy_file(const char *from, const char *to) {
    return -1;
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
