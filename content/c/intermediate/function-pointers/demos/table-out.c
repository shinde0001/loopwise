#include <stdio.h>

void show(int *balance) {
    printf("Balance: %d\n", *balance);
}

void add_ten(int *balance) {
    *balance = *balance + 10;
}

int main(void) {
    void (*actions[2])(int *) = {show, add_ten};
    int balance = 100;
    int choice = 4;

    actions[choice - 1](&balance);
    return 0;
}
