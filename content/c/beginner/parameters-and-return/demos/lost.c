#include <stdio.h>

int fee_for(int amount) {
    return 1 + amount / 100;
}

int main(void) {
    int fee = 0;

    fee_for(200);
    printf("Fee: %d\n", fee);
    return 0;
}
