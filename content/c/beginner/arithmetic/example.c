#include <stdio.h>

int main(void) {
    int amount = 0;

    scanf("%d", &amount);
    int fifties = amount / 50;
    int rest = amount % 50;
    int twenties = rest / 20;
    rest = rest % 20;
    printf("50: %d\n", fifties);
    printf("20: %d\n", twenties);
    printf("Rest: %d\n", rest);
    return 0;
}
