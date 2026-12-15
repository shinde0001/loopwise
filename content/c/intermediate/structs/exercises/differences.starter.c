#include <stdio.h>
#include <string.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer a = {0};
    struct customer b = {0};

    scanf("%19s %d %d", a.name, &a.balance, &a.pin);
    scanf("%19s %d %d", b.name, &b.balance, &b.pin);
    // Print the name of every member that differs, one per line.
    // If nothing differs, print: same customer
    return 0;
}
