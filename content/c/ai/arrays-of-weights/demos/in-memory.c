#include <stdio.h>

int main(void) {
    float weights[2][3] = {{0.5f, -1.0f, 2.0f}, {-0.5f, 1.5f, 1.0f}};
    char *start = (char *)&weights[0][0];
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            long bytes = (char *)&weights[i][j] - start;
            printf("weights[%d][%d] = %4.1f  place %d, %2ld bytes after the start\n", i, j, weights[i][j], i * 3 + j, bytes);
        }
    }
    return 0;
}
