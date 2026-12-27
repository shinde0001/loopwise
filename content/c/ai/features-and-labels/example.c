#include <stdio.h>

#define SIDE 5
#define INPUTS (SIDE * SIDE)

static void picture_to_x(const char picture[SIDE][SIDE + 1], float x[INPUTS]) {
    for (int row = 0; row < SIDE; row++) {
        for (int col = 0; col < SIDE; col++) {
            x[row * SIDE + col] = picture[row][col] == '#' ? 1.0f : 0.0f;
        }
    }
}

static int place_of_label(int label) {
    return label == 0 ? 0 : label == 1 ? 1 : 2;
}

int main(void) {
    const char pictures[3][SIDE][SIDE + 1] = {
        {".###.", "#...#", "#...#", "#...#", ".###."},
        {"..#..", ".##..", "..#..", "..#..", ".###."},
        {"#####", "....#", "...#.", "..#..", "..#.."},
    };
    const int labels[3] = {0, 1, 7};

    for (int i = 0; i < 3; i++) {
        float x[INPUTS];
        picture_to_x(pictures[i], x);
        printf("x =");
        for (int f = 0; f < INPUTS; f++) {
            printf("%s%.0f", f % SIDE == 0 ? " " : "", x[f]);
        }
        printf("  y = %d, place %d\n", labels[i], place_of_label(labels[i]));
    }
    return 0;
}
