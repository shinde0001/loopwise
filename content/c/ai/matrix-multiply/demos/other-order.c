#include <stdio.h>

void multiply(float a[2][2], float b[2][2]) {
    for (int i = 0; i < 2; i++) {
        for (int k = 0; k < 2; k++) {
            float sum = 0.0f;
            for (int j = 0; j < 2; j++) {
                sum += a[i][j] * b[j][k];
            }
            printf("%3.0f", sum);
        }
        printf("\n");
    }
}

int main(void) {
    float a[2][2] = {{1, 2}, {3, 4}};
    float b[2][2] = {{0, 1}, {1, 0}};
    printf("a times b:\n");
    multiply(a, b);
    printf("b times a:\n");
    multiply(b, a);
    return 0;
}
