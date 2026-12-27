#include <stdio.h>

int main(void) {
    float weights[3] = {0.5f, -1.0f, 2.0f};
    float x[3] = {1.0f, 0.0f, 1.0f};
    float sum = 0.0f;
    for (int j = 0; j < 3; j++) {
        sum += weights[j] * x[j];
        printf("after input %d: %.1f\n", j, sum);
    }
    return 0;
}
