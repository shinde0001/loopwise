#include <stdio.h>

#define SLIPS 20

static unsigned seed = 1;

static int random_below(int n) {
    seed = seed * 1103515245u + 12345u;
    return (int)((seed >> 16) & 0x7fff) % n;
}

int main(void) {
    int order[SLIPS];
    int train = SLIPS * 60 / 100;
    int validation = SLIPS * 20 / 100;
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
        if (i == 0) {
            printf("train:");
        } else if (i == train) {
            printf("\nvalidation:");
        } else if (i == train + validation) {
            printf("\ntest:");
        }
        printf(" %d", order[i]);
    }
    printf("\n");
    return 0;
}
