#include <stdio.h>
#include <string.h>

struct customer {
    char name[8];
    int balance;
};

struct customer *find(struct customer *list, int n, const char *name) {
    for (int i = 0; i < n; i++) {
        if (strcmp(list[i].name, name) == 0) {
            return &list[i];
        }
    }
    return NULL;
}

int main(void) {
    struct customer list[3] = {{"Nora", 240}, {"Ben", 900}, {"Ada", 75}};
    struct customer *ben = find(list, 3, "Ben");

    if (ben != NULL) {
        ben->balance = ben->balance - 100;
    }
    printf("%s %d\n", list[1].name, list[1].balance);
    return 0;
}
