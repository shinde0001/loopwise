#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    FILE *out = fopen("customers.txt", "w");
    if (out == NULL) {
        return 1;
    }
    fputs("Nora 240\nBen 75\nAda 1200\n", out);
    fclose(out);

    struct customer c = {"", 0};
    int total = 0;
    FILE *in = fopen("customers.txt", "r");
    if (in == NULL) {
        return 1;
    }
    while (fscanf(in, "%19s %d", c.name, &c.balance) == 2) {
        total = total + c.balance;
    }
    fclose(in);
    printf("Total: %d cents\n", total);
    return 0;
}
