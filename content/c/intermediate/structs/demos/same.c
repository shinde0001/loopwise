#include <stdio.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer a = {"Nora", 240, 4711};
    struct customer b = a;

    if (strcmp(a.name, b.name) == 0 && a.balance == b.balance && a.pin == b.pin) {
        printf("The same customer\n");
    }
    return 0;
}
