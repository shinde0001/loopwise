#include <stdio.h>

#define SIDE 5
#define INPUTS (SIDE * SIDE)

int main(void) {
    const char *picture[SIDE] = {"#####",
                                 "....#",
                                 "...#.",
                                 "..#..",
                                 "..#.."};
    float x[INPUTS];
    for (int row = 0; row < SIDE; row++) {
        for (int column = 0; column < SIDE; column++) {
            x[row * SIDE + column] = picture[row][column] == '#' ? 1.0f : 0.0f;
        }
    }
    for (int j = 0; j < INPUTS; j++) {
        printf("%.0f ", x[j]);
    }
    printf("\n");
    return 0;
}
