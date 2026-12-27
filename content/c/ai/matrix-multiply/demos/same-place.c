#include <stdio.h>

int main(void) {
    float a[2][2] = {{1, 2}, {3, 4}};
    float x[2] = {1, 1};
    for (int i = 0; i < 2; i++) {
        float sum = 0.0f;
        for (int j = 0; j < 2; j++) {
            sum += a[i][j] * x[j];
        }
        x[i] = sum;
    }
    printf("%.0f %.0f\n", x[0], x[1]);
    return 0;
}
