#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

int by_balance(const void *a, const void *b) {
    const struct customer *x = a;
    const struct customer *y = b;

    if (x->balance != y->balance) {
        return (x->balance < y->balance) - (x->balance > y->balance);
    }
    return strcmp(x->name, y->name);
}

int main(void) {
    struct customer list[] = {{"Nora", 240}, {"Tomas", 75}, {"Ben", 900}, {"Ada", 75}};
    int n = sizeof list / sizeof list[0];

    qsort(list, n, sizeof list[0], by_balance);
    for (int i = 0; i < n; i++) {
        printf("%-6s %4d\n", list[i].name, list[i].balance);
    }
    return 0;
}
