#include <stdio.h>

int main(void) {
    float weights[2][3], x[3];
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            if (scanf("%f", &weights[i][j]) != 1) return 1;
        }
    }
    for (int j = 0; j < 3; j++) {
        if (scanf("%f", &x[j]) != 1) return 1;
    }
    for (int i = 0; i < 2; i++) {
        float sum = 0.0f;
        for (int j = 0; j < 3; j++) {
            sum += weights[i][j] * x[j];
        }
        printf("%.1f\n", sum);
    }
    return 0;
}
