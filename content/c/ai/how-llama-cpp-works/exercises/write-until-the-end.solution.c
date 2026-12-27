#include <stdio.h>

enum { WORDS = 4 };

int main(void) {
    int scores[WORDS][WORDS];
    int token;
    int limit;
    for (int i = 0; i < WORDS; i++) {
        for (int j = 0; j < WORDS; j++) {
            scanf("%d", &scores[i][j]);
        }
    }
    scanf("%d %d", &token, &limit);

    for (int step = 0; step < limit && token != 0; step++) {
        int best = 0;
        for (int j = 1; j < WORDS; j++) {
            if (scores[token][j] > scores[token][best]) {
                best = j;
            }
        }
        token = best;
        printf("%d\n", token);
    }
    printf("%s\n", token == 0 ? "finished" : "cut off");
    return 0;
}
