#include <stdio.h>

int main(void) {
    int amount = 0;
    int total = 0;

    scanf("%d", &amount);
    while (amount != 0) {
        total = total + amount;
        scanf("%d", &amount);
    }

    printf("Total: %d\n", total);
    return 0;
}
