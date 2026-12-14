#include <stdio.h>

int main(void) {
    const int fee = 3;
    int balance = 500;

    printf("Every withdrawal costs %d\n", fee);
    balance = balance - 100 - fee;
    balance = balance - 50 - fee;
    printf("Two withdrawals, balance: %d\n", balance);
    return 0;
}
