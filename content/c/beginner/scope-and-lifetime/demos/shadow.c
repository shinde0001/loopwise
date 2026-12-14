#include <stdio.h>

int main(void) {
    int fee = 2;
    int amount = 700;

    if (amount > 500) {
        int fee = 9;
        printf("Inside:  %d\n", fee);
    }
    printf("Outside: %d\n", fee);
    return 0;
}
