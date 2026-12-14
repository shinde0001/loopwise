#include <stdbool.h>
#include <stdio.h>

int main(void) {
    bool nothing = 0;
    bool five = 5;
    bool minus = -3;
    bool half = 0.5;
    bool card_inside = true;

    printf("%d %d %d %d\n", nothing, five, minus, half);
    printf("Card inside: %d\n", card_inside);
    return 0;
}
