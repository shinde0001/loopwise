#include <stdio.h>

static unsigned seed;

static int random_below(int n) {
    seed = seed * 1103515245u + 12345u;
    return (int)((seed >> 16) & 0x7fff) % n;
}

static void shuffle(int *order, int n) {
    for (int i = n - 1; i > 0; i--) {
        int j = random_below(i + 1);
        int keep = order[i];
        order[i] = order[j];
        order[j] = keep;
    }
}

int main(void) {
    int n;
    int order[100];
    if (scanf("%d %u", &n, &seed) != 2 || n < 1 || n > 100) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        order[i] = i;
    }
    shuffle(order, n);
    for (int i = 0; i < n; i++) {
        printf("%d%c", order[i], i == n - 1 ? '\n' : ' ');
    }
    return 0;
}
