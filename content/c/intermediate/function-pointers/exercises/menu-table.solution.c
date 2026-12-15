#include <stdio.h>

void show(int *balance) {
    printf("Balance: %d\n", *balance);
}

void deposit(int *balance) {
    *balance = *balance + 10;
}

void withdraw(int *balance) {
    if (*balance >= 10) {
        *balance = *balance - 10;
    }
}

int main(void) {
    int balance = 100;
    int order = 0;

    void (*orders[3])(int *) = {show, deposit, withdraw};

    while (scanf("%d", &order) == 1 && order != 0) {
        if (order >= 1 && order <= 3) {
            orders[order - 1](&balance);
        } else {
            printf("Unknown order\n");
        }
    }
    return 0;
}
