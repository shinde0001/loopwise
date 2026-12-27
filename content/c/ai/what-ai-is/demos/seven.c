#include <stdio.h>

int main(void) {
    const char *seven[5] = {"#####",
                            "....#",
                            "...#.",
                            "..#..",
                            "..#.."};
    int x = 0;
    for (int row = 0; row < 5; row++) {
        for (int column = 0; column < 5; column++) {
            if (seven[row][column] == '#') x++;
        }
    }
    printf("%d dark squares\n", x);
    printf("the learned rule says: %d\n", x < 9 ? 1 : 0);
    return 0;
}
