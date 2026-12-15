#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer nora = {"Nora", 4711};

    printf("Balance %d, PIN %d\n", nora.balance, nora.pin);
    return 0;
}
