#include <stdio.h>

int main(void) {
    int cash = 240;
    int fee = 3;

    printf("Cash  %6d\n", cash);
    printf("Fee   %6d\n", fee);
    printf("Total %6d\n", cash + fee);
    return 0;
}
