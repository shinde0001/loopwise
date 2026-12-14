#include <stdio.h>

int main(void) {
    int amount = 190;
    int fifties = amount / 50;
    int rest = amount % 50;
    int twenties = rest / 20;
    rest = rest % 20;
    int tens = rest / 10;
    rest = rest % 10;
    printf("%d %d %d, rest %d\n", fifties, twenties, tens, rest);
    return 0;
}
