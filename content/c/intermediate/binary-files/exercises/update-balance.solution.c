#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

/* Writes the customers that the test types into customers.dat. Do not change it. */
int make_file(void) {
    struct customer list[10] = {0};
    int n = 0;
    if (scanf("%d", &n) != 1 || n < 0 || n > 10) {
        return 0;
    }
    for (int i = 0; i < n; i++) {
        if (scanf("%19s %d", list[i].name, &list[i].balance) != 2) {
            return 0;
        }
    }
    FILE *out = fopen("customers.dat", "wb");
    if (out == NULL) {
        return 0;
    }
    fwrite(list, sizeof list[0], (size_t)n, out);
    return fclose(out) == 0;
}

/* Adds amount to the balance of record k, in the file itself.
   Returns 1 if the record exists and was written back. */
int add_to_balance(const char *path, int k, int amount) {
    struct customer c;
    long where = (long)k * (long)sizeof c;
    FILE *f = fopen(path, "r+b");
    if (f == NULL) {
        return 0;
    }
    if (fseek(f, where, SEEK_SET) != 0 || fread(&c, sizeof c, 1, f) != 1) {
        fclose(f);
        return 0;
    }
    c.balance = c.balance + amount;
    int ok = fseek(f, where, SEEK_SET) == 0 && fwrite(&c, sizeof c, 1, f) == 1;
    if (fclose(f) == EOF) {
        ok = 0;
    }
    return ok;
}

int main(void) {
    int k = 0;
    int amount = 0;
    if (!make_file() || scanf("%d %d", &k, &amount) != 2) {
        return 1;
    }
    if (!add_to_balance("customers.dat", k, amount)) {
        printf("Record %d not changed\n", k);
    }
    struct customer c;
    FILE *in = fopen("customers.dat", "rb");
    if (in == NULL) {
        return 1;
    }
    while (fread(&c, sizeof c, 1, in) == 1) {
        printf("%s: %d\n", c.name, c.balance);
    }
    fclose(in);
    return 0;
}
