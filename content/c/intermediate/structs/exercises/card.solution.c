#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

int main(void) {
    struct customer c;
    int amount = 0;

    scanf("%19s", c.name);
    scanf("%d %d %d", &c.balance, &c.pin, &amount);
    c.balance = c.balance - amount;
    printf("%s: %d\n", c.name, c.balance);
    return 0;
}
