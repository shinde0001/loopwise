#include <stdio.h>

int main(void) {
    float a[2][2] = {{1, 2}, {3, 4}};
    float b[2][2] = {{1, 1}, {1, 1}};
    printf("cell by cell: %.0f\n", a[0][0] * b[0][0]);
    printf("row by column: %.0f\n", a[0][0] * b[0][0] + a[0][1] * b[1][0]);
    return 0;
}
