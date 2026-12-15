#include <stdio.h>

int best_change(const int *changes, int n) {
    int best = changes[0];
    for (int i = 1; i < n; i++) {
        if (changes[i] > best) {
            best = changes[i];
        }
    }
    return best;
}

int main(void) {
    int friday[5] = {-200, -500, -90, -300, -250};
    printf("Best change: %d\n", best_change(friday, 5));
    return 0;
}
