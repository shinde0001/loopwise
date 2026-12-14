#include <stdio.h>

int main(void) {
    int balance = 0;
    int amount = 0;
    scanf("%d %d", &balance, &amount);

    if (amount <= balance) {
        balance -= amount;
        printf("Paid: %d\n", amount);
    } else {
        printf("Not enough money\n");
    }

    printf("Balance: %d\n", balance);
    return 0;
}
