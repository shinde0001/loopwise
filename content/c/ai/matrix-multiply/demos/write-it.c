#include <stdio.h>

#define OUTPUTS 3
#define INPUTS 25
#define PICTURES 3

int main(void) {
    const char *digits[3][5] = {
        {".###.", "#...#", "#...#", "#...#", ".###."},
        {"..#..", ".##..", "..#..", "..#..", ".###."},
        {"#####", "....#", "...#.", "..#..", "..#.."}};
    float weights[OUTPUTS][INPUTS], x[INPUTS][PICTURES];
    for (int d = 0; d < 3; d++) {
        for (int j = 0; j < INPUTS; j++) {
            int ink = digits[d][j / 5][j % 5] == '#';
            weights[d][j] = ink ? 1.0f : -1.0f;
            x[j][d] = ink ? 1.0f : 0.0f;
        }
    }
    printf("           a 0   a 1   a 7\n");
    for (int i = 0; i < OUTPUTS; i++) {
        printf("output %d", i);
        for (int k = 0; k < PICTURES; k++) {
            float sum = 0.0f;
            for (int j = 0; j < INPUTS; j++) {
                sum += weights[i][j] * x[j][k];
            }
            printf("%6.0f", sum);
        }
        printf("\n");
    }
    return 0;
}
