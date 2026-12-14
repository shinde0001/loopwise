#include <stdio.h>

int fee_for(int amount)

int main(void) {
    printf("Fee: %d\n", fee_for(250));
    return 0;
}

int fee_for(int amount) {
    return 1 + amount / 100;
}
