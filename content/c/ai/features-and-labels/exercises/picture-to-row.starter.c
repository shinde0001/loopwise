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
    /* Fill x from the picture, and find the place of the label. */

    printf("x");
    for (int f = 0; f < INPUTS; f++) {
        printf(" %.0f", x[f]);
    }
    printf("\ny %d place %d\n", label, place);
    return 0;
}
