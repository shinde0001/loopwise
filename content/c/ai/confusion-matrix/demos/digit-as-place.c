#include <stdio.h>

int main(void) {
    int matrix[3][3] = {0};
    int y[3] = {0, 1, 7};
    int p[3] = {0, 7, 7};
    for (int i = 0; i < 3; i++) {
        matrix[y[i]][p[i]]++;
    }
    printf("%d\n", matrix[0][0]);
    return 0;
}
