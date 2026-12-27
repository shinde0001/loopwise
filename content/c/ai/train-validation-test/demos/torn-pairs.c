#include <stdio.h>

static unsigned seed = 1;

static int random_below(int n) {
    seed = seed * 1103515245u + 12345u;
    return (int)((seed >> 16) & 0x7fff) % n;
}

static void shuffle(int *list, int n) {
    for (int i = n - 1; i > 0; i--) {
        int j = random_below(i + 1);
        int keep = list[i];
        list[i] = list[j];
        list[j] = keep;
    }
}

int main(void) {
    /* What the picture shows, and its label. They belong together. */
    int pictures[8] = {0, 0, 1, 1, 1, 7, 7, 7};
    int labels[8]   = {0, 0, 1, 1, 1, 7, 7, 7};
    shuffle(pictures, 8);
    shuffle(labels, 8);
    int right = 0;
    for (int i = 0; i < 8; i++) {
        right += pictures[i] == labels[i];
    }
    printf("%d of 8 pictures still have the right label\n", right);
    return 0;
}
