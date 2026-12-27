#include <stdint.h>
#include <stdio.h>

enum { WORDS = 4, END = 3 };

int main(void) {
    const char *words[WORDS] = {"cards", "are", "safe", "."};
    int8_t scores[WORDS][WORDS] = {
        {-50, 90, 10, 0},
        {20, -60, 80, 5},
        {-10, 15, -40, 70},
        {0, 0, 0, 0},
    };
    int token = 0;
    printf("%s", words[token]);
    for (int step = 0; step < 6 && token != END; step++) {
        int best = 0;
        for (int j = 1; j < WORDS; j++) {
            if (scores[token][j] > scores[token][best]) {
                best = j;
            }
        }
        token = best;
        printf(" %s", words[token]);
    }
    printf("\n");
    return 0;
}
