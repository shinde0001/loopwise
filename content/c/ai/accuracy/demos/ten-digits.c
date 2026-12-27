#include <stdio.h>

int main(void) {
    int y[10] = {0, 1, 7, 7, 1, 0, 1, 7, 0, 1};
    int p[10] = {0, 1, 7, 1, 1, 0, 7, 7, 0, 1};
    int right = 0;
    for (int i = 0; i < 10; i++) {
        if (p[i] == y[i]) {
            right++;
        } else {
            printf("picture %d: it is a %d, the answer was %d\n", i, y[i], p[i]);
        }
    }
    printf("%d of 10 right, accuracy %.2f\n", right, right / 10.0f);
    return 0;
}
