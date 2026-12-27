#include <stdio.h>

enum { WORDS = 4, NUMBERS = 2 };

static const char *const words[WORDS] = {"river", "lake", "savings", "bank"};
static const float lists[WORDS][NUMBERS] = {{2.0f, 0.0f}, {1.8f, 0.1f}, {0.0f, 2.0f}, {1.0f, 1.0f}};

int main(void) {
    for (int i = 0; i < WORDS; i++) {
        float sum = 0.0f;
        for (int k = 0; k < NUMBERS; k++) {
            sum += lists[0][k] * lists[i][k];
        }
        printf("river and %-7s: %.1f\n", words[i], sum);
    }
    return 0;
}
