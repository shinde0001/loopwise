#include <stdio.h>

/* Copies what the test types into a file. Do not change it. */
void make_file(const char *path) {
    char line[100];
    FILE *out = fopen(path, "w");
    if (out == NULL) {
        return;
    }
    while (fgets(line, sizeof line, stdin) != NULL) {
        fputs(line, out);
    }
    fclose(out);
}

/* Returns the number of lines in the file, or -1 if it cannot be opened. */
int count_lines(const char *path) {
    char line[100];
    int count = 0;
    FILE *in = fopen(path, "r");
    if (in == NULL) {
        return -1;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        count++;
    }
    fclose(in);
    return count;
}

int main(void) {
    make_file("customers.txt");
    printf("Lines: %d\n", count_lines("customers.txt"));
    printf("Missing file: %d\n", count_lines("nothing.txt"));
    return 0;
}
