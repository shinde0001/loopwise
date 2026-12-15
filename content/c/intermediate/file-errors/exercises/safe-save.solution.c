#include <stdio.h>
#include <errno.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

/* Writes the customers, one per line. Returns 1 only if everything is safely
   in the file. Otherwise it prints one line with the reason and returns 0. */
int save(const struct customer *list, int n, const char *path) {
    FILE *out = fopen(path, "w");
    if (out == NULL) {
        printf("Cannot open %s: %s\n", path, strerror(errno));
        return 0;
    }
    for (int i = 0; i < n; i++) {
        if (fprintf(out, "%s %d\n", list[i].name, list[i].balance) < 0) {
            printf("Cannot write %s: %s\n", path, strerror(errno));
            fclose(out);
            return 0;
        }
    }
    if (fclose(out) == EOF) {
        printf("Cannot close %s: %s\n", path, strerror(errno));
        return 0;
    }
    return 1;
}

int main(void) {
    struct customer list[3] = {{"Nora", 240}, {"Ben", 75}, {"Ada", 1200}};
    char path[60];
    if (scanf("%59s", path) != 1) {
        return 1;
    }
    if (save(list, 3, path)) {
        printf("Saved\n");
    }
    return 0;
}
