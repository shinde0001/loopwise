#include <stdio.h>

int main(void) {
    float x[4] = {1.0f, 2.0f, 3.0f, 4.0f};
    float y[4] = {3.0f, 5.0f, 7.0f, 9.0f};
    float weight = 1.0f;
    float bias = 0.0f;
    for (int i = 0; i < 4; i++) {
        float p = weight * x[i] + bias;
        float miss = p - y[i];
        printf("x %.0f: said %.1f, right %.1f, miss %+.1f\n", x[i], p, y[i], miss);
    }
    return 0;
}
