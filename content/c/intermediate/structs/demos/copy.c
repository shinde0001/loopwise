#include <stdio.h>
#include <string.h>

struct customer {
    char name[8];
    int balance;
};

int main(void) {
    struct customer a = {"Nora", 240};
    struct customer b = a;

    b.balance = 200;
    strcpy(b.name, "Ben");
    printf("a: %s %d\n", a.name, a.balance);
    printf("b: %s %d\n", b.name, b.balance);
    return 0;
}
