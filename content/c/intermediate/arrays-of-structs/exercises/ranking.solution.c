#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

int richest_first(const void *a, const void *b) {
    const struct customer *x = a;
    const struct customer *y = b;

    if (x->balance > y->balance) {
        return -1;
    }
    if (x->balance < y->balance) {
        return 1;
    }
    return strcmp(x->name, y->name);
}

int main(void) {
    int n = 0;

    scanf("%d", &n);
    struct customer *list = malloc(n * sizeof *list);
    if (list == NULL) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        scanf("%19s %d", list[i].name, &list[i].balance);
    }
    qsort(list, n, sizeof *list, richest_first);
    for (int i = 0; i < n; i++) {
        printf("%s %d\n", list[i].name, list[i].balance);
    }
    free(list);
    return 0;
}
