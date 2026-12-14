#include <stdio.h>

int main(void) {
    int amount = 120;
    int fee = 0;

    if (amount >= 100) {
        fee = 0;
    } else {
        fee = 2;
    }
    printf("Fee: %d\n", fee);
    return 0;
}
