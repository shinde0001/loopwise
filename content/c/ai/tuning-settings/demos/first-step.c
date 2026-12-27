#include <stdio.h>

int main(void) {
    const float rates[] = {0.01f, 0.1f, 0.6f};
    for (int r = 0; r < 3; r++) {
        float weight = 0;
        printf("rate %.2f:", rates[r]);
        for (int e = 0; e < 4; e++) {
            float error = weight * 2 - 4;
            float slope = 2 * error * 2;
            weight = weight - rates[r] * slope;
            printf(" %.2f", weight);
        }
        printf("\n");
    }
    return 0;
}
