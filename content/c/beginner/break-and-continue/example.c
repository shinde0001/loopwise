#include <stdio.h>

int main(void) {
    int amount = 0;
    int total = 0;

    while (scanf("%d", &amount) == 1) {
        if (amount == 0) {
            break;
        }
        if (amount < 0) {
            printf("Skipped: %d\n", amount);
            continue;
        }
        total = total + amount;
    }

    printf("Total: %d\n", total);
    return 0;
}
