#include <stdio.h>
#include <string.h>

#define WORDS 4

int main(void) {
    const char *vocabulary[WORDS] = {"card", "stuck", "money", "slow"};
    float x[WORDS] = {0};
    int skipped = 0;
    char word[32];
    while (scanf("%31s", word) == 1) {
        int found = 0;
        for (int i = 0; i < WORDS; i++) {
            if (strcmp(word, vocabulary[i]) == 0) {
                x[i] += 1.0f;
                found = 1;
            }
        }
        skipped += !found;
    }
    printf("%.0f %.0f %.0f %.0f\n", x[0], x[1], x[2], x[3]);
    printf("skipped %d\n", skipped);
    return 0;
}
