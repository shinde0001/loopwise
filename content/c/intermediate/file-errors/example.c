#include <stdio.h>

int save(const char *path, const char *name, int balance) {
    FILE *out = fopen(path, "w");
    if (out == NULL) {
        perror(path);
        return 0;
    }
    int ok = 1;
    if (fprintf(out, "%s %d\n", name, balance) < 0) {
        perror(path);
        ok = 0;
    }
    if (fclose(out) == EOF) {
        perror(path);
        ok = 0;
    }
    return ok;
}

int main(void) {
    printf("%d\n", save("customers.txt", "Nora", 240));
    printf("%d\n", save("old/customers.txt", "Ben", 75));
    printf("%d\n", save("/dev/full", "Ada", 1200));
    return 0;
}
