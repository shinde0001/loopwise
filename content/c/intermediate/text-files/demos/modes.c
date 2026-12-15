#include <stdio.h>

void add_line(const char *mode, const char *text) {
    FILE *out = fopen("log.txt", mode);
    if (out == NULL) {
        printf("Cannot open log.txt\n");
        return;
    }
    fputs(text, out);
    fclose(out);
}

int main(void) {
    add_line("w", "Nora took 50\n");
    add_line("a", "Ben took 20\n");
    add_line("a", "Ada took 100\n");

    char line[80];
    FILE *in = fopen("log.txt", "r");
    if (in == NULL) {
        printf("Cannot open log.txt\n");
        return 1;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        printf("%s", line);
    }
    fclose(in);
    return 0;
}
