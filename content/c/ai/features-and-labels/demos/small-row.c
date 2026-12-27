#include <stdio.h>

int main(void) {
    const char picture[2][4] = {"#.#", ".##"};
    float x[6];
    int ink = 0;
    for (int row = 0; row < 2; row++) {
        for (int col = 0; col < 3; col++) {
            int f = row * 3 + col;
            x[f] = picture[row][col] == '#' ? 1.0f : 0.0f;
            ink += picture[row][col] == '#';
        }
    }
    printf("%.0f %.0f %.0f %.0f %.0f %.0f, ink %d\n", x[0], x[1], x[2], x[3], x[4], x[5], ink);
    return 0;
}
