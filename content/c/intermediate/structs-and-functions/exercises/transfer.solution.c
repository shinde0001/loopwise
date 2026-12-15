#include <stdio.h>

struct customer {
    char name[20];
    int balance;
};

struct customer read_customer(void) {
    struct customer c = {0};
    scanf("%19s %d", c.name, &c.balance);
    return c;
}

int transfer(struct customer *from, struct customer *to, int amount) {
    if (amount <= 0 || amount > from->balance) {
        return 0;
    }
    from->balance = from->balance - amount;
    to->balance = to->balance + amount;
    return 1;
}

void show(const struct customer *c) {
    printf("%s %d\n", c->name, c->balance);
}

int main(void) {
    struct customer a = read_customer();
    struct customer b = read_customer();
    int amount = 0;

    scanf("%d", &amount);
    if (transfer(&a, &b, amount)) {
        printf("Done\n");
    } else {
        printf("Refused\n");
    }
    show(&a);
    show(&b);
    return 0;
}
