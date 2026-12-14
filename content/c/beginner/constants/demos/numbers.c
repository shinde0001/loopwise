#include <stdio.h>

int main(void) {
    int balance = 240;

    balance = balance - 50 - 2;
    printf("Fee: 2\n");
    printf("Please wait 2 minutes\n");
    printf("Balance: %d\n", balance);
    return 0;
}
