#include <stdio.h>

int main(void) {
    int y[8] = {0, 0, 0, 0, 0, 0, 1, 0};
    int p[8] = {0, 0, 1, 0, 0, 0, 1, 0};
    int right = 0;
    int lazy_right = 0;
    for (int i = 0; i < 8; i++) {
        right += p[i] == y[i];
        lazy_right += y[i] == 0;
    }
    printf("model: %.3f\n", (float)right / 8);
    printf("lazy:  %.3f\n", (float)lazy_right / 8);
    return 0;
}
