#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

struct customer read_customer(void) {
    struct customer c = {0};
    // Read a name and a balance into c.
    return c;
}

// Write transfer here. It moves amount from *from to *to and returns 1,
// or changes nothing and returns 0.

void show(const struct customer *c) {
    printf("%s %d\n", c->name, c->balance);
}

int main(void) {
    struct customer a = read_customer();
    struct customer b = read_customer();
    int amount = 0;

    scanf("%d", &amount);
    // Call transfer, and print Done or Refused.
    show(&a);
    show(&b);
    return 0;
}
