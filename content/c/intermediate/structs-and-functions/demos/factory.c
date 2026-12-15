#include <stdio.h>

struct customer {
    char name[20];
    int balance;
    int pin;
};

struct customer open_account(const char *name, int pin) {
    struct customer c = {.pin = pin};
    snprintf(c.name, sizeof c.name, "%s", name);
    return c;
}

int main(void) {
    struct customer ada = open_account("Ada", 9999);

    printf("%s %d %d\n", ada.name, ada.balance, ada.pin);
    return 0;
}
