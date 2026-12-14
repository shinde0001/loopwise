#include <stdio.h>

int main(void) {
    int accounts = 10;
    int rounds = 0;

    for (int first = 1; first <= accounts; first++) {
        for (int second = 1; second <= accounts; second++) {
            rounds = rounds + 1;
        }
    }

    printf("%d accounts, %d rounds\n", accounts, rounds);
    return 0;
}
