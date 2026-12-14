#include <stdio.h>

int main(void) {
    int balance = 0;
    int amount = 0;

    scanf("%d %d", &balance, &amount);
    int fee = (50 + amount) * 2 / 100;
    int left = balance - (amount - fee);

    printf("Fee: %d\n", fee);
    printf("Left: %d\n", left);
    return 0;
}
