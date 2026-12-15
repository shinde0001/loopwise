#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

int main(void) {
    struct customer nora = {"Nora", 240};
    struct customer *p = &nora;

    *p.balance = 200;
    printf("%d\n", nora.balance);
    return 0;
}
