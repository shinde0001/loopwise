#include <stdio.h>

#define SIDE 5
#define INPUTS (SIDE * SIDE)

int main(void) {
    float x[INPUTS] = {0};
    for (int row = 0; row < SIDE; row++) {
        char line[SIDE + 1];
        if (scanf("%5s", line) != 1) return 1;
        // Fill the five places of x that belong to this row.
    }
    for (int j = 0; j < INPUTS; j++) {
        printf("%.0f", x[j]);
    }
    printf("\n");
    return 0;
}
