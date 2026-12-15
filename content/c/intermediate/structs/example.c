#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer first = {"Nora", 240, 4711};
    struct customer second = {.name = "Ben", .balance = 900, .pin = 1234};

    if (second.balance > first.balance) {
        struct customer spare = first;
        first = second;
        second = spare;
    }
    printf("%s %d %d\n", first.name, first.balance, first.pin);
    printf("%s %d %d\n", second.name, second.balance, second.pin);
    return 0;
}
