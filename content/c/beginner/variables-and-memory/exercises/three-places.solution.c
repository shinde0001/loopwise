#include <stdio.h>

int main(void) {
    int balance = 500;
    int deposit = 120;
    int fee = 2;

    balance = balance + deposit - fee;
    printf("New balance: %d\n", balance);
    return 0;
}
