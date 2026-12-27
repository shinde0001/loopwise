#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 0.0f;
    float bias = 6.0f;
    float plain = 0.0f;
    float squared = 0.0f;
    for (int i = 0; i < 4; i++) {
        float miss = weight * x[i] + bias - y[i];
        plain += miss;
        squared += miss * miss;
    }
    printf("sum of the misses: %.1f\n", plain);
    printf("mean of the squares: %.1f\n", squared / 4);
    return 0;
}
