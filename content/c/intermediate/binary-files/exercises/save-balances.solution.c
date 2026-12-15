#include <stdio.h>

/* Writes the n values as raw bytes, with one call of fwrite.
   Returns 1 only if all n values were written and the file was closed. */
int save_all(const int *values, int n, const char *path) {
    FILE *out = fopen(path, "wb");
    if (out == NULL) {
        return 0;
    }
    size_t written = fwrite(values, sizeof values[0], (size_t)n, out);
    if (fclose(out) == EOF) {
        return 0;
    }
    return written == (size_t)n;
}

int main(void) {
    int values[20];
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &values[i]) != 1) {
            return 1;
        }
    }
    if (!save_all(values, n, "balances.dat")) {
        printf("Not saved\n");
        return 1;
    }

    int loaded[20];
    FILE *in = fopen("balances.dat", "rb");
    if (in == NULL) {
        return 1;
    }
    size_t got = fread(loaded, sizeof loaded[0], 20, in);
    long size = ftell(in);
    fclose(in);
    printf("%ld bytes:", size);
    for (size_t i = 0; i < got; i++) {
        printf(" %d", loaded[i]);
    }
    printf("\n");
    return 0;
}
