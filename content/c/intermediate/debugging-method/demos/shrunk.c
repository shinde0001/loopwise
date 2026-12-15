#include <stdio.h>

int best_change(const int *changes, int n) {
    int best = 0;
    for (int i = 0; i < n; i++) {
        if (changes[i] > best) {
            best = changes[i];
        }
    }
    return best;
}

int main(void) {
    int one[1] = {-90};
    printf("Best change: %d\n", best_change(one, 1));
    return 0;
}
