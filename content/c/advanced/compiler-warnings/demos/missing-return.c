#include <stdio.h>

static int fee_for(int amount) {
    if (amount <= 100) {
        return 2;
    } else if (amount <= 1000) {
        return amount / 20;
    }
}

int main(void) {
    printf("fee for 80: %d\n", fee_for(80));
    return 0;
}
