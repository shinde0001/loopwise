#include <stdio.h>

int main(void) {
    int amount = 0;
    scanf("%d", &amount);

    int ways = 0;
    for (int fifties = 0; fifties * 50 <= amount; fifties++) {
        for (int twenties = 0; twenties * 20 <= amount; twenties++) {
            if (fifties * 50 + twenties * 20 == amount) {
                printf("%d x 50, %d x 20\n", fifties, twenties);
                ways = ways + 1;
            }
        }
    }
    printf("Ways: %d\n", ways);
    return 0;
}
