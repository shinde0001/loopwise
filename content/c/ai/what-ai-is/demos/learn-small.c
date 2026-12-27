#include <stdio.h>

int main(void) {
    int x[4] = {6, 8, 11, 12};
    int y[4] = {1, 1, 0, 0};
    int best = 0, fewest = 5;
    for (int cut = 7; cut <= 12; cut++) {
        int wrong = 0;
        for (int i = 0; i < 4; i++) {
            int p = x[i] < cut ? 1 : 0;
            if (p != y[i]) wrong++;
        }
        printf("cut %2d: %d wrong\n", cut, wrong);
        if (wrong < fewest) {
            fewest = wrong;
            best = cut;
        }
    }
    printf("learned: cut %d\n", best);
    return 0;
}
