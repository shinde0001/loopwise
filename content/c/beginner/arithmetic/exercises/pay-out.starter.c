#include <stdio.h>

int main(void) {
    int amount = 0;

    scanf("%d", &amount);
    int fifties = amount / 50;
    int rest = amount % 50;
    // Go on with the 20s and the 10s.

    printf("50: %d\n", fifties);
    // Show the 20s, the 10s and the number of all notes here.

    printf("Rest: %d\n", rest);
    return 0;
}
