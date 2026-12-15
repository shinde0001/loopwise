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
    fwrite(list, sizeof list[0], 3, out);
    fclose(out);

    struct customer c = {"", 0};
    long where = 0;
    FILE *f = fopen("customers.dat", "r+b");
    if (f == NULL) {
        return 1;
    }
    fseek(f, 1 * (long)sizeof c, SEEK_SET);
    fread(&c, sizeof c, 1, f);
    where = ftell(f);
    c.balance = c.balance + 1000;
    fseek(f, -(long)sizeof c, SEEK_CUR);
    where = ftell(f);
    fwrite(&c, sizeof c, 1, f);
    where = ftell(f);

    rewind(f);
    while (fread(&c, sizeof c, 1, f) == 1) {
        printf("%s: %d\n", c.name, c.balance);
    }
    fclose(f);
    printf("Last position: %ld\n", where);
    return 0;
}
