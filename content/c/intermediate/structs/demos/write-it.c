#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer nora = {"Nora", 240, 4711};

    nora.balance = nora.balance - 50;
    printf("%s: %d cents\n", nora.name, nora.balance);
    return 0;
}
