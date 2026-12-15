#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
};

int by_name(const void *a, const void *b) {
    const struct customer *const *x = a;
    const struct customer *const *y = b;
    return strcmp((*x)->name, (*y)->name);
}

int main(void) {
    struct customer list[20];
    struct customer *view[20];
    int n = 0;

    scanf("%d", &n);
    if (n > 20) {
        n = 20;
    }
    for (int i = 0; i < n; i++) {
        scanf("%19s %d", list[i].name, &list[i].balance);
        view[i] = &list[i];
    }
    qsort(view, n, sizeof view[0], by_name);
    for (int i = 0; i < n; i++) {
        printf("%s %d\n", view[i]->name, view[i]->balance);
    }
    printf("---\n");
    for (int i = 0; i < n; i++) {
        printf("%s %d\n", list[i].name, list[i].balance);
    }
    return 0;
}
