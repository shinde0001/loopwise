#include <stdio.h>

int main(void) {
    int balance = 240;
    int amount = 0;

    printf("How much do you want to take out?\n");
    scanf("%d", &amount);
    balance = balance - amount;
    printf("New balance: %d\n", balance);
    return 0;
}
