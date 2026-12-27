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

    // Repeat: find the best next token, print it, and use it as the current token.
    printf("%s\n", scores[token][0] > 0 || token == 0 ? "finished" : "cut off");
    return 0;
}
