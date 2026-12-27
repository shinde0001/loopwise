#include <stdio.h>

#define COUNT 8

int mistakes(const int x[], const int y[], int cut) {
    int wrong = 0;
    for (int i = 0; i < COUNT; i++) {
        int p = x[i] < cut ? 1 : 0;
        if (p != y[i]) wrong++;
    }
    return wrong;
}

int main(void) {
    int x[COUNT] = {5, 7, 6, 8, 12, 11, 14, 12};
    int y[COUNT] = {1, 1, 1, 1, 0, 0, 0, 0};
    for (int cut = 5; cut <= 15; cut++) {
        printf("cut %2d ", cut);
        for (int i = 0; i < mistakes(x, y, cut); i++) {
            printf("#");
        }
        printf("\n");
    }
    return 0;
}
