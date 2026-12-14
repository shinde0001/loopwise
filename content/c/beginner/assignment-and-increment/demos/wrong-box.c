#include <stdio.h>

int main(void) {
    int fifties_in_box = 900;
    int twenties_in_box = 1;
    int fifties = 5;
    int twenties = 1;

    fifties_in_box = fifties_in_box - fifties;
    twenties_in_box = fifties_in_box - twenties;
    printf("50s left: %d\n", fifties_in_box);
    printf("20s left: %d\n", twenties_in_box);
    return 0;
}
