#include <stdio.h>

int main(void) {
    int amount = 0;
    int count = 0;
    int total = 0;

    while (scanf("%d", &amount) == 1) {
        count = count + 1;
        total = total + amount;
    }

    printf("Withdrawals: %d\n", count);
    printf("Total: %d\n", total);
    return 0;
}
