#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[3] = {{"Nora", 240}, {"Ben", 75}, {"Ada", 1200}};
    FILE *out = fopen("customers.dat", "wb");
    if (out == NULL) {
        return 1;
    }
    size_t written = fwrite(list, sizeof list[0], 3, out);
    fclose(out);
    printf("%zu records of %zu bytes written\n", written, sizeof list[0]);

    struct customer loaded[10];
    FILE *in = fopen("customers.dat", "rb");
    if (in == NULL) {
        return 1;
    }
    size_t n = fread(loaded, sizeof loaded[0], 10, in);
    fclose(in);
    printf("%zu records read\n", n);
    for (size_t i = 0; i < n; i++) {
        printf("%s: %d\n", loaded[i].name, loaded[i].balance);
    }
    return 0;
}
