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

    // Make a table of the three functions: order 1 is show, 2 is deposit, 3 is withdraw.

    while (scanf("%d", &order) == 1 && order != 0) {
        // Call the right function from the table, or print "Unknown order".
    }
    return 0;
}
