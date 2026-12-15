#include <stdio.h>

typedef struct customer {
    char name[20];
    int balance;
} Customer;

int main(void) {
    Customer nora = {"Nora", 240};
    struct customer ben = {"Ben", 900};

    printf("%s %d, %s %d\n", nora.name, nora.balance, ben.name, ben.balance);
    return 0;
}
