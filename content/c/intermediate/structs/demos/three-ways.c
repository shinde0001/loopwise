#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer a = {"Nora", 240, 4711};
    struct customer b = {.name = "Ben", .pin = 1234};
    struct customer c = {0};

    printf("a: %s %d %d\n", a.name, a.balance, a.pin);
    printf("b: %s %d %d\n", b.name, b.balance, b.pin);
    printf("c: \"%s\" %d %d\n", c.name, c.balance, c.pin);
    return 0;
}
