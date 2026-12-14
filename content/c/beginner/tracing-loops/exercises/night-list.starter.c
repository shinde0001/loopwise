#include <stdio.h>

int main(void) {
    int amount = 0;
    int count = 1;
    int total = 0;

    scanf("%d", &amount);
    while (amount != 0) {
        count = count + 1;
        total = amount;
        scanf("%d", &amount);
    }

    printf("Withdrawals: %d\n", count);
    printf("Total: %d\n", total);
    return 0;
}
