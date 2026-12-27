#include <stdio.h>

#define OUTPUTS 3
#define SIDE 5
#define INPUTS (SIDE * SIDE)

int main(void) {
    const char *digits[OUTPUTS][SIDE] = {
        {".###.", "#...#", "#...#", "#...#", ".###."},
        {"..#..", ".##..", "..#..", "..#..", ".###."},
        {"#####", "....#", "...#.", "..#..", "..#.."}};
    float weights[OUTPUTS][INPUTS];
    for (int i = 0; i < OUTPUTS; i++) {
        for (int j = 0; j < INPUTS; j++) {
            char pixel = digits[i][j / SIDE][j % SIDE];
            weights[i][j] = pixel == '#' ? 1.0f : -1.0f;
        }
    }
    int show = 2;
    for (int j = 0; j < INPUTS; j++) {
        printf("%3.0f%s", weights[show][j], j % SIDE == SIDE - 1 ? "\n" : "");
    }
    printf("%d weights, %zu bytes\n", OUTPUTS * INPUTS, sizeof weights);
    return 0;
}
