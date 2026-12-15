#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

void show(const struct customer *c) {
    printf("%s: %d\n", c->name, c->balance);
    c->balance = 0;
}

int main(void) {
    struct customer nora = {"Nora", 240, 4711};

    show(&nora);
    return 0;
}
