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
    struct customer list[] = {{"Nora", 240}, {"Ben", 900}, {"Ada", 75}};
    struct customer *view[3] = {&list[0], &list[1], &list[2]};

    qsort(view, 3, sizeof view[0], by_name);
    view[0]->balance = 80;
    for (int i = 0; i < 3; i++) {
        printf("view: %-5s %3d   list: %-5s %3d\n", view[i]->name, view[i]->balance, list[i].name, list[i].balance);
    }
    return 0;
}
