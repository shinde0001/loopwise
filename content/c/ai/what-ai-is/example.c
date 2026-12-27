#include <stdio.h>

#define COUNT 8

int predict(int x, int cut) {
    return x < cut ? 1 : 0;
}

int mistakes(const int x[], const int y[], int cut) {
    int wrong = 0;
    for (int i = 0; i < COUNT; i++) {
        if (predict(x[i], cut) != y[i]) wrong++;
    }
    return wrong;
}

int learn(const int x[], const int y[]) {
    int best = 1;
    for (int cut = 2; cut <= 25; cut++) {
        if (mistakes(x, y, cut) < mistakes(x, y, best)) best = cut;
    }
    return best;
}

int main(void) {
    int x[COUNT] = {5, 7, 6, 8, 12, 11, 14, 12};
    int y[COUNT] = {1, 1, 1, 1, 0, 0, 0, 0};
    int by_hand = 12;
    int learned = learn(x, y);
    printf("by hand: cut %d, mistakes %d\n", by_hand, mistakes(x, y, by_hand));
    printf("learned: cut %d, mistakes %d\n", learned, mistakes(x, y, learned));
    printf("a new picture with 10 dark squares: %d\n", predict(10, learned));
    return 0;
}
