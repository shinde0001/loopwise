#include <stdio.h>

int main(void) {
    int amount = 300;
    int fee = amount <= 0 ? -1 : amount >= 500 ? 0 : amount >= 100 ? 1 : 2;

    printf("Fee: %d\n", fee);
    return 0;
}
