#include <stdio.h>

int fee_for(int amount) {
    if (amount <= 0) {
        return 0;
    }
    return 1 + amount / 100;
}

int main(void) {
    int amount = 0;
    scanf("%d", &amount);
    printf("Fee: %d\n", fee_for(amount));
    return 0;
}
