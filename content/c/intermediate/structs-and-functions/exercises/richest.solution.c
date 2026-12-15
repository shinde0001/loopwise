#include <stdio.h>

typedef struct customer {
    char name[20];
    int balance;
} Customer;

const Customer *richer(const Customer *a, const Customer *b) {
    if (b->balance > a->balance) {
        return b;
    }
    return a;
}

int main(void) {
    Customer list[3] = {0};

    for (int i = 0; i < 3; i++) {
        scanf("%19s %d", list[i].name, &list[i].balance);
    }
    const Customer *best = richer(richer(&list[0], &list[1]), &list[2]);
    printf("%s\n", best->name);
    return 0;
}
