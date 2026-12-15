#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer nora = {"Nora", 240, 4711};
    struct customer *p = &nora;

    (*p).balance = 200;
    printf("%d\n", nora.balance);
    p->balance = p->balance - 10;
    printf("%d\n", nora.balance);
    return 0;
}
