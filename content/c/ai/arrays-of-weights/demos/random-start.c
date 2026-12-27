#include <stdio.h>

static unsigned seed = 1;

float random_weight(void) {
    seed = seed * 1103515245u + 12345u;
    return ((seed >> 16) & 0x7fff) / 32768.0f - 0.5f;
}

int main(void) {
    float weights[2][3];
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            weights[i][j] = random_weight();
            printf("%6.3f ", weights[i][j]);
        }
        printf("\n");
    }
    return 0;
}
