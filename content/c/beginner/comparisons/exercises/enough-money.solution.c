#include <stdio.h>

int main(void) {
    int balance = 0;
    int amount = 0;
    scanf("%d %d", &balance, &amount);

    int enough = amount <= balance;

    printf("Enough: %d\n", enough);
    return 0;
}
