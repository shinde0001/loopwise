#include <stdio.h>

int main(void) {
    int amount;
    scanf("%d", &amount);
    int fifties = amount / 50;
    int rest = amount - fifties * 50;
    int tens = rest / 10;
    int left = rest % 10;
    printf("Fifties: %d, tens: %d, left: %d\n", fifties, tens, left);
    return 0;
}
