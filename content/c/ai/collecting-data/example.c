#include <stdio.h>

#define SLIPS 9
#define DIGITS 3
#define PLACES 3

struct slip {
    int number;
    int label;
    int place;
};

static const char *place_names[PLACES] = {"city", "village", "post"};
static const int digits[DIGITS] = {0, 1, 7};

int main(void) {
    struct slip slips[SLIPS] = {
        {1, 0, 0}, {2, 1, 0}, {3, 7, 0},
        {4, 0, 0}, {5, 1, 0}, {6, 7, 0},
        {7, 0, 1}, {8, 1, 1}, {9, 1, 2},
    };
    int counts[DIGITS][PLACES] = {0};

    for (int s = 0; s < SLIPS; s++) {
        for (int d = 0; d < DIGITS; d++) {
            if (slips[s].label == digits[d]) {
                counts[d][slips[s].place]++;
            }
        }
    }

    for (int d = 0; d < DIGITS; d++) {
        for (int p = 0; p < PLACES; p++) {
            printf("digit %d from %-7s: %d", digits[d], place_names[p], counts[d][p]);
            printf("%s\n", counts[d][p] == 0 ? "  <- nobody yet" : "");
        }
    }
    return 0;
}
