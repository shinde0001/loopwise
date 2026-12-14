#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 50;

    printf("Before: %d\n", balance);
    balance = balance - amount;
    printf("After: %d\n", balance);
    return 0;
}
