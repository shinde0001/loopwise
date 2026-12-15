#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

struct customer *open_account(int balance) {
    struct customer c = {"New", balance};
    return &c;
}

int main(void) {
    struct customer *p = open_account(100);

    printf("%d\n", p->balance);
    return 0;
}
