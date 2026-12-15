#include <stdio.h>

void log_withdrawal(const char *name, int amount) {
    FILE *out = fopen("log.txt", "a");
    if (out == NULL) {
        printf("Cannot open log.txt\n");
        return;
    }
    fprintf(out, "%s took %d\n", name, amount);
    fclose(out);
}

void show(const char *path) {
    char line[80];
    FILE *in = fopen(path, "r");
    if (in == NULL) {
        printf("Cannot open %s\n", path);
        return;
    }
    while (fgets(line, sizeof line, in) != NULL) {
        printf("%s", line);
    }
    fclose(in);
}

int main(void) {
    log_withdrawal("Nora", 50);
    log_withdrawal("Ben", 20);
    show("log.txt");
    return 0;
}
