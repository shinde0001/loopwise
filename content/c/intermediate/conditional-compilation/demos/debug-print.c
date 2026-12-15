#include <stdio.h>

int main(void) {
    int amount = 1100;
    printf("here: amount is %d\n", amount);
    int fee = (amount - 100) * 2 / 100;
    printf("here: fee is %d\n", fee);
    printf("Fee: %d\n", fee);
    return 0;
}
