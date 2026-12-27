#include <stdio.h>

#define SIDE 5
#define INPUTS 25

int main(void) {
    char picture[SIDE][SIDE + 1];
    float x[INPUTS] = {0};
    int label;
    int place = 0;
    for (int row = 0; row < SIDE; row++) {
        if (scanf("%5s", picture[row]) != 1) {
            return 1;
        }
    }
    if (scanf("%d", &label) != 1) {
        return 1;
    }
    for (int row = 0; row < SIDE; row++) {
        for (int col = 0; col < SIDE; col++) {
            x[row * SIDE + col] = picture[row][col] == '#' ? 1.0f : 0.0f;
        }
    }
    if (label == 1) {
        place = 1;
    } else if (label == 7) {
        place = 2;
    }

    printf("x");
    for (int f = 0; f < INPUTS; f++) {
        printf(" %.0f", x[f]);
    }
    printf("\ny %d place %d\n", label, place);
    return 0;
}
