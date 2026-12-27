#include <stdio.h>
#include <string.h>

#define KNOWN 3

static const char *names[KNOWN] = {"station", "village", "airport"};

/* Fills KNOWN + 1 inputs. The last one is for every other word. */
static void one_hot(const char *word, float x[KNOWN + 1]) {
    x[KNOWN] = 1.0f;
    for (int i = 0; i < KNOWN; i++) {
        x[i] = 0.0f;
        if (strcmp(word, names[i]) == 0) {
            x[i] = 1.0f;
            x[KNOWN] = 0.0f;
        }
    }
}

int main(void) {
    char word[32];
    int others = 0;
    while (scanf("%31s", word) == 1) {
        float x[KNOWN + 1];
        one_hot(word, x);
        printf("%.0f %.0f %.0f %.0f\n", x[0], x[1], x[2], x[3]);
        others += x[KNOWN] == 1.0f;
    }
    printf("other: %d\n", others);
    return 0;
}
