#include <stdio.h>

int main(void) {
    int amount;
    scanf("%d", &amount);
    int fifties = amount / 50;
    int rest = amount - fifties;
    int tens = rest / 10;
    int left = rest % 100;
    printf("Fifties: %d, tens: %d, left: %d\n", fifties, tens, left);
    return 0;
}
