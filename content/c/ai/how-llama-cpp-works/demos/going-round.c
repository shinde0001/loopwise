#include <stdio.h>

enum { WORDS = 3 };

int main(void) {
    const char *words[WORDS] = {"very", "good", "and"};
    float scores[WORDS][WORDS] = {{0.9f, 1.0f, 0.1f}, {0.2f, 0.1f, 0.8f}, {0.7f, 0.6f, 0.0f}};
    int token = 0;
    for (int step = 0; step < 8; step++) {
        printf("%s ", words[token]);
        int best = 0;
        for (int j = 1; j < WORDS; j++) {
            if (scores[token][j] > scores[token][best]) {
                best = j;
            }
        }
        token = best;
    }
    printf("\n");
    return 0;
}
