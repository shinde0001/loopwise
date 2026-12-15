#include <stdio.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer nora;

    strcpy(nora.name, "Nora");
    nora.balance = 240;
    nora.pin = 4711;
    printf("%s has %d cents.\n", nora.name, nora.balance);
    return 0;
}
