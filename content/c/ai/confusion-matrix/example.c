#include <stdio.h>
#define ROWS 5
#define KINDS 3
#define PICTURES 12

const char *models[KINDS][ROWS] = {
    {".###.", "#...#", "#...#", "#...#", ".###."},
    {"..#..", ".##..", "..#..", "..#..", ".###."},
    {"#####", "....#", "...#.", "..#..", "..#.."},
};
const char *pictures[PICTURES][ROWS] = {
    {".###.", "#...#", "#...#", "#...#", "####."},
    {".##..", "#..#.", "#...#", "#...#", ".###."},
    {"..##.", ".#..#", "#...#", "#..#.", ".##.."},
    {".###.", "....#", "...#.", "...#.", ".##.."},
    {"..#..", "..#..", "..#..", "..#..", "..#.."},
    {"..#..", ".##..", "..#..", "..#..", "..#.."},
    {".###.", "...#.", "...#.", "..#..", "..#.."},
    {"...#.", "..##.", ".#.#.", "...#.", "...#."},
    {"#####", "....#", "....#", "...#.", "...#."},
    {"####.", "...#.", "..#..", "..#..", ".#..."},
    {"#####", "#...#", "...#.", "..#..", "..#.."},
    {".####", "....#", "...#.", ".###.", "..#.."},
};
int y[PICTURES] = {0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2};

int different_pixels(const char *a[ROWS], const char *b[ROWS]) {
    int count = 0;
    for (int r = 0; r < ROWS; r++) {
        for (int c = 0; c < ROWS; c++) {
            count += a[r][c] != b[r][c];
        }
    }
    return count;
}

int main(void) {
    int matrix[KINDS][KINDS] = {0};
    int digits[KINDS] = {0, 1, 7};
    for (int i = 0; i < PICTURES; i++) {
        int p = 0;
        for (int k = 1; k < KINDS; k++) {
            if (different_pixels(pictures[i], models[k]) < different_pixels(pictures[i], models[p])) {
                p = k;
            }
        }
        matrix[y[i]][p]++;
    }
    printf("        0  1  7  (answer)\n");
    for (int k = 0; k < KINDS; k++) {
        printf("true %d %2d %2d %2d\n", digits[k], matrix[k][0], matrix[k][1], matrix[k][2]);
    }
    return 0;
}
