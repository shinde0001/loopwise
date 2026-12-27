#include <stdio.h>
#include <string.h>

#define WORDS 4

int main(void) {
    const char *vocabulary[WORDS] = {"card", "stuck", "money", "slow"};
    const char *notes[3] = {"card stuck", "no money no card", "slow very slow"};
    for (int n = 0; n < 3; n++) {
        float x[WORDS] = {0};
        char copy[64];
        snprintf(copy, sizeof copy, "%s", notes[n]);
        for (char *word = strtok(copy, " "); word != NULL; word = strtok(NULL, " ")) {
            for (int i = 0; i < WORDS; i++) {
                if (strcmp(word, vocabulary[i]) == 0) {
                    x[i] += 1.0f;
                }
            }
        }
        printf("%.0f %.0f %.0f %.0f  %s\n", x[0], x[1], x[2], x[3], notes[n]);
    }
    return 0;
}
