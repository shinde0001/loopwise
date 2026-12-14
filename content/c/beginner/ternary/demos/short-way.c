#include <stdio.h>

int main(void) {
    int amount = 120;
    int fee = amount >= 100 ? 0 : 2;

    printf("Fee: %d\n", fee);
    return 0;
}
