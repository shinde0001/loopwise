#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 50;

    if (amount <= balance) {
        balance -= amount;
        printf("Paid\n");
    } else {
        printf("Refused\n");
    }
    printf("Balance: %d\n", balance);
    return 0;
}
