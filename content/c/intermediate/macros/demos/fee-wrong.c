#include <stdio.h>

#define FEE(amount) amount * 2 / 100

int main(void) {
    int amount = 1100;
    printf("Fee: %d\n", FEE(amount - 100));
    return 0;
}
