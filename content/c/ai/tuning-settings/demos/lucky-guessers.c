#include <stdio.h>

static unsigned seed = 1;
float random_weight(void) {
    seed = seed * 1103515245u + 12345u;
    return ((seed >> 16) & 0x7fff) / 32768.0f - 0.5f;
}

/* A "model" that only throws a coin. The label does not matter: it is right half of the time. */
int right_answers(int slips) {
    int right = 0;
    for (int s = 0; s < slips; s++) {
        right += random_weight() > 0;
    }
    return right;
}

int main(void) {
    int best = 0;
    for (int model = 0; model < 200; model++) {
        int right = right_answers(20);
        if (right > best) {
            best = right;
        }
    }
    printf("best of 200 guessers: %d of 20\n", best);
    printf("the same guesser on new slips: %d of 2000\n", right_answers(2000));
    return 0;
}
