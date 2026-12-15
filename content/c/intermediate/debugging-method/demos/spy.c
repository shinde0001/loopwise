#include <stdio.h>

int best_change(const int *changes, int n) {
    int best = 0;
    for (int i = 0; i < n; i++) {
        fprintf(stderr, "i=%d changes[i]=%d best=%d\n", i, changes[i], best);
        if (changes[i] > best) {
            best = changes[i];
        }
    }
    return best;
}

int main(void) {
    int friday[3] = {-200, -500, -90};
    printf("Best change: %d\n", best_change(friday, 3));
    return 0;
}
