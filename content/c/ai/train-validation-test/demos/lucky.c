#include <stdio.h>

#define GUESSERS 1000
#define SLIPS 10

static unsigned seed = 1;

static int random_below(int n) {
    seed = seed * 1103515245u + 12345u;
    return (int)((seed >> 16) & 0x7fff) % n;
}

int main(void) {
    const int validation[SLIPS] = {0, 1, 7, 7, 0, 1, 1, 0, 7, 0};
    const int test[SLIPS]       = {7, 0, 1, 0, 1, 7, 0, 7, 1, 1};
    const int digits[3] = {0, 1, 7};
    int best = -1, best_validation = -1, best_test = 0, all_test = 0;

    for (int g = 0; g < GUESSERS; g++) {
        int on_validation = 0, on_test = 0;
        for (int i = 0; i < SLIPS; i++) {
            on_validation += digits[random_below(3)] == validation[i];
            on_test += digits[random_below(3)] == test[i];
        }
        all_test += on_test;
        if (on_validation > best_validation) {
            best = g;
            best_validation = on_validation;
            best_test = on_test;
        }
    }
    printf("the winner of %d is guesser %d\n", GUESSERS, best);
    printf("validation: %d of %d right\n", best_validation, SLIPS);
    printf("test:       %d of %d right\n", best_test, SLIPS);
    printf("all guessers, mean on the test: %.1f\n", all_test / (float)GUESSERS);
    return 0;
}
