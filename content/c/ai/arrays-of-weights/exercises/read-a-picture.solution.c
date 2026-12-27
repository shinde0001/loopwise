#include <stdio.h>

#define SIDE 5
#define INPUTS (SIDE * SIDE)

int main(void) {
    float x[INPUTS] = {0};
    for (int row = 0; row < SIDE; row++) {
        char line[SIDE + 1];
        if (scanf("%5s", line) != 1) return 1;
        for (int column = 0; column < SIDE; column++) {
            x[row * SIDE + column] = line[column] == '#' ? 1.0f : 0.0f;
        }
    }
    for (int j = 0; j < INPUTS; j++) {
        printf("%.0f", x[j]);
    }
    printf("\n");
    return 0;
}
