#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer list[3] = {{"Nora", 240}, {"Ben", 75}, {"Ada", 1200}};
    FILE *f = fopen("customers.dat", "w+b");
    if (f == NULL) {
        return 1;
    }
    fwrite(list, sizeof list[0], 3, f);

    if (fseek(f, 0, SEEK_END) != 0) {
        perror("fseek");
        return 1;
    }
    long size = ftell(f);
    printf("%ld bytes, so %ld records\n", size, size / (long)sizeof list[0]);
    fclose(f);
    return 0;
}
