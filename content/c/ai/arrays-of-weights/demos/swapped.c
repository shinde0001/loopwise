#include <stdio.h>

int main(void) {
    float weights[2][3] = {{0.5f, -1.0f, 2.0f}, {-0.5f, 1.5f, 1.0f}};
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%.1f ", weights[j][i]);
        }
    }
    return 0;
}
