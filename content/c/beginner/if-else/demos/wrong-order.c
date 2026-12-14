#include <stdio.h>

int main(void) {
    int amount = 600;
    int fee = 2;

    if (amount >= 100) {
        fee = 1;
    } else if (amount >= 500) {
        fee = 0;
    }
    printf("Fee: %d\n", fee);
    return 0;
}
