#include <stdio.h>

int main(void) {
    int x[6] = {6, 7, 8, 11, 12, 13};
    int y[6] = {1, 0, 0, 0, 0, 0};
    int best = 0, fewest = 7;
    for (int cut = 1; cut <= 25; cut++) {
        int wrong = 0;
        for (int i = 0; i < 6; i++) {
            if ((x[i] < cut ? 1 : 0) != y[i]) wrong++;
        }
        if (wrong < fewest) {
            fewest = wrong;
            best = cut;
        }
    }
    printf("learned: cut %d, mistakes %d\n", best, fewest);
    printf("a clean 1 with 8 dark squares: %d\n", 8 < best ? 1 : 0);
    return 0;
}
