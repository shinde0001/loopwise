#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

/* Adds amount to customer k, in the file itself. Returns 1 if it worked. */
int add_bonus(FILE *f, int k, int amount) {
    struct customer c;
    long where = (long)k * (long)sizeof c;
    if (fseek(f, where, SEEK_SET) != 0 || fread(&c, sizeof c, 1, f) != 1) {
        return 0;
    }
    c.balance = c.balance + amount;
    if (fseek(f, where, SEEK_SET) != 0 || fwrite(&c, sizeof c, 1, f) != 1) {
        return 0;
    }
    return 1;
}

int main(void) {
    struct customer list[10] = {
        {"Nora", 240}, {"Ben", 75}, {"Ada", 1200}, {"Tom", -5}, {"Bo", 0},
        {"Lea", 310}, {"Sam", 42}, {"Ida", 990}, {"Max", 15}, {"Zoe", 600},
    };
    FILE *f = fopen("customers.dat", "w+b");
    if (f == NULL) {
        perror("customers.dat");
        return 1;
    }
    if (fwrite(list, sizeof list[0], 10, f) != 10) {
        perror("customers.dat");
        fclose(f);
        return 1;
    }

    if (!add_bonus(f, 3, 100)) {
        printf("No bonus for customer 3\n");
    }

    struct customer c;
    rewind(f);
    while (fread(&c, sizeof c, 1, f) == 1) {
        printf("%s: %d\n", c.name, c.balance);
    }
    if (fclose(f) == EOF) {
        perror("customers.dat");
        return 1;
    }
    return 0;
}
