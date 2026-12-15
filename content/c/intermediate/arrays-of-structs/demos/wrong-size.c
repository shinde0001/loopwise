#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

int by_name(const void *a, const void *b) {
    const struct customer *x = a;
    const struct customer *y = b;
    return strcmp(x->name, y->name);
}

int main(void) {
    struct customer list[] = {{"Nora", 240}, {"Ben", 900}, {"Ada", 75}};

    qsort(list, 3, sizeof(struct customer *), by_name);
    for (int i = 0; i < 3; i++) {
        printf("%s %d\n", list[i].name, list[i].balance);
    }
    return 0;
}
