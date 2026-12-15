#include <stdio.h>

void show(int *balance) {
    printf("Balance: %d\n", *balance);
}

void add_ten(int *balance) {
    *balance = *balance + 10;
}

void halve(int *balance) {
    *balance = *balance / 2;
}

int main(void) {
    void (*actions[3])(int *) = {show, add_ten, halve};
    int orders[5] = {1, 2, 2, 3, 1};
    int balance = 100;

    for (int i = 0; i < 5; i++) {
        int choice = orders[i];
        if (choice >= 1 && choice <= 3) {
            actions[choice - 1](&balance);
        }
    }
    return 0;
}
