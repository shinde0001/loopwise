#include <stdio.h>

int main(void) {
    const int fee = 3;
    int balance = 100;

    balance = balance - fee;
    printf("Fee: %d\n", fee);
    printf("Balance: %d\n", balance);
    return 0;
}
