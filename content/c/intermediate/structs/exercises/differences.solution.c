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
    int found = 0;

    scanf("%19s %d %d", a.name, &a.balance, &a.pin);
    scanf("%19s %d %d", b.name, &b.balance, &b.pin);
    if (strcmp(a.name, b.name) != 0) {
        printf("name\n");
        found = found + 1;
    }
    if (a.balance != b.balance) {
        printf("balance\n");
        found = found + 1;
    }
    if (a.pin != b.pin) {
        printf("pin\n");
        found = found + 1;
    }
    if (found == 0) {
        printf("same customer\n");
    }
    return 0;
}
