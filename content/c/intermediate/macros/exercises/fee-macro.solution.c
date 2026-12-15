#include <stdio.h>

#define FREE_AMOUNT 100
#define FEE(amount) ((amount) * 2 / 100)

int main(void) {
    int amount = 0;
    scanf("%d", &amount);
    if (amount < FREE_AMOUNT) {
        amount = FREE_AMOUNT;
    }
    printf("Fee: %d\n", FEE(amount - FREE_AMOUNT));
    return 0;
}
