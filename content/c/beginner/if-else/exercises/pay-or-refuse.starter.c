#include <stdio.h>

int main(void) {
    int balance = 0;
    int amount = 0;
    scanf("%d %d", &balance, &amount);

    balance -= amount;
    printf("Paid: %d\n", amount);

    printf("Balance: %d\n", balance);
    return 0;
}
