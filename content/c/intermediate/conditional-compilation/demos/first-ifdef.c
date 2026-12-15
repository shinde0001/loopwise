#include <stdio.h>

#define DEBUG

int main(void) {
    int amount = 1100;
#ifdef DEBUG
    printf("here: amount is %d\n", amount);
#endif
    int fee = (amount - 100) * 2 / 100;
#ifdef DEBUG
    printf("here: fee is %d\n", fee);
#endif
    printf("Fee: %d\n", fee);
    return 0;
}
