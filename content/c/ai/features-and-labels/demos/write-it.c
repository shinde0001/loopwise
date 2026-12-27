#include <stdio.h>

int main(void) {
    const char *picture[5] = {
        "#####",
        "....#",
        "...#.",
        "..#..",
        "..#..",
    };
    int ink = 0, top = 0, left = 0;
    for (int row = 0; row < 5; row++) {
        for (int col = 0; col < 5; col++) {
            if (picture[row][col] == '#') {
                ink++;
                top += row == 0;
                left += col < 2;
            }
        }
    }
    printf("ink in all: %d\n", ink);
    printf("ink in the top row: %d\n", top);
    printf("ink in the two left columns: %d\n", left);
    return 0;
}
