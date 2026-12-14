#include <stdio.h>

int fee_for(int amount) {
    return amount;
}

int main(void) {
    int amount = 0;
    scanf("%d", &amount);
    printf("Fee: %d\n", fee_for(amount));
    return 0;
}
