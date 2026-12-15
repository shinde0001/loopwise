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

/* Reads record number k (counted from 0) into *c. Returns 1 if it worked. */
int read_record(const char *path, int k, struct customer *c) {
    FILE *in = fopen(path, "rb");
    if (in == NULL) {
        return 0;
    }
    int ok = fseek(in, (long)k * (long)sizeof *c, SEEK_SET) == 0
          && fread(c, sizeof *c, 1, in) == 1;
    fclose(in);
    return ok;
}

int main(void) {
    int k = 0;
    if (!make_file() || scanf("%d", &k) != 1) {
        return 1;
    }
    struct customer c;
    if (read_record("customers.dat", k, &c)) {
        printf("Record %d: %s, %d cents\n", k, c.name, c.balance);
    } else {
        printf("No record %d\n", k);
    }
    return 0;
}
