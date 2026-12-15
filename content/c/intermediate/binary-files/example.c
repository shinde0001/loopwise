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
    if (fclose(out) == EOF || written != 3) {
        return 1;
    }

    struct customer c;
    FILE *in = fopen("customers.dat", "rb");
    if (in == NULL) {
        return 1;
    }
    if (fseek(in, 2 * (long)sizeof c, SEEK_SET) == 0 && fread(&c, sizeof c, 1, in) == 1) {
        printf("Record 2: %s, %d cents\n", c.name, c.balance);
    }
    printf("Now at byte %ld\n", ftell(in));
    fclose(in);
    return 0;
}
