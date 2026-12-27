#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float bias = 1.0f;
    for (int k = 0; k <= 8; k++) {
        float weight = 1.0f + k * 0.25f;
        float sum = 0.0f;
        for (int i = 0; i < 4; i++) {
            float miss = weight * x[i] + bias - y[i];
            sum += miss * miss;
        }
        printf("weight %.2f: loss %.3f\n", weight, sum / 4);
    }
    return 0;
}
