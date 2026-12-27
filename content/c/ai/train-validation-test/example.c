#include <stdio.h>

#define SLIPS 10
#define TRAIN 6
#define VALIDATION 2

static unsigned seed = 1;

static int random_below(int n) {
    seed = seed * 1103515245u + 12345u;
    return (int)((seed >> 16) & 0x7fff) % n;
}

int main(void) {
    const int labels[SLIPS] = {0, 0, 0, 1, 1, 1, 7, 7, 7, 7};
    int order[SLIPS];
    for (int i = 0; i < SLIPS; i++) {
        order[i] = i;
    }
    for (int i = SLIPS - 1; i > 0; i--) {
        int j = random_below(i + 1);
        int keep = order[i];
        order[i] = order[j];
        order[j] = keep;
    }
    for (int i = 0; i < SLIPS; i++) {
        const char *part = i < TRAIN ? "train" : i < TRAIN + VALIDATION ? "validation" : "test";
        printf("%-10s slip %d, label %d\n", part, order[i], labels[order[i]]);
    }
    return 0;
}
