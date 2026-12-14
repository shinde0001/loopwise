#include <stdio.h>

int main(void) {
    int fifties = 900;
    int twenties = 1;
    int tens = 300;

    fifties = fifties - 5;
    twenties = fifties - 1;
    tens = tens - 1;
    printf("50s left: %d\n", fifties);
    printf("20s left: %d\n", twenties);
    printf("10s left: %d\n", tens);
    return 0;
}
